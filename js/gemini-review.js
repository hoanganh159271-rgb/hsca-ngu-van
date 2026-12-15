// Personal Gemini reviews. Remember a credential only after an explicit device save.
(function(){
  'use strict';
  const engine=window.HSCA_GEMINI_ENGINE;
  const settings=document.getElementById('gemini-settings');
  const room=document.getElementById('gemini-review');
  const local=document.documentElement.getAttribute('data-gemini')==='ready';
  const esc=s=>window.HSCA_TUTOR.escape(String(s??''));
  const icon='<svg class="ui-icon" aria-hidden="true"><use href="#ui-gemini"></use></svg>';
  const names=['Gemini 4 Hydrogen','Gemini 4 Neon','Gemini 4 Carbon'];
  const labels={right:'Đúng',wrong:'Chưa đúng',partial:'Đúng một phần',unknown:'Thiếu căn cứ'};
  const select=(value,text)=>`<option value="${esc(value)}">${esc(text)}</option>`;
  const kind={mc:'Trắc nghiệm',tf:'Đúng / sai',short:'Trả lời ngắn',essay:'Tự luận'};
  const q=s=>room.querySelector(s),pref=s=>settings.querySelector(s);
  // The API key is never part of localStorage, a progress backup, a URL or a tab message.
  // A non-extractable CryptoKey avoids a plaintext copy on disk. Same-origin scripts and
  // anyone using this browser profile can still use the credential.
  const dbName='hsca-ngu-van-gemini-v1';
  const defaultModel=engine.models[0];
  let secret='',savedId='',model=defaultModel,storageError='',broken=false;
  let syncing=Promise.resolve(),writingKey=false,channel=null,epoch=0;
  const personal=()=>!!(secret||savedId);
  const ready=()=>personal()||local;
  const modelName=()=>names[personal()?engine.models.indexOf(model):0];
  let active=null,job=null,serial=0,scheduled=false;
  const actions=new Map(),cache=new Map();

  function stored(action='read',record,expectedId){
    return new Promise((resolve,reject)=>{
      let ended=false,tx;
      const timer=setTimeout(()=>{try{tx?.abort()}catch{}fail()},6000);
      function fail(){
        ended=true;clearTimeout(timer);reject(new Error('device-storage'));
      }
      let request;
      try{request=window.indexedDB.open(dbName,1)}catch{return fail()}
      request.onblocked=request.onerror=fail;
      request.onupgradeneeded=()=>{
        if(ended){request.transaction.abort();return;}
        request.result.createObjectStore('credential');
      };
      request.onsuccess=()=>{
        const db=request.result;
        if(ended){db.close();return;}
        try{
          tx=db.transaction('credential',action==='read'?'readonly':'readwrite');
          const store=tx.objectStore('credential');
          const op=store.get('personal');
          // Check the previous record in the same transaction as the write.
          // Changing a model must never restore a key another tab has just removed.
          if(action!=='read')op.onsuccess=()=>{
            if(expectedId!==undefined&&recordId(op.result)!==expectedId){tx.abort();return;}
            try{
              if(action==='save')store.put(record,'personal');
              else store.delete('personal');
            }catch{tx.abort()}
          };
          tx.onabort=fail;
          tx.oncomplete=()=>{clearTimeout(timer);ended=true;resolve(action==='read'?op.result:undefined)};
        }catch{fail()}
        finally{db.close()}
      };
    });
  }
  const recordId=record=>record?.iv instanceof Uint8Array&&record.iv.length===12?record.iv.join('-'):'';
  const algorithm=({iv,model})=>({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(dbName+'/'+model)});
  async function seal(value,model){
    const key=await window.crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const iv=window.crypto.getRandomValues(new Uint8Array(12));
    const bytes=new TextEncoder().encode(value);
    try{
      const encrypted=await window.crypto.subtle.encrypt(algorithm({iv,model}),key,bytes);
      return {key,iv,model,encrypted};
    }finally{bytes.fill(0)}
  }
  async function unseal(record){
    if(!recordId(record)||record.key?.extractable!==false||record.key.algorithm?.name!=='AES-GCM'||
      typeof record.model!=='string'||!(record.encrypted instanceof ArrayBuffer))throw new Error('device-key');
    const bytes=new Uint8Array(await window.crypto.subtle.decrypt(algorithm(record),record.key,record.encrypted));
    try{
      const value=new TextDecoder().decode(bytes);
      if(!engine.validKey(value))throw new Error('device-key');
      return value;
    }finally{bytes.fill(0)}
  }
  async function readKey(id){
    if(!id)return secret;
    const record=await stored();
    if(id!==recordId(record))throw new Error('changed');
    return unseal(record);
  }
  function setCredential(value,id,nextModel){
    const changed=secret!==value||savedId!==id||model!==nextModel;
    if(changed){
      cancel();cache.clear();
      if(room.open&&q('[data-ga-out]'))clearResult();
    }
    secret=value;savedId=id;model=nextModel;
    refresh();
    return changed;
  }
  function syncSaved(){
    if(writingKey||secret)return syncing;
    const version=++epoch;
    syncing=(async()=>{
      let record,id='',error='',damaged=false;
      try{
        record=await stored();
        if(record){
          await unseal(record);
          id=recordId(record);
        }
      }catch{
        damaged=!!record;
        error=damaged?'Không đọc được khóa đã lưu. Dán khóa mới để thay thế hoặc chọn Quên khóa.':
          'Trình duyệt đang chặn lưu trữ. Bạn vẫn có thể dùng khóa trong tab này.';
      }
      if(version!==epoch||writingKey||secret)return;
      storageError=error;broken=damaged;
      const changed=setCredential('',id,id&&engine.models.includes(record.model)?record.model:defaultModel);
      if(changed&&room.open)status('Khóa trên máy đã thay đổi. Kiểm tra lại trước khi gửi.');
      if(settings.open&&changed){
        // Never apply an old form over a newer choice made in another tab.
        settings.close();
        notice('Khóa đã thay đổi ở tab khác. Mở lại Gemini để xem cài đặt mới.');
      }
    })();
    return syncing;
  }
  function announceChange(){
    try{channel?.postMessage('changed')}catch{}
  }
  function listenForChanges(){
    if(channel||!window.BroadcastChannel)return;
    try{
      channel=new window.BroadcastChannel(dbName);
      channel.onmessage=event=>{if(event.data==='changed')syncSaved()};
    }catch{}
  }
  async function protectStorage(){
    // Persistent storage is a best effort. A declined request must not disable IndexedDB.
    try{
      if(navigator.storage?.persist&&!(await navigator.storage.persisted()))await navigator.storage.persist();
    }catch{}
  }


  const top=(title,caption)=>`<header><div><span class="ga-kicker">${icon} ${esc(caption)}</span><h2>${esc(title)}</h2></div>
    <button type="button" class="ga-close" data-ga-close>Đóng</button></header>`;
  const opener=(label='Cài đặt Gemini')=>`<button type="button" class="ga-launch" data-ga-config>${icon}${esc(label)}</button>`;
  function button(label,source){
    // Keep student answers out of attributes. Retain only buttons present after a UI redraw.
    const id=String(++serial);
    actions.set(id,source);
    if(!scheduled){
      scheduled=true;
      Promise.resolve().then(()=>{
        scheduled=false;
        const live=new Set(Array.from(document.querySelectorAll('[data-ga-review]'),b=>b.dataset.gaReview));
        for(const k of actions.keys())if(!live.has(k))actions.delete(k);
      });
    }
    return `<button type="button" class="ga-launch" data-ga-review="${id}">${icon}${esc(label)}</button>`;
  }
  const optionText=options=>Object.entries(options||{}).filter(([k])=>/^[A-Da-d]$/.test(k)).map(([k,v])=>k+'. '+v).join('\n');
  const figure=b=>b?'[Hình minh họa, chỉ gửi mô tả] '+[b.alt,b.caption].filter(Boolean).join(' · '):'';
  function passage(p){
    if(!p)return '';
    if(typeof p==='string')return p;
    const lines=p.blocks?.map(b=>b.type==='figure'?figure(b):b.text||b.lines?.join('\n'))||p.paragraphs||p.passage||[];
    return [p.title,...(Array.isArray(lines)?lines:[lines]),figure(p.figure)].filter(Boolean).join('\n');
  }
  function mc(question,ps,pick,other={}){
    const {prompt,options,answer,quote,explanation,distractorNote,limit,id}=question;
    return {number:String(id||1),kind:'mc',prompt:[prompt,...(Array.isArray(quote)?quote:[quote])].filter(Boolean).join('\n'),options:optionText(options),
      source:passage(ps)||question.passageExcerpt||'',answer:pick||'',key:answer,keySource:'Đáp án của đề',
      guide:[explanation,distractorNote,question.distractors?.[pick],limit].filter(Boolean).join('\n'),...other};
  }
  function one(row,title){
    if(!row.answer)return '';
    return button('Gemini chữa câu này',()=>({title:title||'Chữa câu '+row.number,rows:[row]}));
  }
  function essaySource(essay){
    if(essay.referenceText)return essay.referenceText;
    for(const scenario of Object.values(window.HSCA_ESSAY_SCENARIOS||{})){
      for(const slot of Object.values(scenario.slots||{})){
        const shared=slot.prompts?.find(p=>p.id===essay.id);
        if(shared?.referenceText)return shared.referenceText;
      }
    }
    return '';
  }
  function examRows(test,attempt){
    const rows=test.questions.map(item=>mc(item,test.passages.find(ps=>ps.id===item.passageId),attempt.answers[item.id],
      {first:attempt.firstAnswers?.[item.id]||''})).filter(r=>r.answer);
    if(attempt.mode==='full90')test.essays.forEach((essay,i)=>{
      const answer=attempt.essays?.[essay.id]||'';
      if(answer.trim())rows.push({kind:'essay',number:'V'+(i+1),prompt:essay.prompt,source:essaySource(essay),answer});
    });
    return rows;
  }
  function writing(card,mode){
    const slot=card.dataset.slotKey;
    const draft=card.querySelector('.essay-textarea').value.trim();
    const row={number:slot==='c1'?'1':'2',kind:'essay',answer:draft,
      prompt:card.querySelector('.essay-prompt').textContent,source:card.querySelector('.essay-reference')?.textContent||''};
    const saved=grade=>{
      if(!card.isConnected||draft!==card.querySelector('.essay-textarea').value.trim())return false;
      return window.HSCA_ESSAY_REVISIONS?.recordGrade(card,draft,grade);
    };
    open({title:mode==='hint'?'Gợi ý tư duy':'Chấm bản nháp · '+(slot==='c1'?'2 điểm':'4 điểm'),mode,slot,rows:[row],saved});
  }
  function refresh(){
    document.querySelectorAll('[data-ga-config]').forEach(b=>{
      b.classList.toggle('ga-ready',ready());
      if(b.id==='ga-top')b.title=ready()?modelName()+(savedId?' · Đã lưu trên máy này':' · Cài đặt'):'Cài đặt Gemini';
    });
    if(room.open&&q('[data-ga-connect]')){
      q('[data-ga-connect]').textContent=ready()?modelName()+(personal()?' · Đổi khóa':' · Máy chủ riêng'):'Nhập API key';
      q('[data-ga-send]').textContent=ready()?active.mode==='hint'?'Gửi để gợi ý':'Gửi Gemini chấm':'Thiết lập Gemini';
      q('[data-ga-disclosure]').textContent=(personal()||!local?'Gửi trực tiếp đến Google':'Gửi qua máy chủ riêng đến Google')+
        ' khi bạn bấm gửi. Có thể phát sinh phí API. Phản hồi để tham khảo.';
    }
  }
  async function configure(){
    const at=room.open;
    await syncing;
    if(writingKey||at!==room.open)return;
    document.getElementById('ga-notice').textContent='';
    const existing=personal();
    const intro=savedId?'Đã lưu khóa trên máy này. Bạn có thể đổi mô hình mà không cần dán lại khóa.':
      secret?'Khóa đang dùng tạm trong tab này. Bấm lưu để dùng lại ở lần sau.':
      local?'Máy chủ riêng đã bật Gemini. Bạn có thể dùng khóa cá nhân trên máy này.':
      'Dán khóa một lần để dùng Gemini mỗi khi mở lại web.';
    settings.innerHTML=top('Cài đặt Gemini','Văn H-SCA')+`<div class="ga-scroll">
      <p class="ga-intro" data-ga-state>${intro}</p>
      <label class="ga-label" for="ga-token">Gemini API key</label>
      <input id="ga-token" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="256" aria-describedby="ga-privacy" placeholder="${existing?'Để trống nếu giữ khóa hiện tại':'Dán API key của bạn'}">
      <div class="ga-row ga-help"><a href="https://aistudio.google.com/api-keys" target="_blank" rel="noopener noreferrer">Lấy khóa ở Google AI Studio ↗</a></div>
      <label class="ga-label" for="ga-model">Mô hình</label>
      <select id="ga-model">${engine.models.map((m,i)=>select(m,names[i])).join('')}</select>
      <p class="ga-muted" id="ga-privacy">Khóa được mã hóa khi lưu. Ai dùng chung hồ sơ trình duyệt cũng có thể dùng khóa.${savedId?' Chọn Quên khóa để xóa khỏi máy.':' Trên máy chung, chọn “Chỉ dùng trong tab”.'}</p>
      <p class="ga-error" role="alert">${esc(storageError)}</p>
      <div class="ga-row ga-choice">
        <button type="button" class="ga-primary" data-ga-save>${savedId?'Lưu thay đổi':'Lưu trên máy này'}</button>
        ${!savedId?'<button type="button" data-ga-tab>Chỉ dùng trong tab</button>':''}
        ${existing||broken?'<button type="button" data-ga-forget>Quên khóa</button>':''}
      </div>
      ${room.open?'':`<div class="ga-tip"><strong>Chữa bài ngoài lộ trình</strong><p>Dán đề, thêm ảnh hoặc PDF và nhập bài bạn đã làm.</p>
        <button type="button" data-ga-free>Chấm bài khác</button></div>`}
    </div>`;
    pref('#ga-model').value=model;
    if(!settings.open)settings.showModal();
    pref(existing?'#ga-model':'#ga-token').focus({preventScroll:true});
  }
  let noticeTimer;
  function notice(text){
    const el=document.getElementById('ga-notice');
    clearTimeout(noticeTimer);
    el.textContent=text;
    noticeTimer=setTimeout(()=>{el.textContent=''},4000);
  }
  function lockForm(busy){
    writingKey=busy;
    settings.querySelectorAll('button,select,input').forEach(el=>{el.disabled=busy});
    settings.setAttribute('aria-busy',String(busy));
  }
  function finishSettings(message){
    if(settings.open){
      pref('#ga-token').value='';
      settings.close();
    }
    if(room.open)status(message);
    else notice(message);
  }
  async function apply(remember){
    if(writingKey)return;
    const token=pref('#ga-token'),input=token.value.trim(),choice=pref('#ga-model').value;
    if((input||!personal())&&!engine.validKey(input)){
      pref('[role=alert]').textContent='Hãy nhập đầy đủ API key từ Google AI Studio. Không dùng mật khẩu hoặc mã truy cập lớp.';
      token.focus();return;
    }
    const version=++epoch;
    lockForm(true);
    try{
      if(!remember){
        setCredential(input||secret,'',choice);
        finishSettings('Đang dùng khóa trong tab này. Tải lại hoặc đóng tab sẽ xóa khóa tạm.');
        return;
      }
      if(input||!savedId||model!==choice){
        const value=input||await readKey(savedId);
        const record=await seal(value,choice);
        if(version!==epoch)return;
        await stored('save',record,broken?undefined:savedId);
        const check=await stored();
        if(recordId(record)!==recordId(check)||await unseal(check)!==value)throw new Error('verify');
        if(version!==epoch)return;
        storageError='';broken=false;
        setCredential('',recordId(record),choice);
        announceChange();
        protectStorage();
      }
      finishSettings('Đã lưu khóa và mô hình. Lần sau mở web trên trình duyệt này, bạn có thể dùng ngay.');
    }catch{
      if(settings.open&&version===epoch){
        pref('[role=alert]').textContent=savedId?'Chưa cập nhật được khóa. Kiểm tra quyền lưu dữ liệu của trang rồi thử lại.':
          'Chưa xác nhận được việc lưu khóa. Kiểm tra quyền lưu dữ liệu hoặc chọn Chỉ dùng trong tab.';
      }
    }finally{lockForm(false)}
  }
  async function forget(){
    if(writingKey)return;
    const removeSaved=!!savedId||broken;
    const version=++epoch;
    lockForm(true);
    try{
      if(removeSaved)await stored('delete',null,broken?undefined:savedId);
      if(version!==epoch)return;
      if(removeSaved){storageError='';broken=false;announceChange()}
      setCredential('','',defaultModel);
      finishSettings(removeSaved?'Đã xóa khóa Gemini khỏi trình duyệt này.':'Đã xóa khóa tạm khỏi tab này.');
    }catch{
      if(settings.open)pref('[role=alert]').textContent='Chưa xóa được khóa đã lưu. Kiểm tra quyền lưu dữ liệu trang rồi thử lại.';
    }finally{lockForm(false)}
  }
  settings.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b||writingKey)return;
    const d=b.dataset;
    if('gaClose' in d)settings.close();
    if('gaSave' in d)apply(true);
    if('gaTab' in d)apply(false);
    if('gaForget' in d)forget();
    if('gaFree' in d){
      if(pref('#ga-token').value.trim()||pref('#ga-model').value!==model){
        pref('[role=alert]').textContent='Hãy áp dụng cài đặt khóa và mô hình trước khi mở bài khác.';
        pref('[data-ga-save]').focus();return;
      }
      settings.close();
      open({free:true,title:'Chấm bài khác'});
    }
  });
  settings.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&e.target.id==='ga-token'){
      e.preventDefault();
      pref('[data-ga-save]').focus();
    }
  });
  settings.addEventListener('cancel',e=>{if(writingKey)e.preventDefault()});
  settings.addEventListener('close',()=>{if(!settings.open)settings.innerHTML=''});

  function list(rows){
    return rows.filter(r=>r&&r.answer?.trim()&&r.answer!=='____');
  }
  function filters(rows){
    return [['all','Tất cả câu đã làm',rows],['retry','Sai hoặc chưa có đáp án',rows.filter(r=>engine.verdict(r)!=='right')],
      ['changed','Đã đổi đáp án',rows.filter(r=>r.first&&r.first!==r.answer)],
      ['written','Tự luận và câu ngắn',rows.filter(r=>['short','essay'].includes(r.kind))]].filter(f=>f[2].length);
  }
  function chunks(rows){
    const groups=[];let group=[],weight=0;
    for(const r of rows){
      const n=JSON.stringify(r).length;
      if(group.length&&(group.length===engine.batchSize||weight+n>31000)){
        groups.push(group);group=[];weight=0;
      }
      group.push(r);weight+=n;
    }
    if(group.length)groups.push(group);
    return groups;
  }
  function open(spec){
    if(!spec||job)return;
    document.getElementById('ga-notice').textContent='';
    const sets=(spec.sets||[{title:spec.title,rows:spec.rows||[]}]).map(set=>({...set,
      rows:spec.mode==='hint'?set.rows:list(set.rows)})).filter(s=>s.rows.length);
    active={...spec,sets,mode:spec.mode||'review',index:0,filter:'all',page:0,files:[],rows:[],includeReasons:true,free:spec.free||false};
    const empty=!sets.length&&!active.free;
    const label=spec.mode==='grade'||spec.mode==='hint'?'Phòng viết':'Gemini · Chữa bài';
    room.innerHTML=top(spec.title,label)+`<div class="ga-scroll">
      ${empty?`<div class="ga-empty"><h3>${spec.mode==='grade'?'Bạn chưa viết bản nháp':'Chưa có câu trả lời để chấm'}</h3>
        <p>${esc(spec.empty||'Nhập bài làm của bạn rồi mở lại Gemini.')}</p>
        <div class="ga-row"><button type="button" class="ga-primary" data-ga-close>Về làm bài</button><button type="button" data-ga-other>Chấm bài khác</button></div></div>`:
        `<div class="ga-bar"><button type="button" data-ga-connect></button><span class="ga-muted" data-ga-total></span></div>
         <div class="ga-form">
         ${active.free?`<label for="ga-draft" class="ga-label">Bài làm của bạn</label>
           <textarea id="ga-draft" rows="4" maxlength="24000" placeholder="Nhập câu trả lời, bài viết hoặc các đáp án đã chọn…"></textarea>`:
           `<div class="ga-pickers">${sets.length>1?`<select aria-label="Bài trong buổi" data-ga-set>${sets.map((s,i)=>select(i,s.title)).join('')}</select>`:''}<div data-ga-sort></div><div data-ga-pages></div></div>
            <div data-ga-overview></div>`}
          <section class="ga-context">
            <details data-ga-more><summary>${active.free?'Đề bài và ngữ liệu':'Bổ sung đề, ảnh hoặc PDF'}</summary>
              <p class="ga-muted">Chỉ thêm phần bạn được phép gửi cho Google. Gemini không tự mở Drive, bảng lớp hay tệp mốc cá nhân.</p>
              <textarea data-ga-extra aria-label="Bổ sung đề, ngữ liệu hoặc cách bạn suy luận" maxlength="24000" rows="3" placeholder="Dán nguyên câu hỏi, các phương án và đoạn cần đọc. Có thể ghi thêm lý do bạn chọn…"></textarea>
              <div class="ga-row"><button type="button" data-ga-attach>Thêm ảnh / PDF</button><span class="ga-muted">Tối đa 4 tệp, tổng 10 MB</span></div>
              <input type="file" data-ga-files hidden multiple accept="image/jpeg,image/png,image/webp,application/pdf">
            </details>
            <div data-ga-attached></div><div class="ga-row" hidden data-ga-warn><span role="alert" class="ga-error" data-ga-file-error></span><button type="button" data-ga-dismiss>Bỏ qua tệp lỗi</button></div>
          </section>
        </div>
        <div data-ga-out tabindex="-1"></div>`}
    </div>${empty?'':`<footer><div><p class="ga-muted" data-ga-disclosure></p><p data-ga-status role="status"></p></div>
    <button type="button" data-ga-send class="ga-primary"></button><button type="button" hidden data-ga-stop>Hủy chờ</button></footer>`}`;
    if(!room.open)room.showModal();
    if(!empty){
      refresh();
      if(active.free)q('[data-ga-more]').open=true;
      else chooseSet();
    }
    q('[data-ga-close]').focus({preventScroll:true});
  }
  function chooseSet(){
    const set=active.sets[active.index];
    const entries=filters(set.rows);
    active.filter='all';active.page=0;
    q('[data-ga-sort]').innerHTML=entries.length>1&&set.rows.length>1?`<select aria-label="Nhóm câu" data-ga-filter>${entries.map(([v,t,rows])=>select(v,t+' · '+rows.length)).join('')}</select>`:'';
    chooseFilter();
  }
  function chooseFilter(){
    const entries=filters(active.sets[active.index].rows);
    const rows=entries.find(e=>e[0]===active.filter)[2];
    active.groups=chunks(rows);active.page=0;
    q('[data-ga-pages]').innerHTML=active.groups.length<2?'':`<select aria-label="Nhóm gửi Gemini" data-ga-page>${active.groups.map((g,i)=>select(i,'Lượt '+(i+1)+' · Câu '+g.map(r=>r.number).join(', '))).join('')}</select>`;
    preview();
  }
  function answerText(r){
    const chain=r.first&&r.first!==r.answer?'Lần đầu '+r.first+' → Chốt ':'';
    return chain+(r.answer||'Chưa viết');
  }
  function keyLabel(r){
    if(!r.key)return '';
    const status=engine.verdict(r);
    if(r.kind==='tf')return [...r.key].map((c,i)=>'abcd'[i]+'. '+c+(c===r.answer[i]?' ✓':' ✗')).join(' · ');
    return (status?labels[status]+' · ':'')+(r.keySource||'Đáp án')+' '+r.key;
  }
  const paragraph=(name,s)=>s?`<p><b>${esc(name)}</b> ${esc(s)}</p>`:'';
  function preview(){
    const rows=active.rows=active.groups[active.page];
    const count=active.groups.length;
    q('[data-ga-total]').textContent=count>1?'Lượt '+(active.page+1)+'/'+count+' · Chỉ gửi nhóm đang chọn':rows.length+' câu';
    const all=rows.map(r=>{
      const name='Câu '+r.number+(r.page?' · Trang '+r.page:'')+' · '+kind[r.kind];
      return `<article><div class="ga-row"><strong>${esc(name)}</strong>${r.key?`<span class="ga-chip">${esc(keyLabel(r))}</span>`:''}</div>
        ${paragraph('',r.prompt)}${paragraph('',r.options)}${paragraph('Bạn trả lời',answerText(r))}
        ${paragraph('Phạm vi và căn cứ',r.scope)}${paragraph('Lí do bạn ghi',r.reason)}
        ${r.source||r.guide?`<details><summary>Xem ngữ liệu và lời giải kèm theo</summary>${paragraph('',r.source)}${paragraph('Hướng dẫn',r.guide)}</details>`:''}
        </article>`;
    }).join('');
    const missing=rows.some(r=>r.needSource&&!r.source);
    q('[data-ga-overview]').innerHTML=`<details class="ga-preview" ${rows.length===1&&!missing?'open':''}><summary>Xem nội dung gửi · ${rows.length} câu</summary>${all}</details>
      ${missing?'<p class="ga-warn">Đề gốc nằm trong tài liệu lớp. Thêm ảnh hoặc dán phần đề liên quan để Gemini đối chiếu chính xác.</p>':''}
      ${rows.some(r=>r.reason)?`<label class="ga-reason"><input type="checkbox" data-ga-reason ${active.includeReasons?'checked':''}> Gửi kèm lí do đã ghi</label>`:''}`;
    q('[data-ga-more]').open=missing||!!q('[data-ga-extra]').value;
    clearResult();
    recall();
  }

  function status(text,error=false){
    const node=q('[data-ga-status]');
    if(node){node.textContent=text;node.classList.toggle('ga-error',error);}
  }
  function clearResult(){
    q('[data-ga-out]').innerHTML='';
    status('');
  }
  function fileList(){
    q('[data-ga-attached]').innerHTML=active.files.map((f,i)=>`<div class="ga-attachment"><span>${esc(f.name)} · ${Math.ceil(f.size/1024)} KB</span>
      <button type="button" data-ga-remove="${i}" aria-label="Bỏ tệp ${i+1}">Bỏ</button></div>`).join('');
    q('[data-ga-file-error]').textContent='';
    q('[data-ga-warn]').hidden=true;
    clearResult();
  }
  const formats=['image/jpeg','image/png','image/webp','application/pdf'];
  function addFiles(files){
    const next=[...active.files,...files],error=q('[data-ga-file-error]');
    q('[data-ga-more]').open=true;
    if(!files.length)return;
    q('[data-ga-warn]').hidden=false;
    if(next.some(f=>!formats.includes(f.type)||!f.size)){
      error.textContent='Chỉ chọn tệp JPG, PNG, WebP hoặc PDF có nội dung.';return;
    }
    if(next.length>4||next.reduce((sum,f)=>sum+f.size,0)>10*1024*1024){
      error.textContent='Hãy chọn tối đa 4 tệp với tổng dung lượng dưới 10 MB.';return;
    }
    active.files=next;fileList();
  }
  function readFile(file){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onerror=reader.onabort=()=>reject(new Error('file'));
      reader.onload=()=>resolve({mimeType:file.type,data:reader.result.split(',')[1]});
      reader.readAsDataURL(file);
    });
  }
  function payload(){
    const extra=q('[data-ga-extra]').value.trim();
    if(active.free){
      return {mode:'review',rows:[{number:'1',kind:'short',prompt:'Đối chiếu từng ý của bài làm với đề đính kèm.',
        answer:q('#ga-draft').value.trim(),needSource:true}],extra};
    }
    const rows=active.rows.map(r=>q('[data-ga-reason]')?.checked===false?{...r,reason:''}:r);
    if(active.mode==='review')return {mode:'review',rows,extra};
    const r=rows[0];
    return {mode:active.mode,slot:active.slot,prompt:r.prompt,draft:r.answer,reference:[r.source,extra].filter(Boolean).join('\n')};
  }
  function marked(text,excerpt){
    const pos=excerpt?text.indexOf(excerpt):-1;
    if(pos<0)return '';
    const start=Math.max(0,pos-65),end=Math.min(text.length,pos+excerpt.length+70);
    return `<blockquote>${start?'…':''}${esc(text.slice(start,pos))}<mark>${esc(excerpt)}</mark>${esc(text.slice(pos+excerpt.length,end))}${end<text.length?'…':''}</blockquote>`;
  }
  function reviewHTML(data,request){
    return `<section class="ga-summary"><h3>Điểm cần chú ý</h3><p>${esc(data.summary)}</p></section>`+data.rows.map((item,i)=>{
      const r=request.rows[i],level=item.verdict;
      const choice=['mc','tf'].includes(r.kind)?paragraph('Bạn chọn',answerText(r)):'';
      return `<article class="ga-item">
       <div class="ga-row"><h3>Câu ${esc(r.number)}</h3><span class="ga-tag ga-${level}">${esc(labels[level])}</span></div>
       ${choice}${r.key?paragraph(r.kind==='tf'?(r.keySource||'Đáp án'):'',keyLabel(r)):'<p class="ga-muted">Nhận xét của AI · Chưa có khóa chấm</p>'}
       ${r.prompt?`<details><summary>Xem lại câu hỏi</summary>${paragraph('',r.prompt)}${paragraph('',r.options)}</details>`:''}
       ${marked(r.answer,item.excerpt)}
       ${paragraph('Căn cứ',item.basis)}
       ${paragraph('Nhận xét',item.diagnosis)}
       ${paragraph('Cách sửa',item.fix)}</article>`;
    }).join('')+`<div class="ga-tip"><h3>Trước khi chốt đáp án</h3><p>${esc(data.selfCheck)}</p></div>`;
  }
  const decimal=v=>Number(v).toLocaleString('vi-VN');
  function essayHTML(data,request){
    const grade=request.mode==='grade';
    return `<section class="ga-summary"><h3>${grade?'Điểm tham khảo · '+decimal(data.total)+' / '+data.maxScore:'Hướng triển khai'}</h3>
      <p>${esc(data.summary)}</p></section>${marked(request.draft,data.excerpt)}
      ${grade?data.criteria.map(c=>`<article class="ga-item"><div class="ga-row"><h3>${esc(c.label)}</h3><span class="ga-chip">${decimal(c.score)} / ${decimal(c.maxScore)}</span></div>${paragraph('',c.feedback)}</article>`).join(''):''}
      <div class="ga-tip"><h3>${grade?'Sửa trước hai việc':'Tự hỏi khi viết'}</h3><ol>${data.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`;
  }
  function show(data,request,reused){
    const out=q('[data-ga-out]');
    out.innerHTML=(request.mode==='review'?reviewHTML(data,request):essayHTML(data,request))+
      (active.groups?.length>active.page+1?'<button type="button" data-ga-next>Xem nhóm câu tiếp theo →</button>':'');
    status(reused?'Đã xem trong tab này · Chưa gửi lại.':'Đã nhận phản hồi. Điểm trên web được giữ nguyên.');
    if(!reused&&request.mode==='grade'&&active.saved){
      status(active.saved(data)?'Đã lưu điểm tham khảo cho phiên bản này.':'Bài thay đổi hoặc trình duyệt chưa lưu được điểm.');
    }
    if(!reused){
      const preview=q('.ga-preview');
      if(preview)preview.open=false;
      q('[data-ga-more]').open=false;
      out.focus({preventScroll:true});out.scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  const cacheKey=req=>JSON.stringify([personal()?model:'local',req]);
  function recall(){
    if(active.files.length||!ready())return;
    const request=payload(),last=cache.get(cacheKey(request));
    if(last)show(last,request,true);
  }
  function busy(on){
    room.querySelectorAll('.ga-form :is(input,textarea,select,button),[data-ga-connect],[data-ga-next]').forEach(e=>{e.disabled=on});
    q('[data-ga-send]').hidden=on;q('[data-ga-stop]').hidden=!on;
  }
  function cancel(){
    if(!job)return;
    const old=job;job=null;
    clearTimeout(old.timer);old.controller.abort();
    if(room.open){busy(false);status('Đã dừng chờ. Yêu cầu đã gửi có thể vẫn được tính phí.');}
  }
  async function run(){
    if(job||!active)return;
    const current=active;
    await syncing;
    if(job||!room.open||current!==active)return;
    if(!ready()){configure();return;}
    if(q('[data-ga-file-error]').textContent){q('[data-ga-more]').open=true;status('Chọn lại tệp hoặc xóa cảnh báo trước khi gửi.',true);return;}
    const request=payload();
    if(active.free&&!request.rows[0].answer){status('Nhập bài làm cần chấm.',true);q('#ga-draft').focus();return;}
    if(request.rows?.some(r=>r.needSource&&!r.source)&&!request.extra&&!active.files.length){
      q('[data-ga-more]').open=true;
      q('[data-ga-extra]').focus();status('Hãy dán đề hoặc chọn ảnh / PDF có câu hỏi và ngữ liệu.',true);return;
    }
    if(!personal()&&active.files.length){status('Tệp đính kèm cần khóa cá nhân. Bấm cài đặt để nhập khóa.',true);return;}
    if(!personal()&&new Blob([JSON.stringify(request)]).size>128*1024){status('Bài vượt giới hạn máy chủ riêng. Chọn ít câu hơn.',true);return;}
    const state=active,hash=cacheKey(request),controller=new AbortController();
    const task={controller,timer:setTimeout(()=>controller.abort(),90000)};
    job=task;busy(true);status('Đang đối chiếu bài với đề…');
    try{
      const files=await Promise.all(state.files.map(readFile));
      if(task!==job)return;
      if(controller.signal.aborted){status('Hết thời gian đọc tệp. Thử gửi ít trang hơn.',true);return;}
      let response;
      if(personal()){
        let apiKey;
        try{apiKey=await readKey(savedId)}catch{
          if(job===task){
            await syncSaved();
            if(room.open)status('Khóa đã thay đổi hoặc không còn trên máy. Hãy kiểm tra cài đặt Gemini trước khi gửi lại.',true);
          }
          return;
        }
        if(task!==job||controller.signal.aborted)return;
        response=await engine.requestCoach(request,{apiKey,model,files,signal:controller.signal});
      }else{
        const res=await fetch('./api/essay-coach',{method:'POST',redirect:'error',credentials:'omit',cache:'no-store',
          headers:{'Content-Type':'application/json'},body:JSON.stringify(request),signal:controller.signal});
        response={status:res.status,body:await res.json()};
      }
      if(job!==task||active!==state||!room.open)return;
      if(controller.signal.aborted){status('Hết thời gian chờ. Thử lại từng câu.',true);return;}
      if(response.status!==200){status(response.body.error||'Chưa nhận được kết quả. Vui lòng thử lại.',true);return;}
      if(!files.length){
        if(cache.size>=15)cache.delete(cache.keys().next().value);
        cache.set(hash,response.body);
      }
      show(response.body,request,false);
    }catch(e){
      if(job===task)status(controller.signal.aborted?'Hết thời gian chờ. Hãy thử lại với ít câu hơn.':
        e.message==='file'?'Chưa đọc được tệp đính kèm. Hãy chọn lại.':'Không thể nhận phản hồi. Kiểm tra kết nối hoặc thử lại từng câu.',true);
    }finally{
      clearTimeout(task.timer);
      if(job===task){job=null;if(room.open)busy(false);}
    }
  }
  function dispose(){
    cancel();
    if(active)active.files=[];
    active=null;
    room.innerHTML='';
  }
  room.addEventListener('close',()=>{if(!room.open)dispose()});
  room.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if('gaClose' in d){cancel();room.close();}
    if('gaConnect' in d)configure();
    if('gaSend' in d)run();
    if('gaOther' in d)open({free:true,title:'Chấm bài khác'});
    if('gaStop' in d)cancel();
    if('gaDismiss' in d)fileList();
    if('gaAttach' in d)q('[data-ga-files]').click();
    if('gaRemove' in d){active.files.splice(Number(d.gaRemove),1);fileList();}
    if('gaNext' in d){
      q('[data-ga-page]').value=String(++active.page);preview();
      q('.ga-scroll').scrollTop=0;
    }
  });
  room.addEventListener('change',e=>{
    if(job)return;
    const t=e.target,d=t.dataset;
    if('gaFiles' in d){addFiles(Array.from(t.files));t.value='';}
    if('gaReason' in d){active.includeReasons=t.checked;clearResult();recall();}
    if('gaSet' in d){
      active.index=Number(t.value);active.files=[];q('[data-ga-extra]').value='';fileList();chooseSet();
    }
    if('gaFilter' in d){active.filter=t.value;chooseFilter();}
    if('gaPage' in d){active.page=Number(t.value);preview();}
  });
  room.addEventListener('input',e=>{if(e.target.matches('textarea'))clearResult()});
  room.addEventListener('paste',e=>{
    if(job||!q('[data-ga-files]'))return;
    const files=Array.from(e.clipboardData?.files||[]);
    if(files.length){e.preventDefault();addFiles(files);}
  });
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-ga-config]')){configure();return;}
    const b=e.target.closest('button[data-ga-review]');
    if(b&&actions.has(b.dataset.gaReview))open(actions.get(b.dataset.gaReview)(b));
  });
  window.addEventListener('hashchange',()=>{
    if(settings.open)settings.close();
    if(room.open){cancel();room.close();}
  });
  window.addEventListener('pagehide',()=>{
    ++epoch;
    channel?.close();channel=null;
    if(settings.open){pref('#ga-token').value='';settings.close()}
    if(room.open)room.close();
    dispose();
    secret='';savedId='';model=defaultModel;cache.clear();
  });
  function restoreKey(){
    listenForChanges();
    syncSaved();
  }
  if(window.isSecureContext)restoreKey();
  window.addEventListener('pageshow',e=>{if(e.persisted)restoreKey()});
  window.addEventListener('focus',()=>{
    if(!channel&&!settings.open&&!secret&&window.isSecureContext)syncSaved();
  });
  window.addEventListener('load',()=>{
    const url=new URL(window.location.href);
    if(url.searchParams.get('gemini')!=='1')return;
    url.searchParams.delete('gemini');
    window.history.replaceState(window.history.state,'',url.href);
    configure();
  });
  // Use only the displayed question. Never load the error history or its backup for a review.
  function addErrorActions(){
    const root=document.getElementById('radar-root');
    if(!root||typeof MutationObserver==='undefined')return;
    const text=(target,selector)=>target.querySelector(selector)?.textContent.trim()||'';
    const fromPill=(card,cls)=>text(card,'.error-answer-compare .'+cls).match(/:\s*([ABCD])\.\s*([\s\S]*)$/);
    function pickedRow(card){
      const quiz=card.classList.contains('error-quiz-shell');
      const label=text(card,quiz?'.error-quiz-head .module-code':'.error-card-head .meta-chip');
      const number=label.match(/Câu\s+(\d+)/i)?.[1]||'1';
      const options={};
      let answer,key;
      if(quiz){
        for(const el of card.querySelectorAll('.error-quiz-options [data-opt]')){
          const k=el.dataset.opt;
          options[k]=text(el,'span:last-child');
          if(el.classList.contains('is-selected'))answer=k;
          if(el.classList.contains('is-right-ans'))key=k;
        }
      }else{
        const chosen=fromPill(card,'is-wrong'),correct=fromPill(card,'is-correct');
        if(!chosen||!correct)return;
        answer=chosen[1];key=correct[1];
        options[answer]=chosen[2];options[key]=correct[2];
      }
      if(!answer||!key)return;
      const question={prompt:text(card,'.question-prompt'),quote:text(card,'.question-quote'),
        options,answer:key,passageExcerpt:text(card,'.error-quiz-passage')};
      const guide=Array.from(card.querySelectorAll(quiz?'.error-quiz-feedback p':'.trap-row'))
        .map(el=>el.textContent.trim()).filter(s=>/^(Lời giải|Phân tích bẫy|Căn cứ)/i.test(s)).join('\n');
      const row=mc(question,null,answer,{number,guide});
      return {title:'Chữa câu trong Sổ lỗi sai',rows:[row]};
    }
    function decorate(){
      for(const target of root.querySelectorAll('.error-answer-compare,.error-quiz-feedback')){
        const card=target.closest('.error-card,.error-quiz-shell');
        if(!card||card.querySelector('[data-ga-review]'))continue;
        if(target.classList.contains('error-answer-compare')&&!fromPill(card,'is-wrong'))continue;
        target.insertAdjacentHTML('afterend',button('Gemini chữa câu này',()=>pickedRow(card)));
      }
    }
    new MutationObserver(decorate).observe(root,{childList:true,subtree:true});
    decorate();
  }
  addErrorActions();

  window.HSCA_GEMINI={button,opener,mc,one,open,writing,essaySource,examRows,passage,optionText,chunks};
})();
