// Offline tests. No service credentials or network access required.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {requestCoach,batchSize,normalize,verdict,models,validKey}=require('../js/gemini-engine.js');
const apiKey='synthetic-test-value-for-review-001';
const mc={number:'18',kind:'mc',prompt:'Hình ảnh gợi cảm nhận gì?',source:'Vầng trăng cong trên ngõ.',
  options:'A. Vị ngọt\nB. Mùa đông\nC. Mưa lớn\nD. Dáng cong',answer:'A',first:'D',reason:'Liên tưởng vị ngọt',key:'D'};
const short={number:'19',kind:'short',prompt:'Ghi nét hình dáng.',source:mc.source,answer:'Trăng có nét cong mảnh.'};
const payload=(...rows)=>({mode:'review',rows});
const reply=(rows,fields={})=>Response.json({candidates:[{finishReason:'STOP',content:{parts:[
  {thought:true,text:'ignored'},
  {text:JSON.stringify({summary:'Soát căn cứ.',selfCheck:'Từ nào cho phép đổi đáp án?',rows,...fields})}
]}}]});
const item=(id,verdict='wrong',excerpt='')=>({id,verdict,basis:'Từ chỉ hình dáng.',diagnosis:'Đã thêm ý ngoài đề.',fix:'Đọc lại khổ thơ.',excerpt});
const offline=(result,config={})=>({apiKey,callGemini:async()=>result,...config});
test('One fixed endpoint and header, deduplicated text, no unrelated fields or private links',async()=>{
  let recorded;
  const res=await requestCoach({...payload({...mc,link:'UNRELATED',note:'UNRELATED'},short),secret:'UNRELATED'},
    {apiKey,model:models[1],callGemini:async(url,options)=>{
      recorded={url,options};
      return reply([item('2','right','cong mảnh'),item('1')]);
    }});
  assert.equal(res.status,200);
  assert.equal(recorded.url,'https://generativelanguage.googleapis.com/v1beta/models/'+models[1]+':generateContent');
  const o=recorded.options;
  assert.equal(o.headers['x-goog-api-key'],apiKey);
  assert.equal(o.credentials,'omit');
  assert.equal(o.redirect,'error');
  assert.ok(!o.body.includes(apiKey)&&!o.body.includes('UNRELATED'));
  const body=JSON.parse(o.body),data=JSON.parse(body.contents[0].parts[0].text);
  assert.equal(body.generationConfig.responseMimeType,'application/json');
  assert.deepEqual(data.sources,[mc.source]);
  assert.deepEqual(data.tasks.map(r=>r.sourceNo),[1,1]);
  assert.equal(data.tasks[0].first,'D');
  assert.equal(data.tasks[0].checked,'wrong');
  assert.equal(data.tasks[0].reason,mc.reason);
  assert.equal(res.body.rows[0].verdict,'wrong');
  assert.equal(res.body.rows[1].excerpt,'cong mảnh');
});
test('A conflicting model result cannot overturn a keyed MC or T/F question or invent a quote',async()=>{
  const tf={kind:'tf',number:'2',answer:'ĐS_S',key:'ĐSĐS'};
  const r=await requestCoach(payload(mc,tf,short),offline(reply([item('1','right'),item('2','wrong'),item('3','partial','Đoạn không hề có')])));
  assert.equal(r.status,200);
  assert.deepEqual(r.body.rows.map(v=>v.verdict),['wrong','partial','partial']);
  assert.deepEqual(r.body.rows.map(v=>v.conflict),[true,true,false]);
  assert.equal(r.body.rows[0].basis,'');
  assert.equal(r.body.rows[1].fix,'');
  assert.equal(r.body.rows[2].excerpt,'');
  assert.equal(verdict({...tf,answer:tf.key}),'right');
  assert.equal(verdict({...tf,answer:'SĐSĐ'}),'wrong');
});
test('Reject empty or overlong answers, unknown models, copied secrets and missing sources before calling Google',async()=>{
  let calls=0;
  const opts={apiKey,callGemini:async()=>{calls++}};
  assert.ok(validKey(apiKey)&&!validKey('abc'));
  assert.equal(normalize(payload({...mc,key:'E'})),null);
  for(const data of [payload(),payload({...short,answer:' '}),payload({...short,answer:'a'.repeat(24001)}),
    payload(...Array(batchSize+1).fill(mc)),payload({...short,source:'',needSource:true}),payload({...short,answer:apiKey})]){
    assert.equal((await requestCoach(data,opts)).status,400);
  }
  assert.equal((await requestCoach(payload(mc),{...opts,model:'https://invalid.example'})).status,400);
  assert.equal(calls,0);
});
test('Only explicitly supplied browser files go to the model. A JSON field cannot inject a file',async()=>{
  let sent;
  const file={mimeType:'application/pdf',data:'c2FtcGxl',name:'private.pdf'};
  const data={...payload({...short,source:'',needSource:true}),files:[file]};
  const opts={apiKey,callGemini:async(url,o)=>{sent=JSON.parse(o.body).contents[0].parts;return reply([item('1','unknown')]);}};
  assert.equal((await requestCoach(data,opts)).status,400);
  const res=await requestCoach(data,{...opts,files:[file]});
  assert.equal(res.body.rows[0].verdict,'unknown');
  assert.deepEqual(sent[1],{inlineData:{mimeType:file.mimeType,data:file.data}});
  assert.equal((await requestCoach({...data,extra:'Đề bổ sung.'},opts)).status,200);
  assert.equal(sent.length,1);
});
test('Reject missing or duplicate feedback, unexpected output, leaked keys and truncated answers',async()=>{
  for(const invalid of [reply([item('1')]),reply([item('1'),item('1')]),reply([item('1'),item('2','invalid')]),
    reply([item('1'),item('2')],{summary:apiKey}),Response.json({candidates:[{finishReason:'MAX_TOKENS'}]})]){
    const res=await requestCoach(payload(mc,short),offline(invalid));
    assert.equal(res.status,502);
    assert.ok(!JSON.stringify(res).includes(apiKey));
  }
});
test('Safe quota, authorization, network and safety errors without raw provider details',async()=>{
  for(const [code,expected] of [[403,/từ chối/],[429,/hạn mức/],[404,/Mô hình/],[503,/bận/]]){
    const r=await requestCoach(payload(mc),offline(new Response(apiKey,{status:code})));
    assert.match(r.body.error,expected);
    assert.ok(!JSON.stringify(r).includes(apiKey));
  }
  const blocked=await requestCoach(payload(mc),offline(Response.json({promptFeedback:{blockReason:'SAFETY'}})));
  assert.equal(blocked.status,422);
  const stopped=await requestCoach(payload(mc),{apiKey,callGemini:()=>{throw new DOMException('stop','AbortError')}});
  assert.equal(stopped.status,499);
});
