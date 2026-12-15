// Phiếu làm bài cạnh tài liệu Drive. Chỉ lưu câu trả lời và tiến độ trên thiết bị.
(function(){
  'use strict';
  const {byLesson,bySession,books,activities,forLesson}=window.HSCA_WORKSHEETS;
  const {escape:escapeHTML}=window.HSCA_TUTOR;
  const esc=x=>escapeHTML(String(x??''));
  const tag=n=>'<svg class="ui-icon" aria-hidden="true"><use href="#ui-'+n+'"></use></svg>';
  const prefix='hsca_class_work_v1_';
  const own=(o,k)=>Object.hasOwn(o,k);
  const types=['mc','tf','short','essay'];
  const typeName={mc:'Chọn A–D',tf:'Đúng / sai',short:'Trả lời ngắn',essay:'Viết'};
  const initial=()=>({pos:0,sec:0,done:0,rows:{},layout:null,keys:'',stamp:0});
  const layoutOf=a=>types.map(t=>a.fields.filter(f=>f.mode===t).length);
  function getFields(a,record){
    let fields=a.fields;
    if(record.layout){
      const [n,t,r,w]=record.layout;
      fields=types.flatMap((mode,j)=>Array.from({length:record.layout[j]},(_,i)=>{
        const no=mode==='essay'?'V'+(i+1):String(i+1+[0,n,n+t,0][j]);
        return {mode,no,ask:mode==='essay'?'Viết theo yêu cầu của tài liệu':''};
      }));
    }
    const counts={};
    return fields.map(f=>({...f,id:f.mode+(counts[f.mode]=(counts[f.mode]||0)+1)}));
  }
  const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const num=n=>Number.isSafeInteger(n)&&n>=0;
  const str=(s,n)=>typeof s==='string'&&s.length<=n;
  const tokens=(s,n)=>str(s,n)&&/^[ABCD]*$/.test(s);
  function validRecord(a,s){
    if(!object(s)||!num(s.pos)||!num(s.sec)||!num(s.done)||!num(s.stamp)||!object(s.rows)||!tokens(s.keys,100))return false;
    if(s.layout!==null&&(!a.adjust||!Array.isArray(s.layout)||s.layout.length!==4||
      !s.layout.every((x,i)=>num(x)&&x<=[100,40,80,10][i])))return false;
    const fields=getFields(a,s);
    if(s.pos>=fields.length||fields.length>120||s.keys&&s.keys.length!==fields.filter(f=>f.mode==='mc').length)return false;
    const shape=Object.fromEntries(fields.map(f=>[f.id,f]));
    return Object.entries(s.rows).every(([id,q])=>{
      if(!object(q)||!own(shape,id)||!str(q.note||'',2000)||!str(q.answer,24000)||!str(q.first||'',4)||
        q.flag!=null&&typeof q.flag!=='boolean'||q.mark!=null&&!['ok','again',''].includes(q.mark)||
        q.rubric!=null&&(!Array.isArray(q.rubric)||q.rubric.length>4||!q.rubric.every(x=>typeof x==='boolean')))return false;
      const f=shape[id];
      if(f.mode==='mc')return tokens(q.answer,1)&&tokens(q.first||'',1);
      if(f.mode==='tf')return /^(?:[ĐS_]{4})?$/.test(q.answer)&&/^(?:[ĐS_]{4})?$/.test(q.first||'');
      return !q.first;
    });
  }
  function validate(key,value) {
    const id=key.slice(prefix.length);
    return key.startsWith(prefix)&&own(activities,id)&&object(value)&&validRecord(activities[id],value.current)&&
      Array.isArray(value.past)&&value.past.length<=3&&value.past.every(s=>validRecord(activities[id],s)&&s.done);
  }
  const memory=new Map();
  function load(id){
    if(memory.has(id))return memory.get(id);
    try{
      const key=prefix+id,value=JSON.parse(localStorage.getItem(key));
      if(validate(key,value))return value;
    }catch(_){}
    return {current:initial(),past:[]};
  }
  const read=(r,f)=>r.rows[f.id]||{answer:''};
  const complete=(f,q)=>f.mode==='tf'?/^[ĐS]{4}$/.test(q.answer):!!q.answer.trim();
  const changed=q=>!!q.first&&[...q.first].some((x,i)=>x!=='_'&&q.answer[i]&&q.answer[i]!=='_'&&q.answer[i]!==x);
  const solution=(f,r)=>f.key||(f.mode==='mc'?r.keys[Number(f.id.slice(2))-1]:'')||'';
  const grade=(f,r)=>{
    const q=read(r,f), key=solution(f,r);
    if(!r.done||!complete(f,q))return '';
    if(key)return q.answer===key?'ok':'again';
    return q.mark||'';
  };
  function count(fields,r){
    const c={done:0,total:fields.length,ok:0,again:0,flag:0,changed:0,lost:0,gained:0,tfGood:0,tfTotal:0,automatic:0,autoGood:0};
    for(const f of fields){
      const q=read(r,f), status=grade(f,r), key=solution(f,r);
      if(complete(f,q))c.done++;
      if(q.flag)c.flag++;
      if(status)c[status]++;
      if(key){
        c.automatic++;if(status==='ok')c.autoGood++;
        if(f.mode==='tf'){c.tfTotal+=4; c.tfGood+=[...key].filter((x,i)=>x===q.answer[i]).length;}
      }
      if(changed(q)){
        c.changed++;
        if(r.done&&key&&status){
          if(status==='ok'&&q.first!==key)c.gained++;
          if(status==='again'&&q.first===key)c.lost++;
        }
      }
    }
    return c;
  }
  function choose(r,f,ans,part){
    if(r.done)return;
    const q=r.rows[f.id]||={answer:''};
    if(f.mode==='mc'&&/^[ABCD]$/.test(ans)){q.first||=ans;q.answer=ans;}
    if(f.mode==='tf'&&/^[ĐS]$/.test(ans)&&[0,1,2,3].includes(part)){
      const first=[...(q.first||'____')],now=[...(q.answer||'____')];
      if(first[part]==='_')first[part]=ans;
      now[part]=ans;q.answer=now.join('');q.first=first.join('');
    }
  }
  function keyInput(s,n){
    const t=s.toUpperCase().trim();
    if(!t||!n)return '';
    const plain=t.replace(/[\s,;|.\-]+/g,'');
    if(tokens(plain,n)&&plain.length===n)return plain;
    const marks=[...t.matchAll(/(\d{1,3})\s*[.):-]?\s*([ABCD])/g)];
    if(t.replace(/(\d{1,3})\s*[.):-]?\s*([ABCD])/g,'').replace(/[\s,;|.\-]+/g,'')||marks.length!==n||marks.some((m,i)=>Number(m[1])!==i+1))return '';
    return marks.map(m=>m[2]).join('');
  }
  function entryKeys(owner){return byLesson[owner]||bySession[owner]||[];}
  function stateOf(id) {
    const r=load(id).current;
    if(!r.stamp||(!r.done&&!Object.values(r.rows).some(q=>q.answer||q.note||q.flag)&&!r.layout))return '';
    if(r.done)return 'Xem lại';
    const fields=getFields(activities[id],r),c=count(fields,r);
    return 'Tiếp tục '+c.done+'/'+c.total;
  }
  function currentId(owner) {
    const ids=entryKeys(owner);
    const drafts=ids.map(k=>[k,load(k).current]).filter(([,v])=>v.stamp&&!v.done).sort((a,b)=>b[1].stamp-a[1].stamp);
    if(drafts.length)return drafts[0][0];
    if(owner==='p24'&&load('th09').current.done)return 'th09';
    return ids.find(k=>!stateOf(k))||ids[0];
  }
  function label(owner) {
    const ids=entryKeys(owner);
    const id=currentId(owner),state=stateOf(id);
    if(state)return state+(owner==='p24'&&id==='th09'?' · TH09':'');
    return (ids.length>1?'Làm bài · '+ids.length+' phiếu':activities[ids[0]].custom?'Thực hành':activities[ids[0]].folder?'Mở phiếu':'Làm bài');
  }
  function button(owner){
    const keys=entryKeys(owner);
    if(!keys.length)return '';
    const text=label(owner), title=keys.map(k=>activities[k].title).join(' · ');
    return '<button type="button" class="cw-start" data-work="'+owner+'" title="'+esc(title)+'">'+tag('pen')+'<span>'+esc(text)+'</span></button>';
  }
  function session(owner){
    const k=bySession[owner]?.[0];
    if(!k)return '';
    return '<div class="cw-session">'+button(owner)+'<span>'+esc(activities[k].title)+'</span></div>';
  }
  const dialog=document.getElementById('cw');
  const $=s=>dialog.querySelector(s);
  const $$=s=>[...dialog.querySelectorAll(s)];
  let ctx=null,tick=0;
  const wordCount=s=>s.trim().split(/\s+/).filter(Boolean).length;
  const seconds=()=>ctx.r.sec+(ctx.since?Math.max(0,Math.floor((Date.now()-ctx.since)/1000)):0);
  const clock=n=>[Math.floor(n/60),n%60].map(a=>String(a).padStart(2,'0')).join(':');
  const dirty=new Set();
  function save(){
    if(!ctx||ctx.old)return;
    const {store,a,r}=ctx;
    r.stamp=Date.now();
    try{
      const copy={...store,current:{...r,sec:seconds()}};
      localStorage.setItem(prefix+a.id,JSON.stringify(copy));dirty.delete(a.id);memory.delete(a.id);
    }catch(_){dirty.add(a.id);memory.set(a.id,store);}
    saveText();
  }
  function saveText(){
    const error=dirty.has(ctx.a.id);
    const out=$('[data-w-save]');
    if(out){
      out.textContent=error?'Chưa lưu được. Hãy sao chép bài trước khi thoát.':ctx.old?'Lần làm trước':ctx.r.stamp?'Đã lưu trên máy':'Tự lưu trên máy';
      out.classList.toggle('cw-warn',error);
    }
  }
  function timer(){
    if(!ctx)return;
    const t=$('[data-w-clock]');
    if(t){
      t.textContent=(ctx.r.done?'':ctx.since?'Dừng ':'Bấm giờ ')+clock(seconds());
      t.disabled=!!ctx.r.done;
    }
  }
  function pause(){
    if(!ctx?.since)return;
    ctx.r.sec=seconds();ctx.since=0;save();timer();
  }
  function run(){
    if(!ctx.paused&&!ctx.since&&!ctx.r.done){ctx.since=Date.now();timer();}
  }
  function cleanup(){
    if(!ctx)return;
    pause();
    if(ctx.objectURL)URL.revokeObjectURL(ctx.objectURL);
    ctx=null;clearInterval(tick);
  }
  function refreshButtons(){
    for(const b of document.querySelectorAll('button[data-work]')){
      const s=b.querySelector('span');
      if(s)s.textContent=label(b.dataset.work);
    }
  }
  function close(){
    cleanup();dialog.innerHTML='';document.body.classList.remove('cw-lock');refreshButtons();
    window.HSCA_LEARN?.refresh();
  }
  // Look only at work that belongs to this session. A change from right to
  // wrong is the first item to revisit, ahead of other mistakes or flags.
  function revisit(owners){
    const tried=new Set();
    let best;
    for(const owner of owners)for(const id of entryKeys(owner)){
      if(tried.has(id))continue;
      tried.add(id);
      const r=load(id).current;
      if(!r.done)continue;
      const a=activities[id];
      getFields(a,r).forEach((f,i)=>{
        const q=read(r,f),key=solution(f,r);
        const rank=grade(f,r)==='again'?(key&&q.first===key?3:2):q.flag?1:0;
        if(rank>(best?.rank||0))best={owner,id,i,rank,no:f.no,title:a.title};
      });
      if(best?.rank===3)return best;
    }
    return best;
  }
  function changes(){
    const items=[];
    const visited=new Set();
    for(const [owner,ids] of Object.entries(byLesson))for(const id of ids){
      if(visited.has(id))continue;
      visited.add(id);
      const r=load(id).current;
      if(!r.done)continue;
      const a=activities[id];
      getFields(a,r).forEach((f,i)=>{
        const q=read(r,f),key=solution(f,r);
        if(!key||!changed(q)||!complete(f,q))return;
        items.push({owner,id,title:a.title,i,no:f.no,first:q.first,final:q.answer,
          state:q.first===key?'lost':q.answer===key?'gained':'both'});
      });
    }
    return items;
  }
  function start(owner,id,historyIndex=-1,focus){
    cleanup();
    const ids=entryKeys(owner);
    if(!ids.length)return;
    const key=id&&ids.includes(id)?id:currentId(owner);
    const a=forLesson(owner,key),store=load(key);
    const r=historyIndex>=0?store.past[historyIndex]:store.current;
    ctx={owner,ids,key,a,r,store,old:historyIndex>=0,historyIndex,fields:getFields(a,r),since:0,source:'',filter:'all',objectURL:'',size:'normal'};
    if(r.done&&Number.isInteger(focus)&&ctx.fields[focus])r.pos=focus;
    shell();
    if(!dialog.open){dialog.showModal();document.body.classList.add('cw-lock');}
    tick=setInterval(timer,1000);
    $('#cw-close').focus({preventScroll:true});
    if(Number.isInteger(focus)&&r.done)renderQuestion(true);
  }

  const btn=(action,label,style='',attr='')=>`<button type="button" class="cw-btn ${style}" data-wa="${action}" ${attr}>${label}</button>`;
  const option=(v,label,selected)=>`<option value="${esc(v)}" ${selected?'selected':''}>${esc(label)}</option>`;
  function shell(){
    const {a,owner,ids,key,r,store,historyIndex}=ctx;
    const group=window.HSCA_CLASSES.lessons[owner];
    const name=group?window.HSCA_CLASSES.groups[group.source]+' · '+group.num:'Lộ trình · Buổi '+owner.slice(1);
    const versions=store.past.length?`<select aria-label="Lần làm" data-w-history>${option(-1,'Lần mới nhất',historyIndex===-1)}${store.past.map((v,i)=>option(i,'Trước '+(i+1)+' · '+new Date(v.done).toLocaleDateString('vi-VN'),historyIndex===i)).join('')}</select>`:'';
    dialog.innerHTML=`<div class="cw-top"><div class="cw-title">
        <small>${esc(name)}${a.custom?' · Vận dụng thêm':''}</small>
        ${ids.length>1?`<select aria-label="Chọn phiếu trong bài" data-w-id>${ids.map(k=>option(k,activities[k].title+(k===key?'':stateOf(k)?' · '+stateOf(k):''),key===k)).join('')}</select>`:`<h2>${esc(a.title)}</h2>`}
      </div>
      <div class="cw-controls">${versions}${btn('clock','','cw-clock','data-w-clock')}
        ${btn('close','Đóng','', 'id="cw-close"')}</div>
      </div>
      <div class="cw-tabs">${btn('view','Xem đề','','aria-pressed="false"')}${btn('work',r.done?'Bài đã nộp':'Trả lời','','aria-pressed="true"')}</div>
      <div class="cw-body">
        <section class="cw-source" aria-label="Ngữ liệu và đề gốc">
          <div class="cw-source-top"></div>
          <div class="cw-view"></div>
          <div class="cw-fallback"><span></span>
           <label>${tag('pdf')} PDF trên máy<input type="file" accept="application/pdf,.pdf" data-w-local aria-label="Mở PDF trên máy, chỉ dùng trong trang này"></label></div>
        </section>
        <section class="cw-work" aria-label="Phiếu trả lời">
          <div class="cw-scroll">
            <div class="cw-work-head">
              ${window.HSCA_LEARN?.workLink(owner)||''}
              <div class="cw-heading"><b>${r.done?'Đối chiếu bài làm':'Phiếu trả lời'}</b><span data-w-save role="status"></span></div>
              <div class="cw-note">${esc(a.note||'Làm theo đề trong tài liệu. Ghi số trang hoặc chi tiết khiến bạn chọn đáp án.')}</div>
              ${a.combined?'<div class="cw-caution">Tệp có sẵn phần chữa. Dừng ở câu hỏi trước khi cuộn tiếp.</div>':''}
              ${a.adjust&&!r.done?resizeBox():''}
              <div class="cw-overview"></div>
              <div class="cw-nav"></div>
            </div>
            <div class="cw-question"></div>
            <div class="cw-message" role="status"></div>
          </div>
          <div class="cw-footer"></div>
        </section>
      </div>`;
    dialog.classList.remove('cw-see');
    dialog.setAttribute('aria-label','Làm bài · '+a.title);
    timer();saveText();selectSource();overview();renderQuestion();
  }
  function resizeBox(){
    const sizes=ctx.r.layout||layoutOf(ctx.a);
    return `<details class="cw-adjust"><summary>Chỉnh phiếu theo số câu trong PDF</summary>
      <p>Chọn số câu từng phần. Giữ nguyên các câu đã trả lời khi chỉnh.</p>
      <div class="cw-dim">${types.map((t,i)=>`<label>${typeName[t]}<input type="number" data-w-dim min="0" max="${[100,40,80,10][i]}" step="1" value="${sizes[i]}"></label>`).join('')}</div>
      ${btn('resize','Áp dụng')}<span role="status" class="cw-warn"></span></details>`;
  }
  function resize(){
    const {r,a}=ctx;
    if(!a.adjust||r.done)return;
    const dims=$$('[data-w-dim]');
    const layout=dims.map(el=>el.valueAsNumber);
    const error=$('.cw-adjust [role=status]');
    if(dims.some(el=>!el.value||!el.checkValidity())||layout.reduce((a,b)=>a+b)<1||layout.reduce((a,b)=>a+b)>120){
      error.textContent='Chọn từ 1 đến 120 câu, trong giới hạn mỗi ô.';return;
    }
    const newSizes=layout.every((n,i)=>n===layoutOf(a)[i])?null:layout;
    const fields=getFields(a,{layout:newSizes});
    const ids=new Set(fields.map(f=>f.id));
    if(Object.entries(r.rows).some(([k,v])=>!ids.has(k)&&(v.answer||v.note||v.flag))){
      error.textContent='Hãy giữ lại số câu đã có bài làm, ghi chú hoặc cờ.';return;
    }
    for(const k of Object.keys(r.rows))if(!ids.has(k))delete r.rows[k];
    r.pos=Math.max(0,fields.findIndex(x=>x.id===ctx.fields[r.pos]?.id));
    ctx.fields=fields;r.layout=newSizes;ctx.filter='all';
    save();overview();renderQuestion();$('.cw-adjust').open=false;
  }
  function choices(){
    const {a,r,owner,objectURL}=ctx;
    const view=[];
    if(a.bank)view.push({src:'native',title:'Ngữ liệu trên web'});
    if(a.src)view.push({src:a.src,title:a.custom?'Ngữ liệu lớp':'Đề trong Drive'});
    if(a.folder)view.push({src:'folder',title:'Bài giảng và tài liệu'});
    if(r.done&&a.answer)view.push({src:a.answer,title:a.id==='rebuild1'?'Bảng chấm phần viết':'Bản chữa của lớp'});
    for(const ref of a.refs||[])if(r.done||/học sinh|Lý thuyết|Bản đề gốc/i.test(ref.title))view.push(ref);
    if(objectURL)view.push({src:'local',title:'PDF trên máy'});
    return view;
  }
  function nativeText(a){
    return a.bank.passages.map(p=>`<article data-passage="${esc(p.id)}"><h3>${esc(p.shortLabel||p.label)}</h3>${p.blocks.map(b=>{
      if(b.type==='figure')return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt)}"><figcaption>${esc(b.caption)}</figcaption></figure>`;
      return '<p>'+esc(b.text||b.lines?.join('\n')).replaceAll('\n','<br>')+'</p>';
    }).join('')}</article>`).join('');
  }
  function selectSource(source){
    const {a,owner}=ctx;
    const list=choices();
    const target=list.find(v=>v.src===source)||list[0];
    ctx.source=target.src;
    const isLocal=target.src==='local',isBook=!!books[target.src];
    const links=window.HSCA_CLASSROOM;
    const url=isBook?links.drive('file/'+books[target.src]):'';
    const open=url?`<a class="cw-btn" href="${esc(url)}" rel="noopener noreferrer" target="_blank">Mở Drive ${tag('external')}</a>`:'';
    $('.cw-source-top').innerHTML=`<select aria-label="Tài liệu đang xem" data-w-file>${list.map(v=>option(v.src,v.title,v.src===ctx.source)).join('')}</select>${open}`;
    const tip=$('.cw-fallback span');
    if(isBook)tip.innerHTML='Drive yêu cầu cookie? <span class="cw-phone-tip">Chọn “Mở Drive”.</span>'+
      btn('window','Mở cửa sổ riêng '+tag('external'),'cw-pop','title="Mở tệp Google Drive trong cửa sổ riêng cạnh phiếu trả lời"');
    else tip.textContent=isLocal?'Tệp chỉ mở trên máy của bạn.':a.bank?'Chọn Đề trong Drive ở trên để xem bản PDF của lớp.':'Chọn PDF có sẵn để đọc ngay tại đây.';
    const left=$('.cw-view');
    if(target.src==='native')left.innerHTML=`<div class="cw-text">${nativeText(a)}</div>`;
    else if(target.src==='folder'){
      const lesson=window.HSCA_CLASSES.lessons[a.folder];
      left.innerHTML=`<div class="cw-files"><h3>${esc(lesson.title)}</h3><p>Mở nguồn được cấp quyền của buổi này. Bạn có thể chọn một PDF trên máy để xem cạnh phiếu trả lời.</p><div class="cl-actions">${links.resourceLinks(lesson).actions}</div></div>`;
    }else{
      const preview=isLocal?ctx.objectURL:url.replace('/view','/preview');
      left.innerHTML=`<iframe title="${esc(target.title+' · '+a.title)}" src="${esc(preview)}" referrerpolicy="no-referrer" allowfullscreen></iframe>`;
    }
    left.scrollTop=0;
    if(ctx.source==='native'){ctx.passage=null;syncPassage();}
  }
  function openSeparate(){
    const file=books[ctx.source];
    if(!file)return;
    const url=window.HSCA_CLASSROOM.drive('file/'+file);
    const box=$('.cw-source').getBoundingClientRect();
    const width=Math.max(360,Math.floor(box.width-16)),height=Math.max(320,Math.floor(box.height-84));
    const left=Math.round(window.screenX+box.left),top=Math.round(window.screenY+Math.max(0,window.outerHeight-window.innerHeight)+box.top);
    window.open(url,'_blank',['popup=yes','noopener','noreferrer','width='+width,'height='+height,'left='+left,'top='+top].join(','));
    $('.cw-fallback span').innerHTML='Nếu cửa sổ không mở, chọn “Mở Drive”. '+btn('window','Mở lại','cw-pop');
  }
  function syncPassage(){
    if(ctx.source!=='native')return;
    const {a,r}=ctx;
    const passage=a.bank.questions[r.pos]?.passageId;
    const block=$$('[data-passage]').find(e=>e.dataset.passage===passage);
    if(block&&ctx.passage!==passage){$('.cw-view').scrollTop=block.offsetTop;ctx.passage=passage;}
  }
  function showSource(show){
    dialog.classList.toggle('cw-see',show);
    $('[data-wa=view]').setAttribute('aria-pressed',String(show));
    $('[data-wa=work]').setAttribute('aria-pressed',String(!show));
  }
  const ai=window.HSCA_GEMINI;
  function reviewRows(a,r,fields=getFields(a,r)){
    return fields.map(f=>{
      const q=read(r,f);
      if(!q.answer.trim()||q.answer==='____')return null;
      const key=r.done?solution(f,r):'';
      const meta={number:String(f.no),first:q.first||'',reason:q.note||'',page:f.page?String(f.page):''};
      if(a.bank&&f.mode==='mc'){
        const item=a.bank.questions.find(item=>String(item.id)===String(f.no));
        if(item)return ai.mc(item,a.bank.passages.find(p=>p.id===item.passageId),q.answer,meta);
      }
      const sample=activities.sample;
      // These workshops explicitly work from the same H-SCA paper as the built-in test.
      const section={write16:0,write22:1,write23:1,write24:1,write27:f.no==='V2'?1:0}[a.id];
      const shared=a.src===sample.src&&Number.isInteger(section)?sample.bank.essays[section]:null;
      const writing=shared||a.bank?.essays?.find((item,i)=>'V'+(i+1)===f.no);
      const source=shared?[shared.prompt,ai.essaySource(shared)].filter(Boolean).join('\n'):writing?ai.essaySource(writing):'';
      const prompt=[f.ask,f.words?'Mục tiêu khoảng '+f.words+' chữ':''].filter(Boolean).join(' · ');
      return {...meta,kind:f.mode,prompt,answer:q.answer,options:ai.optionText(f.options),source,
        key,keySource:key?(f.key?'Đáp án của đề':'Khóa bạn nhập'):'',
        needSource:!a.bank&&!shared,guide:r.done?[f.hint,f.explain].filter(Boolean).join(' '):''};
    }).filter(Boolean);
  }
  function submittedSets(owners){
    const seen=new Set(),sets=[];
    for(const owner of owners)for(const k of entryKeys(owner)){
      if(seen.has(k))continue;
      seen.add(k);
      const store=load(k),r=store.current.done?store.current:store.past.find(x=>x.done);
      if(!r)continue;
      const a=forLesson(owner,k),rows=reviewRows(a,r);
      if(rows.length)sets.push({title:a.title+(r!==store.current?' · Lần nộp trước':''),rows});
    }
    return sets;
  }
  function reviewButton(single){
    if(!ai)return '';
    const {a,r,fields}=ctx,f=field();
    if(!r.done&&!['short','essay'].includes(f.mode))return '';
    if(single&&r.done&&!read(r,f).answer.trim())return '';
    return ai.button(single?(r.done?'Gemini chữa câu này':'Gemini xem bản nháp'):'Gemini chữa phiếu',()=>({
      title:single?'Câu '+f.no+' · '+a.title:a.title,rows:reviewRows(a,r,single?[f]:fields),
      empty:'Nhập câu trả lời vào phiếu trước khi yêu cầu nhận xét.'
    }));
  }
  function overview(){
    const {a,r,fields,old}=ctx;
    const c=count(fields,r);
    const unknown=fields.filter(f=>f.mode==='mc'&&!f.key).length;
    const canKey=r.done&&unknown&&!old;
    const mode=c.automatic?(c.automatic===c.total?'Chấm tự động trắc nghiệm':'Chấm tự động trắc nghiệm · Tự đối chiếu phần viết'):a.answer||a.combined?'Có bản chữa để đối chiếu':unknown?'Tự đối chiếu hoặc nhập đáp án khi nộp':'Tự đánh giá theo tiêu chí';
    const result=r.done?`<div class="cw-result">
      ${c.automatic?`<b>${c.autoGood}/${c.automatic} câu đúng</b> · ${r.keys?'Theo khóa bạn nhập':'Chấm tự động'}${c.tfTotal?`<small>Đúng ${c.tfGood}/${c.tfTotal} ý đúng/sai. Đủ 4 ý đúng mới tính trọn câu.</small>`:''}`:''}
      ${c.total>c.automatic?`<small>Tự đánh giá ${c.ok+c.again-fields.filter(f=>solution(f,r)&&complete(f,read(r,f))).length}/${c.total-c.automatic} câu · Câu chưa đối chiếu không tính điểm.</small>`:''}
      ${c.changed?`<small>Đã đổi ${c.changed} câu${c.automatic?' · '+c.gained+' sai → đúng · '+c.lost+' đúng → sai':''}</small>`:''}
      <div class="cw-review-bar">
      ${reviewButton(false)}
      ${a.answer?btn('answer','Mở '+(a.id==='rebuild1'?'bảng chấm':'bản chữa'),'cw-light'):a.combined?btn('answer','Đối chiếu trong PDF','cw-light'):''}
      ${!a.answer&&!a.combined&&!a.bank&&!a.custom?btn('lecture','Chữa theo bài giảng','cw-light'):''}
      ${btn('filter','Cần ôn · '+(c.again+c.total-c.done),ctx.filter==='review'?'cw-primary':'','data-select="review" '+(c.again+c.total-c.done?'':'disabled'))}
      </div>
      ${canKey?`<details class="cw-key"><summary>${r.keys?'Sửa khóa chấm':'Chấm theo đáp án bạn có'}</summary>
      <p>Nhập đủ ${unknown} chữ A–D theo thứ tự, ví dụ ABCD hoặc 1A 2B 3C 4D. Kiểm tra đúng mã đề trước khi áp dụng.</p>
      <textarea aria-label="Khóa chấm trắc nghiệm" rows="2" maxlength="1200" data-w-key>${esc(r.keys)}</textarea>
      ${btn('key','Áp dụng khóa')}${r.keys?btn('remove-key','Bỏ khóa'):''}<div role="status" class="cw-warn"></div></details>`:''}
    </div>`:`<div class="cw-mode">${mode}</div>`;
    $('.cw-overview').innerHTML=result+`<div class="cw-meters">
      <b data-w-count>${c.done}/${c.total} đã làm</b>
      ${btn('filter','Đã ghim · '+c.flag,'cw-filter','data-select="flag" '+(c.flag?'':'disabled'))}
      ${btn('filter','Đã đổi · '+c.changed,'cw-filter','data-select="changed" '+(c.changed?'':'disabled'))}
      </div><progress value="${c.done}" max="${c.total}" aria-label="Tiến độ"></progress>`;
    navigation();
  }
  function filterFields(){
    const {fields,r,filter}=ctx;
    return fields.map((f,i)=>i).filter(i=>{
      const f=fields[i],q=read(r,f);
      return filter==='flag'?q.flag:filter==='changed'?changed(q):filter==='review'?grade(f,r)==='again'||!complete(f,q):true;
    });
  }
  function navigation(){
    const {fields,r}=ctx;
    let indices=filterFields();
    if(!indices.length){ctx.filter='all';indices=filterFields();}
    const all=ctx.filter==='all';
    $('.cw-nav').innerHTML=`${all?'':btn('filter','Tất cả câu','cw-reset','data-select="all"')}<div class="cw-grid" role="group" aria-label="Chọn câu">${indices.map(i=>{
      const f=fields[i], q=read(r,f), gradeText=grade(f,r), done=complete(f,q);
      const status=gradeText==='ok'?'đạt':gradeText?'cần ôn':done?'đã làm':'chưa xong';
      return `<button type="button" data-wa="jump" data-index="${i}" class="cw-square ${gradeText|| (done?'filled':'')} ${q.flag?'flag':''}" aria-current="${r.pos===i?'step':'false'}" aria-label="Câu ${esc(f.no)}, ${status}${q.flag?', đã ghim':''}">${esc(f.no)}</button>`;
    }).join('')}</div>`;
    for(const button of $$('[data-wa=filter]'))button.setAttribute('aria-pressed',String(ctx.filter===button.dataset.select&&ctx.filter!=='all'));
    const selected=$('.cw-square[aria-current="step"]');
    if(selected){
      const grid=selected.parentElement;
      const delta=selected.getBoundingClientRect().bottom-grid.getBoundingClientRect().bottom;
      if(delta>0)grid.scrollTop+=delta+4;
    }
  }

  function optionButtons(f,q){
    const {r}=ctx;
    const rendered=(letter,pos=-1)=>{
      const chosen=(pos<0?q.answer:q.answer[pos])===letter;
      const caption=letter==='Đ'?'Đúng':letter==='S'?'Sai':letter;
      return btn('select',`<b>${caption}</b>${f.options?'<span>'+esc(f.options[letter])+'</span>':''}`,'cw-pick',
        `data-pick="${letter}" data-part="${pos}" aria-pressed="${chosen}" ${r.done?'disabled':''}`);
    };
    if(f.mode==='mc')return `<div class="cw-letters ${f.options?'cw-options':''}">${[...'ABCD'].map(l=>rendered(l)).join('')}</div>`;
    if(f.mode==='tf')return `<div class="cw-tf">${[...'abcd'].map((x,i)=>`<div role="group" aria-label="Ý ${x}"><b>${x}.</b>${rendered('Đ',i)}${rendered('S',i)}</div>`).join('')}</div>`;
    const len=wordCount(q.answer);
    return `<label class="cw-response">${f.mode==='essay'?'Bài viết của bạn':'Câu trả lời của bạn'}<textarea class="cw-input" data-w-text placeholder="${f.mode==='essay'?'Viết bài tại đây…':'Nêu ý trả lời và dẫn chứng trong ngữ liệu…'}" rows="${f.mode==='essay'?10:5}" maxlength="24000" ${r.done?'readonly':''}>${esc(q.answer)}</textarea></label>
      <div class="cw-word"><span data-w-length>${len} chữ</span>${f.words?`<span>Mục tiêu khoảng ${esc(f.words)} chữ</span>`:''}</div>`;
  }
  function review(f,q){
    const {r,a,old}=ctx;
    if(!r.done)return '';
    const key=solution(f,r),ok=grade(f,r),done=complete(f,q);
    const rubric=f.mode==='essay'?['Đúng trọng tâm và kiểu bài','Luận điểm nối được với dẫn chứng','Có phân tích, lập luận của mình','Đã soát dung lượng và diễn đạt']:['Trả lời đủ yêu cầu','Chỉ đúng căn cứ trong văn bản','Giải thích được quan hệ giữa căn cứ và kết luận'];
    const verdict=!done?'Chưa hoàn thành':ok==='ok'?key?'Đúng':'Tự chấm · Đạt':ok==='again'?key?'Chưa đúng':'Tự chấm · Cần sửa':'Chờ bạn đối chiếu';
    const explanation=`<details class="cw-check"><summary>${key?'Xem đáp án và giải thích':'Xem tiêu chí đối chiếu'}</summary>
      ${key?`<p><b>${r.keys?'Khóa bạn nhập':'Đáp án'}</b> · ${f.mode==='tf'?[...key].map((l,i)=>'abcd'[i]+'. '+(l==='Đ'?'Đúng':'Sai')+(q.answer[i]===l?' ✓':' ✗')).join(' · '):esc(key)}</p>`:''}
      ${f.hint?`<p>${esc(f.hint)}</p>`:''}
      ${f.explain?`<p>${esc(f.explain)}</p>`:''}
      ${key&&!f.hint?'<p>'+(r.keys?'Đã so với chuỗi đáp án bạn nhập. Hãy kiểm tra căn cứ trong ngữ liệu.':'Đối chiếu phần giải thích đúng số câu trong bản chữa của lớp.')+'</p>':''}
      ${!key&&(f.mode==='short'||f.mode==='essay')?rubric.map((c,i)=>`<label><input type="checkbox" data-w-check="${i}" ${q.rubric?.[i]?'checked':''} ${old?'disabled':''}>${c}</label>`).join(''):''}
      ${!key&&f.mode==='mc'?'<p>Tìm phương án được xác nhận trong bản chữa hoặc video. Nếu khác lựa chọn của mình, ghi lại chi tiết bạn đã bỏ sót.</p>':''}
      ${!key&&f.mode==='tf'?'<p>Đối chiếu đủ bốn ý với nguồn của lớp. Ghi lại ý cần sửa ở dưới.</p>':''}
    </details>`;
    return `<div class="cw-after">
      <span class="cw-verdict ${ok}">${verdict}</span>${explanation}
      ${!key&&done&&!old?`<div class="cw-self">${btn('mark','Đạt','','data-mark="ok" aria-pressed="'+(ok==='ok')+'"')}${btn('mark','Cần sửa','','data-mark="again" aria-pressed="'+(ok==='again')+'"')}</div>`:''}
    </div>`;
  }
  function wordLabel(){
    const f=ctx.fields[ctx.r.pos];
    if(!f||!$('[data-w-length]'))return;
    const len=wordCount(read(ctx.r,f).answer),goal=Number(f.words);
    const ok=goal?len>=goal*.9&&len<=goal*1.1:f.words==='200–250'&&len>=200&&len<=250;
    const el=$('[data-w-length]');el.textContent=len+' chữ';el.classList.toggle('cw-right',!!ok);
  }
  function actions(){
    const {r,old}=ctx;
    const visible=filterFields(),at=visible.indexOf(r.pos);
    $('.cw-footer').innerHTML=`${btn('prev',tag('left'),'','aria-label="Câu trước" '+(at<=0?'disabled':''))}
      ${btn('next','Câu sau '+tag('right'),'cw-next',at+1>=visible.length?'disabled':'')}
      ${r.done?old?btn('latest','Bài mới nhất','cw-primary'):btn('restart','Làm lại','cw-primary'):btn('submit','Nộp bài','cw-primary')}`;
  }
  function field(){
    const {fields,r}=ctx;
    return fields[r.pos];
  }
  function answerRow(){
    const {r}=ctx;
    return r.rows[field().id]||={answer:''};
  }
  function reflect(f,q,r){
    if(!changed(q))return '';
    const key=r.done&&solution(f,r);
    let prompt='Trước khi đổi ý, tìm một chi tiết khiến đáp án cũ không còn phù hợp.';
    if(r.done){
      prompt=!key||!complete(f,q)?'Đối chiếu hai lựa chọn. Căn cứ nào ủng hộ từng cách hiểu?':
        q.first===key?'Lần đầu bạn đã chọn đúng. Khi đổi, bạn đã thêm giả định nào hoặc bỏ sót từ nào trong đề?':
        q.answer===key?'Bạn đã sửa đúng. Ghi lại chi tiết giúp bạn loại đáp án đầu để lần sau nhận ra sớm hơn.':
        'Cả hai lựa chọn đều chưa đúng. Đọc lại yêu cầu và kiểm tra xem cần xét một câu, cả đoạn hay toàn bài.';
    }
    return `<p class="cw-change">Lần đầu <b>${esc(q.first)}</b> → ${r.done?'khi nộp':'hiện tại'} <b>${esc(q.answer)}</b>. ${prompt}</p>`;
  }
  function renderQuestion(scroll=false){
    const {r,old}=ctx;
    const f=field(),q=read(r,f);
    $('.cw-question').innerHTML=`<div class="cw-qhead">
        <b tabindex="-1">Câu ${esc(f.no)} · ${typeName[f.mode]}${f.page?' · tr. '+f.page:''}</b>
        ${btn('flag',q.flag?'Đã ghim':'Ghim câu','cw-pin',`aria-pressed="${!!q.flag}" ${old?'disabled':''}`)}
      </div>
      ${f.ask?`<p class="cw-prompt">${esc(f.ask)}</p>`:''}
      ${optionButtons(f,q)}
      ${reflect(f,q,r)}
      ${review(f,q)}
      ${reviewButton(true)}
      <details class="cw-reason" ${q.note||changed(q)?'open':''}><summary>${r.done?'Ghi lại lỗi và cách sửa':'Ghi căn cứ hoặc lí do đổi ý'}</summary>
        <textarea data-w-note maxlength="2000" rows="3" aria-label="Ghi căn cứ" placeholder="Từ ngữ nào trong bài dẫn đến cách hiểu này? Vì sao mình loại phương án kia?" ${old?'readonly':''}>${esc(q.note)}</textarea></details>`;
    actions();syncPassage();wordLabel();
    $('.cw-message').innerHTML='';
    if(scroll){
      const area=$('.cw-scroll'),top=$('.cw-question');
      if(top.getBoundingClientRect().top>area.getBoundingClientRect().top+area.clientHeight*.45||top.getBoundingClientRect().top<area.getBoundingClientRect().top)
        area.scrollTop+=top.getBoundingClientRect().top-area.getBoundingClientRect().top-12;
      $('.cw-qhead b').focus({preventScroll:true});
    }
  }
  function navigate(i){
    if(!Number.isInteger(i)||i<0||i>=ctx.fields.length)return;
    ctx.r.pos=i;
    if(!ctx.old)save();
    navigation();renderQuestion(true);
  }
  function confirmAction(verb){
    const {fields,r,store}=ctx;
    const c=count(fields,r);
    const again=verb==='restart';
    const content=again?'Bắt đầu một lượt mới? Bạn có thể xem lại 3 lượt nộp gần nhất.'+(store.past.length>=3?' Lượt cũ nhất sẽ được thay thế.':''):
      `Đã hoàn thành ${c.done}/${c.total} câu. ${c.done<c.total?'Còn '+(c.total-c.done)+' câu chưa xong. ':''}${c.flag?'Có '+c.flag+' câu đã ghim. ':''}Nộp để khóa câu trả lời và mở phần đối chiếu?`;
    $('.cw-footer').innerHTML=`<div class="cw-confirm"><p>${content}</p><div>${btn('cancel','Quay lại')}${btn(again?'new':'send',again?'Bắt đầu':'Xác nhận nộp','cw-primary')}</div></div>`;
    $('[data-wa=cancel]').focus({preventScroll:true});
  }
  function doSubmit(){
    const {r,fields}=ctx;
    if(r.done||ctx.old)return;
    if(!fields.some(f=>read(r,f).answer.replaceAll('_','').trim())){
      actions();const m=$('.cw-message');m.textContent='Hãy trả lời ít nhất một câu trước khi nộp.';m.scrollIntoView({block:'nearest'});return;
    }
    pause();r.done=Date.now();ctx.filter='all';save();
    const oldSource=ctx.source;
    shell();if(oldSource&&oldSource!==ctx.source)selectSource(oldSource);
    $('.cw-scroll').scrollTop=0;
  }
  function retry(){
    const {owner,key,r,store}=ctx;
    if(!r.done||ctx.old)return;
    store.past=[r,...store.past].slice(0,3);
    ctx.r=store.current={...initial(),layout:r.layout};
    save();start(owner,key);
  }
  function changeKey(remove){
    const {fields,r}=ctx;
    const n=fields.filter(f=>f.mode==='mc'&&!f.key).length;
    if(!r.done||ctx.old||!n)return;
    const key=remove?'':keyInput($('[data-w-key]').value,n);
    if(!remove&&!key){$('.cw-key [role=status]').textContent='Cần đủ '+n+' đáp án A–D, đúng số thứ tự.';return;}
    r.keys=key;ctx.filter='all';save();overview();renderQuestion();
  }
  function providePDF(input){
    const file=input.files?.[0];
    if(!file)return;
    if(file.type!=='application/pdf'&&!(file.type===''&&/\.pdf$/i.test(file.name))){
      input.value='';$('.cw-fallback span').textContent='Hãy chọn tệp PDF.';return;
    }
    if(ctx.objectURL)URL.revokeObjectURL(ctx.objectURL);
    ctx.objectURL=URL.createObjectURL(file);input.value='';selectSource('local');

  }

  document.addEventListener('click',e=>{
    const launch=e.target.closest('button[data-work]');
    if(launch&&entryKeys(launch.dataset.work).length)start(launch.dataset.work);
  });
  dialog.addEventListener('close',close);
  dialog.addEventListener('click',e=>{
    if(!ctx)return;
    const button=e.target.closest('button[data-wa]');
    if(!button||button.disabled)return;
    const {r,a,owner,key,old}=ctx;
    const {wa,pick,part,mark,select,index}=button.dataset;
    if(wa==='close')dialog.close();
    else if(wa==='clock'){ctx.paused=!!ctx.since;if(ctx.since)pause();else run();}
    else if(wa==='view'||wa==='work')showSource(wa==='view');
    else if(wa==='window')openSeparate();
    else if(wa==='resize')resize();
    else if(wa==='select'&&!r.done){
      choose(r,field(),pick,Number(part));
      if(ctx.filter==='changed'&&!changed(read(r,field())))ctx.filter='all';
      run();save();overview();renderQuestion();
      $('.cw-pick[data-pick="'+pick+'"][data-part="'+part+'"]')?.focus({preventScroll:true});
    }else if(wa==='flag'&&!old){
      const q=answerRow();q.flag=!q.flag;
      if(ctx.filter==='flag'&&!q.flag)ctx.filter='all';
      save();overview();renderQuestion();$('.cw-pin').focus({preventScroll:true});
    }else if(wa==='mark'&&!old&&r.done){
      const q=answerRow();q.mark=q.mark===mark?'':mark;
      if(ctx.filter==='review'&&q.mark!=='again')ctx.filter='all';
      save();overview();renderQuestion();
    }else if(wa==='filter'){
      ctx.filter=ctx.filter===select?'all':select;
      let shown=filterFields();
      if(!shown.length){ctx.filter='all';return;}
      navigate(shown.includes(r.pos)?r.pos:shown[0]);
    }else if(wa==='jump')navigate(Number(index));
    else if(wa==='prev'||wa==='next'){
      const indices=filterFields();navigate(indices[indices.indexOf(r.pos)+(wa==='prev'?-1:1)]);
    }else if(wa==='submit'||wa==='restart')confirmAction(wa);
    else if(wa==='cancel')actions();
    else if(wa==='send')doSubmit();
    else if(wa==='new')retry();
    else if(wa==='latest')start(owner,key);
    else if(wa==='answer'&&r.done){selectSource(a.answer||a.src);showSource(true);}
    else if(wa==='lecture'&&r.done){
      const lesson=window.HSCA_CLASSES.lessons[owner];
      if(lesson){
        $('.cw-message').innerHTML=`<p>Đối chiếu theo tài liệu hoặc bài giảng. Nếu liên kết mở Google Sheets, bấm tiếp vào ô đã chọn.</p><div class="cl-actions">${window.HSCA_CLASSROOM.resourceLinks(lesson).actions}</div>`;
        $('.cw-message').scrollIntoView({block:'nearest'});
      }
    }else if(wa==='key'||wa==='remove-key')changeKey(wa==='remove-key');
  });
  dialog.addEventListener('change',e=>{
    if(!ctx)return;
    const t=e.target, d=t.dataset;
    if(d.wId!==undefined)start(ctx.owner,t.value);
    else if(d.wHistory!==undefined)start(ctx.owner,ctx.key,Number(t.value));
    else if(d.wFile!==undefined)selectSource(t.value);
    else if(d.wLocal!==undefined)providePDF(t);
    else if(d.wCheck!==undefined&&!ctx.old&&ctx.r.done){
      const q=answerRow();q.rubric||=[false,false,false,false];q.rubric[Number(d.wCheck)]=t.checked;save();
    }
  });
  dialog.addEventListener('input',e=>{
    if(!ctx||ctx.old)return;
    const t=e.target;
    if(t.hasAttribute('data-w-text')&&!ctx.r.done){
      const q=answerRow(),f=field(),before=complete(f,q);
      q.answer=t.value;run();save();wordLabel();
      if(before!==complete(f,q))overview();
    }
    if(t.hasAttribute('data-w-note')){answerRow().note=t.value;save();}
  });
  window.addEventListener('pagehide',pause);
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();});
  window.HSCA_CLASS_WORK={button,session,start,submittedSets,reviewRows,revisit,changes,validate,initial,getFields,count,choose,keyInput,grade,search:owner=>entryKeys(owner).map(k=>activities[k].title).join(' ')};
})();
