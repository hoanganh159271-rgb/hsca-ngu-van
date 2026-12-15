(function(){
  'use strict';
  const cls=window.HSCA_CLASSROOM, {lessons,plan,groups}=window.HSCA_CLASSES;
  const guides=window.HSCA_LESSON_GUIDES, work=window.HSCA_CLASS_WORK;
  const sessions=Object.fromEntries(window.HSCA_STUDY_PLAN.map(s=>[s.id,s]));
  const {books,bySession}=window.HSCA_WORKSHEETS;
  const {escape:esc}=window.HSCA_TUTOR;
  const key='hsca_lesson_hub_v1', modal=document.getElementById('lv-modal');
  const own=(o,k)=>Object.hasOwn(o,k);
  const obj=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
  const num=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
  const text=(s,max)=>typeof s==='string'&&s.length<=max;
  const list=(v,n,f)=>Array.isArray(v)&&v.length===n&&v.every(f);
  const validTime=s=>s===''||/^(?:(?:\d{1,2}):)?[0-5]?\d:[0-5]\d$/.test(s);
  function validate(data){
    if(!obj(data)||!obj(data.lessons)||!obj(data.sessions))return false;
    for(const [id,s] of Object.entries(data.lessons)){
      if(!own(lessons,id)||!obj(s)||!num(s.touched,Number.MAX_SAFE_INTEGER)||!text(s.time,8)||!validTime(s.time)||!text(s.note,1800)||typeof s.done!=='boolean')return false;
    }
    for(const [id,s] of Object.entries(data.sessions)){
      if(!own(guides,id)||!obj(s)||!list(s.steps,4,b=>typeof b==='boolean'))return false;
      const q=s.quiz;
      if(!obj(q)||!num(q.round,1000000)||!num(q.level,4)||!num(q.next,200000)||!num(q.submitted,200000))return false;
      if(!list(q.proof,2,a=>text(a,600))||!list(q.first,2,a=>a===-1||num(a,3))||!list(q.answers,2,a=>a===-1||num(a,3)))return false;
      if(q.answers.some((a,i)=>(a===-1)!==(q.first[i]===-1))||q.submitted&&q.answers.includes(-1))return false;
    }
    return true;
  }
  const freshQuiz=()=>({round:0,level:0,next:0,submitted:0,answers:[-1,-1],first:[-1,-1],proof:['','']});
  let cache=null,rawData,unsaved=false;
  function read(){
    if(unsaved)return cache;
    try{
      const raw=localStorage.getItem(key);
      if(raw===rawData&&cache)return cache;
      const data=raw&&JSON.parse(raw);
      if(validate(data)){rawData=raw;cache=data;return data;}
    }catch(_){}
    rawData=null;
    cache={lessons:{},sessions:{}};
    return cache;
  }
  function save(data){
    cache=data;
    try{
      const raw=JSON.stringify(data);
      localStorage.setItem(key,raw);rawData=raw;unsaved=false;
    }catch(_){unsaved=true;}
    const status=modal.querySelector('[data-lv-save]');
    if(status)status.textContent=unsaved?'Chưa lưu được trên máy. Hãy sao chép ghi chú trước khi thoát.':'Đã lưu trên máy';
    document.querySelectorAll('[data-lv-storage]').forEach(s=>{s.textContent=unsaved?'Chưa lưu được trên máy. Hãy kiểm tra dung lượng trình duyệt.':'';});
  }
  const record=id=>read().lessons[id]||{done:false,time:'',note:''};
  const session=id=>read().sessions[id]||{steps:[false,false,false,false],quiz:freshQuiz()};
  const change=(id,fn)=>{
    const store=read();
    const s=store.sessions[id]||={steps:[false,false,false,false],quiz:freshQuiz()};
    fn(s);save(store);
  };
  // Ordinal calendar days, midnight in Viet Nam. Interval starts after a graded attempt.
  const today=()=>Math.floor((Date.now()+7*3600000)/86400000);
  const dateLabel=d=>new Date(d*86400000).toISOString().slice(0,10).split('-').reverse().join('/');
  const score=q=>q.answers.filter(a=>a===0).length;
  function grade(q,day=today()){
    if(q.submitted||q.answers.some(a=>a<0))return false;
    q.submitted=day;
    if(score(q)<2){q.level=0;q.next=day+1;}
    else if(!q.next||q.next<=day){
      q.level=Math.min(4,q.level+1);
      q.next=q.level===4?0:day+[1,3,7][q.level-1];
    }
    return true;
  }
  const due=(q,d=today())=>q.next>0&&q.next<=d;
  const upcoming=q=>!q.next?(q.level===4?'Đã hoàn thành 3 lượt ôn.':''):due(q)?'Đến hạn ôn':'Ôn lại ngày '+dateLabel(q.next);
  const ready=(d=today())=>Object.entries(read().sessions).filter(([,s])=>due(s.quiz,d)).sort((a,b)=>a[1].quiz.next-b[1].quiz.next).map(([id])=>id);

  function lastMark(){
    const saved=Object.entries(read().lessons).filter(([,m])=>!m.done&&m.time).sort(([,a],[,b])=>b.touched-a.touched);
    if(!saved.length)return '';
    const [id,m]=saved[0];
    const a=cls.lecture(id);
    const jump=a.kind==='video'&&window.HSCA_TIMELINE?window.HSCA_TIMELINE.timeTarget(id,m.time).url:null;
    const resume=jump?`<a class="lv-link lv-soft" href="${esc(jump)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">Xem từ ${esc(m.time)}</a>`:watch(id,'lv-soft','Mở lại bài giảng');
    return `<div class="lv-due lv-resume">${cls.icon('clock')}<b>Tua đến ${esc(m.time)}</b>
      <span>${esc(sourceName(id)+' · '+lessons[id].title)}</span>
      <div class="lv-inline">${resume}${window.HSCA_TIMELINE?.button(id)||''}${btn('Ghi chú','bookmark',id,'pen','lv-mark')}</div></div>`;
  }
  function changedItems(){
    const items=work.changes();
    for(const [id,s] of Object.entries(read().sessions)){
      const q=s.quiz;
      if(!q.submitted)continue;
      for(let i=0;i<q.answers.length;i++){
        const a=q.answers[i],f=q.first[i];
        if(a===f)continue;
        const choices=order(id,i,q);
        items.push({id,title:'Tự kiểm tra buổi '+id.slice(1),no:i+1,first:letter(choices.indexOf(f)),
          final:letter(choices.indexOf(a)),state:f===0?'lost':a===0?'gained':'both'});
      }
    }
    return items;
  }
  function report(){
    const changes=changedItems();
    const groups=[['lost','Đúng → sai'],['gained','Sai → đúng'],['both','Sai → sai']];
    const dueList=ready();
    if(!changes.length&&!dueList.length)return '';
    const buttons=groups.map(([kind,label])=>{
      const items=changes.filter(c=>c.state===kind);
      if(!items.length)return '';
      return `<details><summary>${label} · ${items.length} câu</summary>
        ${items.map(item=>btn(`${item.title} · Câu ${item.no} · ${item.first} → ${item.final}`,'past',String(changes.indexOf(item)),'next','lv-mark')).join('')}</details>`;
    }).join('');
    return `<section class="lv-report">${dueList.length?queueBody(false):''}${buttons?`<h2>Đổi đáp án khi học</h2>
      <p>Chỉ tính lần nộp mới nhất của mỗi phiếu có đáp án và bài tự kiểm tra. Mở từng câu để xem căn cứ.</p>${buttons}`:''}</section>`;
  }
  function queueBody(includeMark=true){
    const resume=includeMark?lastMark():'';
    const dueIds=ready();
    if(!dueIds.length)return resume;
    return resume+`<div class="lv-due">${cls.icon('calendar')}<b>Đến hạn ôn · ${dueIds.length} buổi</b>
      <span>${esc(sessions[dueIds[0]].title)}</span>${btn('Ôn buổi '+dueIds[0].slice(1),'review',dueIds[0],'next')}</div>`;
  }
  const queue=()=>`<div data-lv-queue aria-live="polite">${queueBody()}</div>`;
  const btn=(label,cmd,id,icon='',extra='')=>`<button type="button" class="lv-btn ${extra}" data-lv="${cmd}" data-lv-id="${id}">${icon?cls.icon(icon):''}<span>${esc(label)}</span></button>`;
  const sourceName=id=>groups[lessons[id].source].split(' · ')[0]+' · '+lessons[id].num;
  const watch=(id,style='lv-watch',label)=>cls.watchLink(id,label||((id==='r33')?'Bản chữa viết tay':'Xem bài giảng'),'lv-link '+style);
  function bookLabel(id){
    const r=record(id);
    if(r.done)return 'Đã xem'+(r.time?' · '+r.time:'');
    return r.time?'Mốc '+r.time:r.note?'Ghi chú':id==='r33'?'Ghi chú':'Lưu mốc';
  }
  function bookmark(id){
    return btn(bookLabel(id),'bookmark',id,'pen','lv-mark');
  }
  function workLink(owner){
    const id=guides[owner]?.watch||owner;
    if(!own(lessons,id))return '';
    const a=cls.lecture(id);
    const link=id==='r33'?watch('e43','lv-soft','Ôn cách làm H-SCA'):watch(id,'lv-soft',a.kind==='cell'?'Bài giảng · D'+lessons[id].row:'Bài giảng · Drive');
    const info=id==='r33'?'Đề này có bản chữa viết tay. Video hướng dẫn dùng đề minh họa khác.':
      window.HSCA_CLIPS?.removed[id]?'Video gốc đã bị xóa. Bài ôn thay thế dùng ngữ liệu khác.':(guides[owner]?sourceName(id)+' · Hướng dẫn liên quan. ':'')+(a.kind==='cell'?'Bấm đường dẫn trong ô đã chọn.':'');
    return `<div class="lv-work">${link}${window.HSCA_TIMELINE?.button(guides[owner]?owner:id)||''}${bookmark(id==='r33'?'e43':id)}${info?`<small>${esc(info)}</small>`:''}</div>`;
  }
  const quizLabel=q=>!q.submitted?(q.answers.some(n=>n!==-1)?'Tiếp tục kiểm tra':'Tự kiểm tra'):due(q)?'Ôn đến hạn':'Đã làm · '+score(q)+'/2';
  const stepCount=s=>s.steps.filter(Boolean).length;
  function fixup(id){
    const {core,extra}=plan[id];
    const focus=work.revisit([id,...core,...extra]);
    if(!focus)return '';
    const why=focus.rank===3?'Đã đổi từ đúng sang sai':focus.rank===2?'Cần sửa':'Đã ghim';
    return `<button type="button" class="lv-fix" data-lv="fix" data-lv-id="${id}">${cls.icon('next')}<span><b>${why}</b> · ${esc(focus.title)} · Câu ${esc(focus.no)}</span></button>`;
  }
  const ai=window.HSCA_GEMINI;
  function quizRows(id){
    const quiz=session(id).quiz;
    if(!quiz.submitted)return [];
    return guides[id].questions.map((item,i)=>{
      const opts=order(id,i,quiz),label=value=>letter(opts.indexOf(value));
      return {number:String(i+1),kind:'mc',prompt:item.ask,answer:label(quiz.answers[i]),first:label(quiz.first[i]),
        options:opts.map((v,j)=>letter(j)+'. '+item.choices[v]).join('\n'),reason:quiz.proof[i],key:label(0),
        keySource:'Đáp án tự kiểm tra',guide:item.why};
    });
  }
  function reviewSession(id){
    const p=plan[id],g=guides[id];
    const sets=work.submittedSets([g.work,id,...p.core,...p.extra]);
    if(g.work==='exam'){
      const test=window.HSCA_APP.getTests()[id==='B29'?1:id==='B30'?2:0];
      const done=window.HSCA_APP.getHistory().find(a=>a.testId===test.id&&a.mode==='full90'&&a.diagramVersion===test.diagramVersion);
      if(done)sets.unshift({title:test.code+' · Bài thi 90 phút',rows:ai.examRows(test,done)});
    }
    const quiz=quizRows(id);
    if(quiz.length)sets.push({title:'Tự kiểm tra cuối buổi',rows:quiz});
    return {title:'Buổi '+id.slice(1)+' · Chữa bài',sets,empty:'Nộp phiếu hoặc chấm hai câu tự kiểm tra để xem bài tại đây. Nếu làm trên giấy, chọn Chấm bài khác.'};
  }
  function hub(id){
    const g=guides[id],s=session(id),a=cls.lecture(g.watch);
    const time=g.steps.reduce((sum,[n])=>sum+n,0);
    const special=['exam','radar'].includes(g.work);
    const other=special||id==='B25'||id==='B26'||id==='B20'||id==='B23';
    const lecture=watch(g.watch,g.work==='exam'?'lv-soft':'lv-watch',g.work==='exam'?(id==='B29'||id==='B30'?'Ôn kĩ năng':'Bài giảng sau thi'):'Xem bài giảng');
    const workNow=btn(g.task,'work',id,g.work==='exam'?'exam':'pen',g.work==='exam'?'lv-main':'lv-task');
    const note=(other?'Tham khảo · ':'')+sourceName(g.watch)+' · '+(a.kind==='cell'?'Bấm liên kết trong ô D'+lessons[g.watch].row+' khi Sheet mở.':'Mở video trực tiếp trên Drive.');
    return `<section class="lv-hub" aria-label="Học nhanh buổi ${id.slice(1)}">
      <div class="lv-actions">${g.work==='exam'?workNow+lecture:lecture+workNow}${btn(quizLabel(s.quiz),'quiz',id,'check','lv-quiz-trigger')}${ai?ai.button('Gemini chữa bài',()=>reviewSession(id)):''}</div>
      <p class="lv-note">${esc(note)}</p>
      ${window.HSCA_TIMELINE?.hero(id)||''}
      <details class="lv-steps"><summary>${cls.icon('clock')}Chia ${time} phút học <span data-lv-progress="${id}">${stepCount(s)}/4</span>${cls.icon('down')}</summary>
       <div><p>Thời lượng gợi ý cho từng việc. Có thể dừng video và chọn đoạn cần ôn.</p>
       ${g.steps.map(([n,label],i)=>`<label><input type="checkbox" data-lv-step="${i}" data-session="${id}" ${s.steps[i]?'checked':''}><b>${n} phút</b><span>${esc(label)}</span></label>`).join('')}</div>
      </details>
      <div class="lv-reminder" data-lv-remind="${id}">${esc(upcoming(s.quiz))}</div>
      <div data-lv-fix="${id}">${fixup(id)}</div><small role="status" data-lv-storage></small>
    </section>`;
  }
  function refresh(){
    document.querySelectorAll('[data-lv-report]').forEach(b=>{b.innerHTML=report();});
    document.querySelectorAll('[data-lv="bookmark"]').forEach(b=>{b.querySelector('span').textContent=bookLabel(b.dataset.lvId);});
    document.querySelectorAll('[data-lv="quiz"]').forEach(b=>{b.querySelector('span').textContent=quizLabel(session(b.dataset.lvId).quiz);});
    document.querySelectorAll('[data-lv-progress]').forEach(b=>{b.textContent=stepCount(session(b.dataset.lvProgress))+'/4';});
    document.querySelectorAll('[data-lv-remind]').forEach(b=>{b.textContent=upcoming(session(b.dataset.lvRemind).quiz);});
    document.querySelectorAll('[data-lv-fix]').forEach(b=>{b.innerHTML=fixup(b.dataset.lvFix);});
    document.querySelectorAll('[data-lv-queue]').forEach(b=>{b.innerHTML=queueBody();});
  }

  // Each group corresponds to one checklist. Keep the linked Drive folder editable.
  const materials=[
    ['e27-2','e28-2','e29-2','p8-0','p9-1','p12-1'],
    ['p24-0','p24-1','p24-2'],['p26-0','p26-1'],
    ['p13-0','p14-1','p15-1','p17-1'],['p18-0','p18-1','p20-1'],
    ['p21-0','p23-1','p23-2'],['p30-0','p33-0','p35-0','p37-0'],
    ['e43-0','p7-0','p27-0']
  ];
  const references={};
  materials.forEach((row,i)=>row.forEach((src,k)=>{references['cd'+(i+1)+'-chk-'+(k+1)]=src;}));
  const local=[
    ['e27','e28','e29'],['e37','p24','e38'],['e34','p26','e35'],['p13','p14','p16'],
    ['e40','p18','e41'],['p21','p22','p23'],['p30','p37','p41'],['p27','p28','e43']
  ];
  const theory=[
    ['p9','p8','e27','p30'],['e37','p24','e38','p24'],['e34','p26','e35'],
    ['p13','p14','p16'],['e40','p18'],['p21','p22'],['p30','p37'],['p27','e43']
  ];
  function material(chk,checked,custom){
    const src=references[chk.id], id=src.split('-')[0];
    const doc=cls.drive('file/'+books[src]);
    const folder=custom&&/^https?:\/\//i.test(custom)?
      `<a href="${esc(custom)}" rel="noopener noreferrer" target="_blank">${custom===chk.defaultUrl?'Mở thư mục cũ':'Mở liên kết riêng'}</a>`:'';
    const fileLabel=Object.keys(window.HSCA_CLASS_LINKS.files[id])[Number(src.split('-')[1])];
    const title=id[0]==='e'?lessons[id].title+' · '+fileLabel:fileLabel;
    return `<section class="lv-material"><label><input type="checkbox" class="checklist-check" data-action="toggle-checklist" data-chk-id="${esc(chk.id)}" ${checked?'checked':''}>
        <span><small>${esc(sourceName(id))}</small>${esc(title)}</span></label>
      <div class="lv-inline">${watch(id,'lv-soft','Bài giảng · '+cls.lecture(id).via)}${window.HSCA_TIMELINE?.button(id)||''}
      <a class="cl-out lv-link" data-resource="pdf" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer" href="${esc(doc)}">${cls.icon('pdf')}Mở PDF</a>
      ${btn('Làm bài','resource',chk.id,'pen','lv-task')}</div>
      <details><summary>Liên kết riêng</summary><input type="url" class="checklist-url-input" aria-label="Liên kết riêng của ${esc(chk.label)}" data-action="edit-chk-url" data-chk-id="${esc(chk.id)}" value="${esc(custom)}" placeholder="Thêm liên kết của bạn">${folder}</details></section>`;
  }
  function checkLink(index,tab){
    const ref=local[index][['theory','traps','practice'].indexOf(tab)];
    return watch(ref,'lv-soft','Bài giảng · '+cls.lecture(ref).via);
  }
  function theoryLink(i,j){
    const id=theory[i]?.[j];
    return id?`<div class="lv-theory">${watch(id,'lv-soft','Bài giảng liên quan')}${window.HSCA_TIMELINE?.button(id)||''}<small>${esc(sourceName(id))} · ${esc(lessons[id].title)} · ${esc(cls.lecture(id).via)}</small></div>`:'';
  }
  function moduleBar(i,from){
    const id=guides[from]?.watch||local[i][0];
    const a=cls.lecture(id);
    return `<div class="lv-module">${watch(id)}${window.HSCA_TIMELINE?.button(id)||''}<div><b>${esc(sourceName(id))} · ${esc(lessons[id].title)}</b><small>${esc(a.guide)}</small></div>
      <a href="#khoa-van-${i+1}">Tất cả bài giảng ${cls.icon('next')}</a></div>`;
  }
  function writing(id='B16'){
    const box=document.getElementById('lv-writing');
    if(!box||!own(bySession,id))return;
    box.innerHTML=`<div class="lv-writing">
      <label>Bài giảng và phiếu viết
        <select data-lv-writing>${Object.keys(bySession).map(k=>`<option value="${k}" ${k===id?'selected':''}>${k} · ${esc(window.HSCA_WORKSHEETS.activities[bySession[k][0]].title)}</option>`).join('')}</select>
      </label><div class="lv-inline">${watch(guides[id].watch,'lv-soft','Xem bài giảng')}${window.HSCA_TIMELINE?.button(id)||''}${btn('Mở phiếu viết','work',id,'pen','lv-task')}<a href="#lo-trinh-${id}">Về buổi ${id.slice(1)}</a></div>
      <small>${esc(sourceName(guides[id].watch))} · ${esc(lessons[guides[id].watch].title)}. ${esc(cls.lecture(guides[id].watch).guide)}</small></div>`;
  }
  // Manual bookmarks only. The site never needs the Google video address or playback history.
  let active=null;
  const pick=s=>modal.querySelector(s);
  function frame(title,top,body){
    modal.innerHTML=`<header><div><small>${esc(top)}</small><h2 id="lv-title">${esc(title)}</h2></div>${btn('Đóng','close','')}</header>
      <div class="lv-content">${body}<small class="lv-save" role="status" data-lv-save>${unsaved?'Chưa lưu được trên máy.':'Tự lưu trên máy này'}</small></div>`;
    if(!modal.open)modal.showModal();
    modal.scrollTop=0;
    pick('header button').focus({preventScroll:true});
  }
  function showBookmark(id){
    active={type:'bookmark',id};
    const a=cls.lecture(id),s=record(id),written=id==='r33';
    frame(lessons[id].title,sourceName(id),`
      ${watch(id,'lv-watch',written?'Bản chữa viết tay':'Xem bài giảng')}
      ${window.HSCA_TIMELINE?.button(id)||''}<p class="lv-note">${esc(a.guide)}</p>
      ${written?'':`<label class="lv-field">Mốc dừng video<input data-lv-time type="text" maxlength="8" autocomplete="off" placeholder="12:45 hoặc 1:02:30" value="${esc(s.time)}"></label>
      <small>Mở lại video rồi tua đến mốc này. Web không theo dõi video đang phát.</small>
      <div class="lv-time-error" role="alert"></div>`}
      <label class="lv-field">Điều cần nhớ<textarea data-lv-note maxlength="1800" rows="4" placeholder="Ghi một điều vừa hiểu, căn cứ và câu cần hỏi lại…">${esc(s.note)}</textarea></label>
      <label class="lv-watched"><input data-lv-done type="checkbox" ${s.done?'checked':''}>${written?'Đã đọc bản chữa':'Đã xem bài giảng'}</label>`);
  }
  function updateMark(){
    const id=active.id, data=read();
    const mark=data.lessons[id]||={time:'',done:false,note:''};
    const time=pick('[data-lv-time]')?.value.trim()||'';
    if(validTime(time))mark.time=time;
    if(pick('.lv-time-error'))pick('.lv-time-error').textContent=validTime(time)?'':'Mốc chưa lưu. Nhập phút:giây hoặc giờ:phút:giây.';
    mark.touched=Date.now();
    mark.done=pick('[data-lv-done]').checked;
    mark.note=pick('[data-lv-note]').value;
    save(data);
    if(!validTime(time))pick('[data-lv-save]').textContent='Chỉ lưu phần ghi chú và trạng thái.';
  }

  function setMarkTime(id,time){
    if(!own(lessons,id)||!time||!validTime(time))return false;
    const data=read();
    data.lessons[id]={...record(id),time,touched:Date.now()};
    save(data);refresh();
    if(active?.type==='bookmark'&&active.id===id&&pick('[data-lv-time]'))pick('[data-lv-time]').value=time;
    return !unsaved;
  }
  const markTime=id=>record(id).time;
  const letter=i=>'ABCD'[i];
  function order(id,n,q){
    // Rotate positions on a retry, keeping a partial attempt stable on refresh.
    const index=Number(id.slice(1));
    const start=(index*3+Math.floor(index/5)+q.round+n*(index%3+1)+1)%4;
    const dir=(index+n)%2===0?1:-1;
    return [0,1,2,3].map(k=>(start+dir*k+4)%4);
  }
  function result(id,n,q){
    const first=q.first[n],final=q.answers[n], changed=first!==final;
    const options=order(id,n,q), item=guides[id].questions[n];
    const label=chosen=>letter(options.indexOf(chosen));
    const review=changed?`<p>Lần đầu ${label(first)} → khi nộp ${label(final)}. ${
      first===0?'Bạn đã đổi từ đúng sang sai. Kiểm tra giả định bạn thêm vào khi đọc lần hai.':
      final===0?'Bạn đã sửa đúng. Ghi nhớ dấu hiệu giúp bạn loại cách hiểu đầu.':'Cả hai lựa chọn đều chưa đúng. Đọc lại từ khóa giới hạn phạm vi câu hỏi.'}</p>`:'';
    return `<div class="lv-result"><b class="${final===0?'lv-good':'lv-bad'}">${final===0?'Đúng':'Chưa đúng'}</b>
      <details><summary>Xem giải thích</summary><p><strong>${label(0)}.</strong> ${esc(item.choices[0])}</p><p>${esc(item.why)}</p>${review}</details></div>`;
  }
  function showQuiz(id){
    active={type:'quiz',id};
    const g=guides[id],q=session(id).quiz,done=!!q.submitted;
    const n=score(q);
    const intro=done?`<div class="lv-score"><b>Đúng ${n}/2 câu</b><span>${esc(upcoming(q))}</span></div>`:
      '<p class="lv-intro">Thử trả lời khi đã đóng tài liệu. Nếu đổi ý, ghi chi tiết giúp bạn loại lựa chọn trước.</p>';
    const items=g.questions.map((item,i)=>{
      const options=order(id,i,q);
      const a=q.answers[i],f=q.first[i];
      return `<fieldset class="lv-q"><legend>${i+1}. ${esc(item.ask)}</legend>
        ${options.map((k,j)=>`<label class="lv-choice"><input type="radio" name="lv-q${i}" data-lv-pick="${i}" value="${k}" ${a===k?'checked':''} ${done?'disabled':''}>
         <span><b>${letter(j)}.</b> ${esc(item.choices[k])}</span></label>`).join('')}
        <details class="lv-proof" data-lv-proof-wrap="${i}" ${!done&&(q.proof[i]||a!==f)?'open':''}>
          <summary>${done?'Căn cứ đã ghi':'Ghi căn cứ hoặc lí do đổi ý'}</summary>
          <textarea rows="2" data-lv-proof="${i}" maxlength="600" aria-label="Căn cứ câu ${i+1}" placeholder="${done?'Bạn chưa ghi căn cứ.':'Từ ngữ nào quyết định lựa chọn này?'}" ${done?'readonly':''}>${esc(q.proof[i])}</textarea></details>
        ${done?result(id,i,q):''}</fieldset>`;
    }).join('');
    const actions=done?btn(due(q)?'Bắt đầu lượt ôn':'Làm lại','retry',id,'next','lv-main')+watch(g.watch,'lv-soft','Xem bài giảng'):
      btn('Chấm 2 câu','submit',id,'check','lv-main');
    const next=ready().find(k=>k!==id);
    frame(sessions[id].title,'Buổi '+id.slice(1)+' · Tự kiểm tra · Bài luyện thêm',intro+items+
      `<div class="lv-inline">${actions}${done&&ai?ai.button('Gemini chữa 2 câu',()=>({title:'Buổi '+id.slice(1)+' · Tự kiểm tra',rows:quizRows(id)})):''}${done&&next?btn('Ôn tiếp buổi '+next.slice(1),'review',next):''}</div>
       <p role="alert" class="lv-time-error"></p><p class="lv-note">${done&&n<2?'Ôn lại ngày mai vì còn câu sai. ':''}Khi đúng cả hai câu, khoảng cách giữa các lượt ôn lần lượt là 1, 3 và 7 ngày. Luyện sớm vẫn giữ lịch nếu làm đúng.</p>`);
  }
  function again(id){
    change(id,s=>{
      const q=s.quiz;
      if(q.submitted)s.quiz={...freshQuiz(),round:q.round+1,level:q.level,next:q.next};
    });
    showQuiz(id);
  }
  function launchLesson(id){
    const g=guides[id];
    if(['exam','radar'].includes(g.work))return window.HSCA_PLAN.openSession(id);
    const specific={B04:'th09',B11:'th05',B12:'th08'};
    work.start(g.work,specific[id]);
  }
  modal.addEventListener('input',e=>{
    if(active?.type==='bookmark'){updateMark();return;}
    if(active?.type!=='quiz')return;
    const t=e.target, {id}=active;
    if(t.hasAttribute('data-lv-proof'))change(id,s=>{if(!s.quiz.submitted)s.quiz.proof[+t.dataset.lvProof]=t.value;});
    if(t.hasAttribute('data-lv-pick'))change(id,s=>{
      const q=s.quiz,i=+t.dataset.lvPick;
      if(q.submitted)return;
      if(q.first[i]===-1)q.first[i]=+t.value;
      q.answers[i]=+t.value;
      if(q.answers[i]!==q.first[i])pick(`[data-lv-proof-wrap="${i}"]`).open=true;
      pick('[role=alert]').textContent='';
    });
  });
  modal.addEventListener('close',()=>{active=null;modal.innerHTML='';refresh();});
  window.addEventListener('hashchange',()=>{if(modal.open)modal.close();});
  document.addEventListener('click',e=>{
    const el=e.target.closest('button[data-lv]');
    if(!el)return;
    const {lv:cmd,lvId:id}=el.dataset;
    if(cmd==='close'){modal.close();return;}
    if(cmd==='bookmark'&&own(lessons,id)){showBookmark(id);return;}
    if(cmd==='past'){
      const item=changedItems()[Number(id)];
      if(!item)return;
      if(item.owner)work.start(item.owner,item.id,-1,item.i);
      else showQuiz(item.id);
      return;
    }
    if(cmd==='resource'&&own(references,id)){
      const source=references[id],owner=source.split('-')[0];
      const special={'p9-1':'th01','p12-1':'th03','p24-0':'argument','p24-1':'th09','p24-2':'th09','p26-0':'information','p26-1':'th10','p14-1':'th04','p15-1':'th05','p17-1':'th06','p18-0':'memoir','p18-1':'th07','p20-1':'th07','p23-1':'th08','p23-2':'th08'};
      work.start(owner,special[source]);return;
    }
    if(!own(guides,id))return;
    if(cmd==='quiz'){
      const q=session(id).quiz;
      if(due(q)&&q.submitted)again(id);else showQuiz(id);
    }
    if(cmd==='review')again(id);
    if(cmd==='submit'&&active?.id===id){
      const q=session(id).quiz;
      const missing=q.answers.indexOf(-1);
      if(missing>=0){
        pick('[role=alert]').textContent='Bạn chưa trả lời câu '+(missing+1)+'.';
        pick(`[data-lv-pick="${missing}"]`).focus();
        return;
      }
      change(id,s=>grade(s.quiz));showQuiz(id);refresh();
    }
    if(cmd==='retry'&&active?.id===id)again(id);
    if(cmd==='work')launchLesson(id);
    if(cmd==='fix'){
      const {core,extra}=plan[id];
      const item=work.revisit([id,...core,...extra]);
      if(item)work.start(item.owner,item.id,-1,item.i);
    }
  });
  document.addEventListener('change',e=>{
    const el=e.target;
    if(el.matches('[data-lv-writing]')){writing(el.value);document.querySelector('[data-lv-writing]').focus({preventScroll:true});}
    if(el.matches('[data-lv-step]')){
      const id=el.dataset.session;
      change(id,s=>{s.steps[+el.dataset.lvStep]=el.checked;});
      el.closest('.lv-steps').querySelector('[data-lv-progress]').textContent=stepCount(session(id))+'/4';
    }
  });
  window.addEventListener('storage',e=>{if(e.key===key&&!modal.open)refresh();});
  let lastDay=today();
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden&&today()!==lastDay){lastDay=today();refresh();}
  });
  window.HSCA_LEARN={quizRows,reviewSession,markTime,setMarkTime,hub,report,workLink,material,bookmark,checkLink,moduleBar,theoryLink,writing,queue,validate,refresh,ready,grade,freshQuiz,order,references};
})();
