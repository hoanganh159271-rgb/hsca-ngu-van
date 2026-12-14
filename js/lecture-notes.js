
(function(){
  'use strict';
  const store=window.HSCA_CLIP_STORE;
  const {removed,pending}=window.HSCA_CLIPS;
  let data,picks,checks,all,allClips,byRef;
  const {lessons,plan,groups}=window.HSCA_CLASSES;
  const cls=window.HSCA_CLASSROOM;
  const {escape:esc}=window.HSCA_TUTOR;
  const room=document.getElementById('clip-room');
  const labels={k:'Trọng tâm',m:'Cách làm',b:'Bẫy thầy cô nhắc',l:'Lưu ý khi học',v:'Trên màn hình'};
  const lookup={Q12:'Thứ tự lập luận',Q13:'Ai đang nói trong bài thơ?',Q14:'Hai dòng thơ gợi điều gì?',Q18:'Từ “múi bưởi” đến cảm nhận về cảnh thu',logic:'Trước khi đổi đáp án',all:'Tra cứu mốc bài giảng'};
  const fold=s=>window.HSCA_STUDY.foldVietnamese(s).trim();
  const course=id=>groups[lessons[id].source]+' · '+lessons[id].num;
  const fallback=id=>removed[id]||pending[id];
  const warning=id=>removed[id]?'Chủ kênh đã xóa video.':pending[id]?'Chưa xác minh được lời giảng và mốc của bài này.':id==='r33'?'Đề 02 chỉ có bản chữa viết tay.':'';
  const tips={
    Q12:'Đọc hết đoạn mở. Tìm nhận định mà các đoạn sau cùng làm rõ. Câu hỏi dẫn nhập có thể đứng trước nhận định ấy. Đoạn cuối có thể chỉ đề xuất giải pháp.',
    Q13:'Tìm dấu hiệu xưng hô và tách người đang cảm nhận với người được tả. “Ta”, “mình” chưa đủ chứng minh người nói đã xa quê.',
    Q14:'Đọc cả hai vế có chữ “vẫn”. So cách hiểu về sự ổn định của cảnh với cách hiểu về thời gian. Cách nào giải thích được cả hình ảnh và giọng thơ?',
    Q18:'“Múi bưởi” giúp hình dung nét cong của trăng non. Đề hỏi cảm nhận nên đọc thêm nắng thu, con nghé đợi và nhịp chiều chậm để kiểm tra sắc thái êm dịu. Muốn chọn vị ngọt, cần chi tiết gợi vị giác.',
    logic:'Hỏi chi tiết thì đọc ngay quanh từ khóa. Hỏi cảm nhận thì thử cách hiểu ấy trong khổ thơ. Hỏi thông điệp thì so với toàn bài. Trước khi đổi đáp án, hãy chỉ ra căn cứ mới khiến lựa chọn cũ kém phù hợp.'
  };
  function index(){
    ({lessons:data,picks,checks}=window.HSCA_CLIPS);
    all=Object.keys(lessons).filter(id=>data[id]);
    allClips=all.flatMap(id=>data[id].slice(1).map(([tag,time,text],i)=>({
      id,tag,time,text,ref:id+'.'+(i+1),
      keys:fold([course(id),lessons[id].title,id,data[id][0],time,labels[tag],text].join(' '))
    })));
    byRef=new Map(allClips.map(c=>[c.ref,c]));
  }
  index();
  const selection=id=>(picks[id]||'').split(' ').map(ref=>byRef.get(ref)).filter(Boolean);
  const related=id=>plan[id]?[...plan[id].core,...plan[id].extra]:[id];
  const smallBtn=(id,label)=>`<button type="button" class="cn-trigger" data-clips="${id}">${cls.icon('clock')}<span>${esc(label)}</span></button>`;
  function button(id){
    if(data[id])return smallBtn(id,(id==='b3'?'Trang chiếu':'Tóm tắt')+' · '+(data[id].length-1)+' mốc');
    if(fallback(id))return smallBtn(id,'Bài ôn thay thế');
    if(!all.length&&id!=='r33'&&(lessons[id]||plan[id]))return smallBtn(id,'Mốc bài giảng');
    if(plan[id])return smallBtn(id,'Tóm tắt buổi học');
    return '';
  }
  function hero(id){
    if(id==='all')return `<div class="cn-index">${smallBtn('all',all.length?'Tìm trong '+allClips.length+' mốc':'Mở tệp mốc bài giảng')}${smallBtn('logic','Khi phân vân đáp án')}</div>`;
    if(!all.length)return `<button class="cn-hero" type="button" data-clips="${id}">${cls.icon('book')}<span><b>Mốc bài giảng</b><small>Mở tệp để xem tóm tắt và bẫy theo buổi</small></span>${cls.icon('next')}</button>`;
    const selected=selection(id), n=selected.length;
    if(!n)return '';
    return `<button class="cn-hero" type="button" data-clips="${id}">${cls.icon('book')}<span><b>Tóm tắt bài giảng</b><small>${n} mốc nên xem · ${esc(data[selected[0].id][0])}</small></span>${cls.icon('next')}</button>`;
  }
  const search=id=>data[id]?[data[id][0],...data[id].slice(1).map(([tag,time,t])=>[labels[tag],time,t].join(' '))].join(' '):warning(id);
  const seconds=s=>s.split(':').reduce((acc,n)=>acc*60+Number(n),0);
  // Links pasted by the learner live in this dialog only. Never persist or transmit a pasted URL.
  const temp=new Map();
  function youtube(id,raw){
    let u;
    try{u=new URL(raw.trim())}catch{return null}
    if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.port)return null;
    const parts=u.pathname.split('/');
    const v=u.hostname==='youtu.be'?parts[1]:
      ['www.youtube.com','youtube.com','m.youtube.com','music.youtube.com'].includes(u.hostname)?
      (u.pathname==='/watch'?u.searchParams.get('v'):['live','shorts','embed'].includes(parts[1])?parts[2]:''):'';
    if(!v||!/^[\w-]{11}$/.test(v))return null;
    let hash=0;
    for(const ch of v)hash=(Math.imul(hash,31)+ch.charCodeAt(0))>>>0;
    if(hash%65536!==checks[id])return null;
    const dest=new URL('/watch',u.origin);
    dest.protocol='https:';dest.hostname='www.youtube.com';
    dest.searchParams.set('v',v);
    return dest.href;
  }
  function timeTarget(id,time){
    const a=cls.lecture(id);
    const ready=a.kind==='video'||temp.has(id);
    const u=new URL(temp.get(id)||a.url);
    if(ready)u.searchParams.set('t',seconds(time)+'s');
    return {ready,url:u.href,via:a.via};
  }
  function jump(c){
    const {url,ready,via}=timeTarget(c.id,c.time);
    const hint=ready?'Phát từ '+c.time:'Mở '+via+' rồi tua đến '+c.time;
    return `<a class="cn-time" href="${esc(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" title="${hint}" aria-label="${esc(hint+' · '+course(c.id))}">${cls.icon('play')}${c.time}</a>`;
  }
  let key='',scope='',filter='',term='',limit=0;
  const pick=s=>room.querySelector(s);
  const message=txt=>{pick('[data-cn-status]').textContent=txt};
  const source=id=>data[id]?.[0]||lessons[id].title;
  function note(c){
    const saved=window.HSCA_LEARN.markTime(c.id)===c.time;
    return `<li class="cn-moment" data-cn-ref="${c.ref}">
      <div>${jump(c)}<span class="cn-type cn-${c.tag}">${esc(labels[c.tag])}</span>
      <button type="button" data-cn-save="${c.ref}" aria-label="Lưu mốc ${c.time} · ${esc(course(c.id))}" ${saved?'disabled':''}>${saved?'Đã lưu':'Lưu mốc'}</button></div>
      <p>${esc(c.text)}</p></li>`;
  }
  function connect(id){
    if(temp.has(id))return `<div class="cn-connected">Đã nhận đúng bài · Các mốc mở thẳng video. <button type="button" data-cn-unlink="${id}">Quên link</button></div>`;
    return `<details class="cn-connect"><summary>Tua thẳng trên YouTube</summary>
      <p>Mở ô D${lessons[id].row} bằng tài khoản học, rồi dán địa chỉ video YouTube ở đây một lần. Link chỉ dùng trong cửa sổ này và được xóa khi đóng.</p>
      <form data-cn-form="${id}" autocomplete="off"><input type="url" required maxlength="2048" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Dán địa chỉ video YouTube" aria-label="Đường dẫn YouTube của ${esc(course(id))}"><button type="submit">Dùng link</button></form>
      <p class="cn-problem" role="alert"></p></details>`;
  }
  function block(id,list){
    const a=cls.lecture(id),cell=a.kind==='cell',via=a.via;
    const relatedLabel=plan[key]&&!related(key).includes(id)?' · Ôn liên quan':'';
    const more=list.length<data[id].length-1;
    const help=id==='b3'?'Chỉ đối chiếu hình trên màn hình. Các gợi ý thao tác do web bổ sung.':
      cell&&!temp.has(id)?'Bấm mốc để đến '+via+'. Bấm video trong ô rồi tua theo thời gian đã ghi.':'Bấm thời gian để mở đúng đoạn.';
    return `<section class="cn-group" data-cn-lesson="${id}">
      <div class="cn-caption">${esc(course(id)+relatedLabel)} · ${cell?'YouTube':'Drive'}</div>
      <h3>${esc(source(id))}</h3><p class="cn-help">${esc(help)}</p>
      <ol>${list.map(note).join('')}</ol>
      <div class="cn-bottom">${more?`<button type="button" data-cn-only="${id}">Cả bài · ${data[id].length-1} mốc</button>`:''}
      ${cell?connect(id):''}</div></section>`;
  }
  function unavailable(id){
    const alt=fallback(id);
    if(!warning(id))return '';
    const choice=alt&&(data[alt]?`<button type="button" data-cn-only="${alt}">${esc(source(alt))}</button>`:cls.watchLink(alt,source(alt),'lv-link lv-soft'));
    return `<div class="cn-alert"><strong>${esc(course(id))}</strong> · ${esc(warning(id))}
      ${alt?`<p>Gợi ý ôn thêm với ${choice}. Đây là một bài khác.</p>`:''}
      ${id==='r33'||pending[id]?cls.watchLink(id,id==='r33'?'Bản chữa viết tay':'Mở ô của lớp','lv-link lv-soft'):''}</div>`;
  }
  const option=(val,label)=>`<option value="${esc(val)}">${esc(label)}</option>`;
  function options(){
    const set=new Set([...(plan[key]?related(key):[]),...selection(key).map(c=>c.id)]);
    if(lessons[key]){set.add(key);if(fallback(key))set.add(fallback(key))}
    const opts=[...(picks[key]?[option('pick','Mốc nên xem trước')]:[]),
      ...(plan[key]?[option('session','Tất cả bài trong buổi')]:[]),
      ...Array.from(set).map(id=>option(id,course(id)+' · '+source(id))),
      option('all','Toàn kho · '+all.length+' video')];
    return opts.join('');
  }
  function items(){
    const words=fold(term).split(/\s+/);
    const sourceList=scope==='pick'?selection(key):scope==='all'?allClips:
      (scope==='session'?related(key):[scope]).flatMap(id=>allClips.filter(c=>c.id===id));
    return sourceList.filter(c=>(!filter||c.tag===filter)&&words.every(w=>c.keys.includes(w)));
  }
  function render(reset=true){
    if(reset){limit=12;pick('.cn-body').scrollTop=0}
    const rows=items(),groups=new Map();
    for(const c of rows){
      if(!groups.has(c.id))groups.set(c.id,[]);
      groups.get(c.id).push(c);
    }
    const alerts=scope==='session'?related(key).map(unavailable).join(''):lessons[scope]?unavailable(scope):'';
    const faq=scope==='pick'&&tips[key]?'<p class="cn-explain">'+esc(tips[key])+
      (key.startsWith('Q')?' <strong>Các mốc dưới đây luyện cùng kĩ năng với ngữ liệu khác.</strong>':'')+'</p>':'';
    const html=[...groups].slice(0,limit).map(([id,list])=>block(id,list)).join('');
    const end=groups.size>limit?`<button class="cn-more" type="button" data-cn-more>Xem thêm ${Math.min(groups.size-limit,12)} bài</button>`:'';
    const empty=!html&&(!alerts||filter||term)?'<p>Chưa có mốc khớp. <button type="button" data-cn-reset>Xem tất cả mốc trong kho</button></p>':'';
    pick('.cn-results').innerHTML=faq+alerts+html+end+empty;
    const back=pick('[data-cn-back]');
    if(back){
      const start=picks[key]?'pick':key;
      back.hidden=scope===start&&!term&&!filter&&!plan[key];
      back.textContent=scope===start&&!term&&!filter?'Cả buổi':picks[key]?'Mốc nên xem':'Về bài này';
    }
    message(rows.length?`${rows.length} mốc · ${groups.size} bài`:'Chưa có mốc phù hợp');
    pick('[data-cn-scope]').value=scope;
    pick('[data-cn-tag]').value=filter;
    pick('[data-cn-term]').value=term;
  }
  function choose(id){
    const select=pick('[data-cn-scope]');
    if(!Array.from(select.options).some(o=>o.value===id))select.insertAdjacentHTML('beforeend',option(id,course(id)+' · '+source(id)));
    scope=id;term=filter='';render();
  }
  function refreshButtons(){
    document.querySelectorAll('.cn-hero').forEach(b=>{b.outerHTML=hero(b.dataset.clips)});
    document.querySelectorAll('.cn-index').forEach(b=>{b.outerHTML=hero('all')});
    document.querySelectorAll('.cn-trigger').forEach(b=>{
      const id=b.dataset.clips;
      if(lessons[id]||plan[id])b.outerHTML=button(id);
    });
  }
  function importBox(){
    const hint=tips[key]||window.HSCA_LESSON_GUIDES[key]?.steps[0][1]||'';
    return `<div class="cn-body cn-load">
      ${hint?`<p class="cn-explain">${esc(hint)}</p>`:''}
      ${lessons[key]?unavailable(key):''}
      <section class="cn-group">
        <div class="cn-caption">Ghi chú cá nhân</div>
        <h3>Gắn mốc vào từng buổi học</h3>
        <p>Chọn tệp JSON đã tải từ cuộc trò chuyện. Web sẽ ghép phần trọng tâm, cách làm và bẫy vào đúng video của từng buổi.</p>
        <button type="button" data-cn-browse>${cls.icon('folder')}Chọn tệp mốc</button>
        <input type="file" hidden accept=".json,application/json" data-cn-file aria-label="Tệp mốc bài giảng">
        <label><input type="checkbox" checked data-cn-remember>Ghi nhớ trên trình duyệt này</label>
        <p class="cn-problem" role="alert"></p>
      </section>
      <p class="cn-foot">Tệp được đọc ngay trên thiết bị. Nếu dùng máy chung, bỏ chọn ghi nhớ để chỉ xem trong lần mở trang này. Các liên kết của lớp vẫn dùng quyền Google hiện có.</p>
    </div>`;
  }
  function heading(title){
    return `<header><h2 id="cn-title">${esc(title)}</h2><button type="button" data-cn-close>Đóng</button></header>`;
  }
  async function readFile(input){
    const file=input.files[0];
    if(!file)return;
    const remember=pick('[data-cn-remember]').checked;
    const error=pick('.cn-problem');
    const submit=pick('[data-cn-browse]');
    error.textContent='';
    submit.disabled=true;
    try{
      if(file.size>750000)throw new Error('size');
      const raw=await file.text();
      if(!room.open||!room.contains(input))return;
      store.install(raw,remember);
    }catch{
      error.textContent='Không đọc được bộ mốc này. Hãy chọn đúng tệp JSON mốc bài giảng Văn H-SCA.';
      input.value='';submit.disabled=false;return;
    }
    index();refreshButtons();show(key);
    let status=allClips.length+' mốc · '+all.length+' video';
    if(remember&&!store.saved())status='Không lưu được trên máy. Mốc chỉ dùng trong lần mở này.';
    else status+=(store.saved()?' · Đã ghi nhớ':' · Chỉ lần này');
    pick('[data-cn-info]').textContent=status;
  }
  function show(id){
    if(![lessons,plan,lookup].some(obj=>Object.prototype.hasOwnProperty.call(obj,id)))return;
    key=id;term=filter='';scope=picks[id]?'pick':id;
    const title=plan[id]?'Buổi '+id.slice(1)+' · Mốc bài giảng':lookup[id]||(fallback(id)?'Tình trạng bài giảng':'Tóm tắt bài giảng');
    if(!all.length){
      room.innerHTML=heading(lessons[id]?course(id)+' · '+lessons[id].title:title)+importBox();
      if(!room.open)room.showModal();
      pick('[data-cn-browse]').focus({preventScroll:true});
      return;
    }
    room.innerHTML=heading(title)+`
      <div class="cn-controls">
        <select aria-label="Phạm vi video" data-cn-scope>${options()}</select>
        <select aria-label="Loại mốc" data-cn-tag>${option('','Mọi nội dung')+Object.entries(labels).map(([k,v])=>option(k,v)).join('')}</select>
        <input type="search" aria-label="Tìm trong các mốc" data-cn-term placeholder="Tìm từ khóa, mốc…" autocomplete="off">
      </div><div class="cn-body"><div class="cn-results"></div>
      <p class="cn-foot">Tóm lược từ các đoạn có phụ đề hoặc bản chép lời. Mốc chỉ hình được ghi riêng. Phụ đề tự động có thể nghe sai. Chỉ những lời cảnh báo xác định được mới gắn nhãn “Bẫy thầy cô nhắc”.</p></div>
      <footer><span role="status" data-cn-status></span><div><button type="button" data-cn-manage>Tệp mốc</button>${scope==='all'?'':`<button type="button" data-cn-back>${picks[key]?'Mốc nên xem':'Về bài này'}</button>`}</div></footer>`;
    pick('.cn-body').insertAdjacentHTML('afterbegin','<p data-cn-info role="status"></p>');
    render();
    if(!room.open)room.showModal();
    pick('[data-cn-close]').focus({preventScroll:true});
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button[data-clips]');
    if(b)show(b.dataset.clips);
  });
  room.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(!b)return;
    const d=b.dataset;
    if('cnClose' in d)room.close();
    if('cnBrowse' in d)pick('[data-cn-file]').click();
    if('cnManage' in d){
      room.innerHTML=heading('Tệp mốc trên thiết bị')+`<div class="cn-body cn-load">
        <section class="cn-group"><h3>${allClips.length} mốc · ${all.length} video</h3>
        <p>${store.saved()?'Đã ghi nhớ trong trình duyệt này. Ai dùng chung hồ sơ trình duyệt có thể xem tóm tắt.':'Chỉ mở tạm trên trang này.'} Tệp mốc nằm ngoài bản sao lưu tiến độ.</p>
        <p>Gỡ bộ mốc nếu muốn đổi tệp. Tiến độ, ghi chú tự viết, thời gian đã lưu và tệp gốc vẫn được giữ.</p>
        <button type="button" data-cn-clear>Gỡ bộ mốc</button>
        <button type="button" data-cn-return>Quay lại</button><p role="alert"></p></section></div>`;
      pick('[data-cn-return]').focus();
    }
    if('cnReturn' in d)show(key);
    if('cnClear' in d){
      try{store.clear()}catch{pick('[role=alert]').textContent='Trình duyệt chưa cho phép gỡ tệp.';return}
      temp.clear();index();refreshButtons();show(key);
    }
    if(d.cnOnly)choose(d.cnOnly);
    if('cnBack' in d)choose(plan[key]&&scope==='pick'&&!term&&!filter?'session':picks[key]?'pick':key);
    if('cnReset' in d)choose('all');
    if('cnMore' in d){limit+=12;render(false)}
    if(d.cnUnlink){temp.delete(d.cnUnlink);render(false);message('Đã quên link tạm.')}
    if(d.cnSave){
      const c=byRef.get(d.cnSave);
      if(!c)return;
      const ok=window.HSCA_LEARN.setMarkTime(c.id,c.time);
      const box=b.closest('[data-cn-lesson]');
      box.querySelectorAll('[data-cn-save]').forEach(el=>{
        el.disabled=el===b;el.textContent=el===b?'Đã lưu':'Lưu mốc';
      });
      message(ok?'Đã lưu '+c.time+' · '+course(c.id):'Máy chưa lưu được. Hãy ghi lại mốc '+c.time);
    }
  });
  room.addEventListener('input',e=>{if(e.target.matches('[data-cn-term]')){term=e.target.value;render()}});
  room.addEventListener('change',e=>{
    if(e.target.matches('[data-cn-file]')){readFile(e.target);return}
    if(e.target.matches('[data-cn-scope]')){scope=e.target.value;render()}
    if(e.target.matches('[data-cn-tag]')){filter=e.target.value;render()}
  });
  room.addEventListener('submit',e=>{
    e.preventDefault();
    const id=e.target.dataset.cnForm;
    if(!id)return;
    const input=e.target.querySelector('input'),clean=youtube(id,input.value);
    if(!clean){
      e.target.nextElementSibling.textContent='Link chưa khớp với '+course(id)+'. Mở đúng ô D'+lessons[id].row+' rồi sao chép địa chỉ trên YouTube.';
      input.select();return;
    }
    temp.set(id,clean);input.value='';
    render(false);
    const target=pick(`[data-cn-lesson="${id}"] .cn-time`);
    target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'});
    message('Mốc của bài này đã mở được trực tiếp.');
  });
  room.addEventListener('close',()=>{temp.clear();room.innerHTML='';key=term=filter=scope=''});
  window.addEventListener('hashchange',()=>{if(room.open)room.close()});
  window.addEventListener('load',()=>{
    const address=new URL(window.location.href),id=address.searchParams.get('moc');
    if(!id||!/^#(?:khoa-van|lo-trinh)/.test(address.hash))return;
    if(![...Object.keys(lessons),...Object.keys(plan),...Object.keys(lookup)].includes(id))return;
    address.searchParams.delete('moc');
    window.history.replaceState(window.history.state,'',address.href);
    show(id);
  });
  window.HSCA_TIMELINE={button,hero,warning,search,show,youtube,timeTarget,selection,smallBtn,get allClips(){return allClips}};
})();
