(function () {
  'use strict';
  const {groups,topics,lessons,plan}=window.HSCA_CLASSES;
  const {escape:esc}=window.HSCA_TUTOR;
  const root=document.getElementById('study-plan-root');
  const icon=name=>'<svg class="ui-icon" aria-hidden="true"><use href="#ui-'+name+'"></use></svg>';
  const {sources,links,files,revision}=window.HSCA_CLASS_LINKS;
  const positionKey='van-google-position-v1';
  const accountNames={'':'Google tự chọn','0':'Tài khoản thứ nhất','1':'Tài khoản thứ hai',
    '2':'Tài khoản thứ ba','3':'Tài khoản thứ tư','4':'Tài khoản thứ năm','5':'Tài khoản thứ sáu'};
  let account='', mode='plan';
  const rows=Object.values(lessons);
  const lessonTitle=a=>groups[a.source]+' · '+a.num+' · '+a.title;
  const fold=s=>window.HSCA_STUDY.foldVietnamese(s).trim();
  const count=rows.length;
  const pattern=/^#(?:lo-trinh(?:-B(?:[0-2]\d|3[01])|\/mo\/[A-Za-z0-9_-]{43})?|khoa-van(?:-[0-9]|-10)?)$/;
  const isLink=hash=>pattern.test(hash||'');
  const matches=(a,v)=>v==='' || [].concat(a.topic).includes(Number(v));
  const filters={source:'',topic:'',term:''};
  const shared={p32:'p31',b26:'b25',b27:'b25'};
  const pdfFor=id=>files[shared[id] || (['p38','p39','p40'].includes(id)?'p37':id)]||{};

  // The ordinal is a browser preference. Only Google decides who has access.
  function google(url) {
    const target=new URL(url);
    if (target.protocol!=='https:' || !['docs.google.com','drive.google.com'].includes(target.host))
      throw new Error('Liên kết học liệu không hợp lệ');
    if (account!=='') target.searchParams.set('authuser',account);
    return target.href;
  }
  function drive(value) {
    const [kind,id]=value.split('/');
    if (!/^(file|folder)$/.test(kind) || !/^[\w-]{20,88}$/.test(id)) throw new Error('Mã Drive không hợp lệ');
    return google('https://drive.google.com/'+(kind==='file'?'file/d/'+id+'/view':'drive/folders/'+id));
  }
  function sheet(a,cellOnly=false) {
    const [id,gid]=sources[a.source];
    const range=cellOnly?'D'+a.row:'B'+a.row+':D'+a.row;
    return google('https://docs.google.com/spreadsheets/d/'+id+'/edit#gid='+gid+'&range='+range);
  }
  function external(url,label,style,details='',symbol='folder',kind='') {
    const name=esc(label+(details?' · '+details:''));
    return `<a class="cl-out ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"
      data-resource="${kind}" title="${name}" aria-label="${name}">${icon(symbol)}<span>${esc(label)}</span></a>`;
  }
  function lecture(id){
    const a=lessons[id], value=links[id][0];
    const kind=id==='r33'?'solution':value==='sheet'?'cell':'video';
    const url=kind==='solution'?drive('file/'+pdfFor(id)['Bản chữa viết tay']):kind==='cell'?sheet(a,true):drive(value);
    const via=kind==='solution'?'Bản chữa viết tay':kind==='cell'?'Ô D'+a.row:'Drive';
    const guide=window.HSCA_CLIPS?.removed[id]?'Chủ kênh đã xóa video. Ô gốc được giữ để kiểm tra cập nhật.':kind==='cell'?'Mở Google Sheets, bấm đường dẫn trong ô D'+a.row+'.':kind==='video'?'Video mở trực tiếp trong Drive.':'Lớp cung cấp bản chữa viết tay cho đề này.';
    return {id,url,kind,via,guide,title:lessonTitle(a)};
  }
  function watchLink(id,label,style='cl-watch'){
    const {url,kind,via,guide,title}=lecture(id);
    const name=window.HSCA_CLIPS?.removed[id]?'Video đã gỡ · '+via:label || (kind==='solution'?via:'Xem bài giảng · '+via);
    return external(url,name,style,title+' · '+guide,kind==='solution'?'pdf':'play',kind);
  }
  function resourceLinks(a) {
    const {id}=a;
    const original=links[id][1],written=id==='r33';
    const extra=pdfFor(id);
    const title=lessonTitle(a);
    let actions=watchLink(id);
    const fallback=shared[id];
    const material=fallback?links[fallback][1]:original;
    if (a.source==='r') {
      const sub=a.row<=30?'on':a.row<=34?'de':'tn';
      actions+=external(drive('folder/'+revision[sub]),'Tài liệu','cl-doc',title,'folder','folder');
    } else if (material) {
      const pdf=material.startsWith('file/');
      const label=fallback?'Tài liệu buổi '+lessons[fallback].num:pdf?'Tài liệu PDF':'Tài liệu';
      actions+=external(drive(material),label,'cl-doc',title,pdf?'pdf':'folder',pdf?'document':'folder');
    }
    actions+=external(sheet(a),'Dòng gốc','cl-original',title,'external','source');
    const docs=Object.entries(extra).filter(([label])=>!written||label!=='Bản chữa viết tay')
      .map(([label,file])=>external(drive('file/'+file),label,'cl-file',title,'pdf','pdf')).join('');
    return {actions,docs};
  }
  function row(a) {
    const {actions,docs}=resourceLinks(a);
    const exercise=window.HSCA_CLASS_WORK.button(a.id);
    const mark=window.HSCA_LEARN?.bookmark(a.id)||'';
    const clips=window.HSCA_TIMELINE?.button(a.id)||'';
    const status=window.HSCA_CLIPS?.pending[a.id]?'Chưa xác minh mốc. Có bài ôn cùng kĩ năng.':window.HSCA_CLIPS?.removed[a.id]?'Chủ kênh đã xóa video. Giữ ô gốc để kiểm tra cập nhật.':'';
    const [brand,course]=groups[a.source].split(' · ');
    return `<li class="cl-row" data-lesson="${a.id}"><div><span class="cl-brand"><b class="cl-school cl-${a.source}">${brand}</b> ${course} · ${esc(a.num)}</span>
      <strong>${esc(a.title)}</strong>${a.note?'<small>'+esc(a.note)+'</small>':''}${status?'<small class="cn-warn">'+status+'</small>':''}</div>
      <div class="cl-actions">${actions}</div>${exercise||docs||clips?`<div class="cl-pdfs" role="group" aria-label="Bài tập và PDF · ${esc(lessonTitle(a))}">${clips}${exercise}${docs}${mark}</div>`:''}
      </li>`;
  }
  function ref(id) {
    const library=window.HSCA_DRIVE_SAMPLES;
    if (/^[ws]\d+$/.test(id)) {
      const key=id[0]==='w'?'drive-writing-modules':'drive-top-essays';
      const item=library.find(g=>g.id===key).items[Number(id.slice(1))];
      return [item.title,item.url];
    }
    const item=window.HSCA_CENTER_OUTLINES.find(x=>x.id===id);
    return [item.title,item.driveUrl];
  }
  function lessonText(a) {
    return [lessonTitle(a),window.HSCA_TIMELINE?.search(a.id)||'',window.HSCA_CLASS_WORK.search(a.id),'buổi',a.note,...[].concat(a.topic).map(i=>topics[i]),
      ...(links[a.id][0]==='sheet'?['D'+a.row,'YouTube']:a.id==='r33'?['bản chữa']:['video Drive']),
      ...Object.keys(pdfFor(a.id))].join(' ');
  }
  function searchText(id) {
    const {core,extra,refs}=plan[id];
    return [id,...core.concat(extra).map(i=>lessonText(lessons[i])),...refs.map(i=>ref(i)[0])].join(' ');
  }
  const list=ids=>`<ul class="cl-list">${ids.map(k=>row(lessons[k])).join('')}</ul>`;
  const guide='<p class="cl-how">Với Google Sheets, bấm đường dẫn trong ô đã chọn. Video Drive mở trực tiếp.</p>';
  function forSession(id,inModule=false) {
    const {core,extra,refs,hint}=plan[id];
    const main=core.length?core:extra;
    const more=core.length?extra:[];
    const related=refs.map(ref);
    const refLinks=related.length?`<div class="cl-references"><small>Tham khảo thêm · Cô Sương Mai · Thư viện viết có sẵn</small>
      ${related.map(([title,url])=>external(google(url),title,'cl-ref','','folder','reference')).join('')}</div>`:'';
    const hasCells=main.concat(more).some(id=>links[id][0]==='sheet');
    const switcher=inModule?`<a class="cl-switch" href="#lo-trinh-${id}">Về buổi ${id.slice(1)} ${icon('next')}</a>`:
      '<button type="button" data-cl="account" aria-label="Tài khoản Google">'+icon('user')+'<span>Tài khoản<span class="cl-service"> Google</span></span></button>';
    return `<section class="cl-session" aria-label="Học liệu ${id}">
      <div class="cl-session-top"><b>${core.length?'Bài giảng và tài liệu':'Học liệu hỗ trợ viết'}</b>${switcher}</div>
      ${window.HSCA_CLASS_WORK.session(id)}
      ${hasCells&&inModule?guide:''}
      ${hint?'<p class="cl-tip">'+esc(hint)+'</p>':''}
      ${main.length?list(main):''}${refLinks}
      ${more.length?`<details><summary>${id>='B28'&&id<='B30'?'Luyện thêm · 10 buổi PEDA':'Ôn thêm · '+more.length+' bài'}</summary>${list(more)}</details>`:''}
      </section>`;
  }
  function options(data,chosen) {
    return Object.entries(data).map(([v,label])=>`<option value="${esc(v)}" ${chosen===String(v)?'selected':''}>${esc(label)}</option>`).join('');
  }
  function controls() {
    const isPlan=mode==='plan';
    const nav=`<nav class="cl-nav" aria-label="Lịch và kho bài giảng"><a href="#lo-trinh" ${isPlan?'aria-current="page"':''}>${icon('calendar')}Lộ trình 10 tuần</a><a href="#khoa-van" ${isPlan?'':'aria-current="page"'}>${icon('book')}Kho ${count} bài</a></nav>`;
    const accountLabel=account===''?'Tài khoản Google':'Google · Tài khoản '+(Number(account)+1);
    return `<header class="cl-header">
      <div><h1>${isPlan?'Lộ trình Văn H-SCA':'Kho bài giảng Văn H-SCA'}</h1>
      <p>${isPlan?'04/12/2026 – 21/02/2027<span> · Giờ Việt Nam</span>':'47 bài 2K9 · 67 bài bổ trợ 2K8'}</p></div>
      ${nav}
      <details class="cl-settings">
        <summary>${icon('user')}<span>${accountLabel}</span>${icon('down')}</summary>
        <div class="cl-box">
          <label for="cl-google-account">Mở Drive và Google Sheets bằng</label>
          <select id="cl-google-account" data-cl-account>${options(accountNames,account)}</select>
          <p>Nếu Google báo cần quyền, chọn đúng thứ tự tài khoản đã đăng ký lớp trong danh sách Google của trình duyệt này rồi mở lại bài.</p>
          <small>Web chỉ lưu thứ tự tài khoản trên thiết bị này. Quyền xem do Google kiểm tra khi bạn mở liên kết.</small>
          <p role="status" data-cl-status></p>
          <button class="btn btn-primary btn-sm" type="button" data-cl="close">Xong</button>
        </div>
      </details></header>`;
  }
  function directoryRows() {
    const parts=fold(filters.term).split(/\s+/);
    const visible=rows.filter(a=>(!filters.source||filters.source===a.source) && matches(a,filters.topic) &&
       parts.every(w=>fold(lessonText(a)).includes(w)));
    return `<div class="cl-head"><span role="status">${visible.length} / ${count} bài</span><button class="btn btn-ghost btn-sm" data-cl="all" type="button">Bỏ bộ lọc</button></div>`+
      (visible.length?Object.keys(groups).map(k=>{
        const section=visible.filter(a=>a.source===k);
        return section.length?`<details class="cl-group" ${filters.topic!==''||filters.source||filters.term||k==='p'?'open':''}>
          <summary>${groups[k]} · ${section.length} bài</summary>${list(section.map(a=>a.id))}</details>`:'';
      }).join(''):'<p>Không có bài phù hợp. Hãy thử một chuyên đề khác hoặc bỏ bộ lọc.</p>');
  }
  function directory() {
    return `${controls()}${window.HSCA_LEARN.queue()}${window.HSCA_TIMELINE?.hero('all')||''}<div class="cl-filter"><input type="search" aria-label="Tìm bài giảng" placeholder="Tìm từ khóa, tên bài, mã đề…" value="${esc(filters.term)}" data-cl-filter="term">
      <select aria-label="Chọn khóa học" data-cl-filter="source"><option value="">Mọi khóa học</option>${options(groups,filters.source)}</select>
      <select aria-label="Chọn chủ đề" data-cl-filter="topic"><option value="">Mọi chủ đề</option>${options(topics,filters.topic)}</select></div>
      ${guide}<div data-cl-results>${directoryRows()}</div>`;
  }
  function openLink() {
    const h=window.location?.hash;
    if(!isLink(h)) return false;
    mode=h.startsWith('#khoa-van')?'all':'plan';
    filters.term=filters.source='';
    filters.topic=h.match(/^#khoa-van-(\d+)$/)?.[1]||'';
    // Older bookmarks still land on the schedule. Their former key is never used.
    if(h.startsWith('#lo-trinh/mo/')) window.history.replaceState(null,'',window.location.pathname+window.location.search+'#lo-trinh');
    window.HSCA_PLAN.show(h.match(/-(B\d+)$/)?.[1]);
    return true;
  }
  const redraw=()=>{root.querySelector('[data-cl-results]').innerHTML=directoryRows();};
  root.addEventListener('input',e=>{
    if(e.target.dataset?.clFilter!=='term')return;
    filters.term=e.target.value;redraw();
  });
  root.addEventListener('change',e=>{
    const el=e.target;
    if(['source','topic'].includes(el.dataset?.clFilter)) {filters[el.dataset.clFilter]=el.value;redraw();}
    if(el.dataset?.clAccount!=null && Object.hasOwn(accountNames,el.value)) {
      account=el.value;
      let message='Đã lưu trên thiết bị này.';
      try {
        if(account==='')localStorage.removeItem(positionKey);
        else localStorage.setItem(positionKey,account);
      } catch (_) { message='Áp dụng trong trang đang mở.'; }
      // Update in place so the current lesson, filters and expanded resources stay intact.
      document.querySelectorAll('a[data-resource]').forEach(anchor=>{
        const link=new URL(anchor.href);
        if(account==='') link.searchParams.delete('authuser');
        else link.searchParams.set('authuser',account);
        anchor.href=link.href;
      });
      root.querySelector('.cl-settings summary span').textContent=account===''?'Tài khoản Google':'Google · Tài khoản '+(Number(account)+1);
      root.querySelector('[data-cl-status]').textContent=message;
    }
  });
  let returnFocus;
  function hidePicker(panel) {
    panel.open=false;
    const trigger=returnFocus?.isConnected?returnFocus:panel.querySelector('summary');
    returnFocus=null;
    trigger.focus({preventScroll:true});
    trigger.scrollIntoView({block:'nearest'});
  }
  root.addEventListener('click',e=>{
    const button=e.target.closest('button[data-cl]');
    const action=button?.dataset?.cl;
    if(action==='all') {filters.source=filters.term=filters.topic='';window.HSCA_PLAN.render();}
    if(action==='account') {
      returnFocus=button;
      const panel=root.querySelector('.cl-settings');
      panel.open=true;
      panel.scrollIntoView({block:'center'});
      panel.querySelector('select').focus({preventScroll:true});
    }
    if(action==='close')hidePicker(root.querySelector('.cl-settings'));
  });
  function closeSettings(e) {
    const panel=root.querySelector('.cl-settings[open]');
    if (!panel) return;
    if (e.type==='keydown') {if(e.key==='Escape')hidePicker(panel);}
    else if (!panel.contains(e.target)) {panel.open=false;returnFocus=null;}
  }
  function init() {
    document.addEventListener('pointerdown',closeSettings);
    document.addEventListener('keydown',closeSettings);
    try {
      const saved=localStorage.getItem(positionKey);
      if (saved && Object.hasOwn(accountNames,saved))account=saved;
      localStorage.removeItem('van-course-index-v1');
    } catch (_) {}
    try { window.sessionStorage?.removeItem('van-course-index-v1'); } catch (_) {}
    openLink();
  }
  function moduleLink(i,session) {
    const all=`<a class="cl-module" href="#khoa-van-${i+1}">Bài giảng và tài liệu theo chuyên đề ↗</a>`;
    const strip=window.HSCA_LEARN?.moduleBar(i,session)||'';
    if (!session || !plan[session])return strip;
    return strip+`<details class="cl-from-plan"><summary>${icon('folder')} Buổi ${session.slice(1)} · Tất cả tài liệu ${icon('down')}</summary>
      ${forSession(session,true)}${all}</details>`;
  }
  window.HSCA_CLASSROOM={init,icon,drive,lecture,watchLink,resourceLinks,forSession,controls,searchText,directory,openLink,isLink,moduleLink,
    isDirectory:()=>mode==='all',setPlan:()=>{mode='plan';}};
})();
