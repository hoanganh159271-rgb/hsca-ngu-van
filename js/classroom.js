(function () {
  'use strict';
  const {groups,topics,lessons,plan}=window.HSCA_CLASSES;
  const {escape:esc}=window.HSCA_TUTOR;
  const root=document.getElementById('study-plan-root');
  const icon=name=>'<svg class="ui-icon" aria-hidden="true"><use href="#ui-'+name+'"></use></svg>';
  const savedKey='van-course-index-v1'; // Never put the unlock link in hsca_* backups.
  const rows=Object.values(lessons);
  const lessonTitle=a=>groups[a.source]+' · '+a.num+' · '+a.title;
  const fold=s=>window.HSCA_STUDY.foldVietnamese(s).trim();
  const count=rows.length;
  const pattern=/^#(?:lo-trinh(?:-B(?:[0-2]\d|3[01])|\/mo\/[A-Za-z0-9_-]{43})?|khoa-van(?:-[0-9]|-10)?)$/;
  const isLink=hash=>pattern.test(hash||'');
  const matches=(a,v)=>v==='' || [].concat(a.topic).includes(Number(v));
  const filters={source:'',topic:'',term:''};
  let catalog=null, unlocked='', notice='', busy=false, remember=false, account='';
  let version=0, mode='plan';
  const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));
  const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const tokenOk=k=>/^[A-Za-z0-9_-]{43}$/.test(k);
  const idOk=s=>/^[A-Za-z0-9_-]{20,88}$/.test(s);
  const targetOk=s=>typeof s==='string' && /^(?:[fd][A-Za-z0-9_-]{20,88}|y[A-Za-z0-9_-]{11})$/.test(s);
  function valid(c) {
    return c && idOk(c.home) && c.sources && Object.keys(groups).every(k=> {
      const ref=c.sources[k];
      return Array.isArray(ref) && idOk(ref[0]) && Number.isSafeInteger(ref[1]) && ref[1]>=0;
    }) && c.links && Object.keys(c.links).length===count && rows.every(a=>{
      const pair=c.links[a.id];
      return Array.isArray(pair) && pair.length===2 && targetOk(pair[0]) && (!pair[1] || targetOk(pair[1]));
    });
  }
  async function decrypt(token) {
    if (!tokenOk(token)) throw Error('invalid');
    const key=await window.crypto.subtle.importKey('raw',bytes(token),'AES-GCM',false,['decrypt']);
    const pack=bytes(window.HSCA_CLASS_LINKS);
    const plain=await window.crypto.subtle.decrypt({name:'AES-GCM',iv:pack.slice(0,12)},key,pack.slice(12));
    const result=JSON.parse(new TextDecoder().decode(plain));
    if(!valid(result)) throw Error('incomplete');
    return result;
  }
  function storage(local) {
    try { return local ? window.localStorage : window.sessionStorage; } catch (_) { return null; }
  }
  function readKey(local) {
    try { return storage(local)?.getItem(savedKey)||''; } catch (_) { return ''; }
  }
  function keep(token,persist) {
    try {
      if (token) storage(persist).setItem(savedKey,token);
      else storage(persist)?.removeItem(savedKey);
      return true;
    } catch (_) { return false; }
  }
  async function unlock(input,persist) {
    const seq=++version;
    busy=true;
    notice='';
    try {
      if (!window.crypto?.subtle) throw Error('browser');
      let token=input.trim();
      if (!tokenOk(token)) {
        const code=token.match(/^https:\/\/docs\.google\.com\/spreadsheets\/(?:u\/\d+\/)?d\/([\w-]{20,88})(?:[\/?#]|$)/i);
        if(!code) throw Error('url');
        const hash=await window.crypto.subtle.digest('SHA-256',new TextEncoder().encode('hsca-van/classes/1/'+code[1]));
        token=encode(hash);
      }
      const contents=await decrypt(token);
      if (seq!==version) return;
      catalog=contents; unlocked=token;
      remember=persist && keep(token,true);
      if (!keep(token,false) && !remember) notice='Trình duyệt chưa lưu được phiên học. Hãy giữ thẻ này mở.';
    } catch(e) {
      if (seq!==version) return;
      notice=e.message==='browser'?'Hãy mở trang HTTPS trong trình duyệt hỗ trợ Web Crypto.':
        'Chưa mở được liên kết. Dùng đường dẫn riêng đã nhận hoặc dán địa chỉ bảng tổng hợp các môn, không dùng địa chỉ bảng con.';
    } finally {
      if (seq===version) {
        busy=false;
        if(!document.getElementById('view-plan').hidden) window.HSCA_PLAN.render();
      }
    }
  }
  function lock() {
    version++; busy=false; catalog=null; unlocked=''; account=''; remember=false;
    const a=keep('',true), b=keep('',false);
    notice=a&&b?'Đã đóng các liên kết trên máy này. Tiến độ học vẫn được giữ.':'Chưa thể xóa dữ liệu lưu. Hãy kiểm tra quyền lưu của trình duyệt.';
  }
  const param=()=>account!==''?'?authuser='+account:'';
  function link(s,lesson) {
    const id=s.slice(1);
    if(s[0]==='y') {
      // Preserve the timestamps in the lesson index. Do not carry tracking parameters.
      const offset={p21:1,p26:1521,p27:4}[lesson];
      return 'https://www.youtube.com/watch?v='+id+(offset?'&t='+offset+'s':'');
    }
    const path=s[0]==='f'?'drive/folders/'+id:'file/d/'+id+'/view';
    return 'https://drive.google.com/'+path+param();
  }
  function source(a) {
    const [id,gid]=catalog.sources[a.source];
    return 'https://docs.google.com/spreadsheets/d/'+id+'/edit'+param()+'#gid='+gid+'&range=B'+a.row+':D'+a.row;
  }
  function external(url,label,style='',title='') {
    const type=style==='cl-original'?'external':style==='cl-watch' && label.startsWith('Video')?'play':
      label==='Từ đầu'?'clock':'folder';
    const brief=label==='Thư mục tài liệu'?'Tài liệu':label;
    const name=esc(label+(title?' · '+title:''));
    return `<a class="cl-out ${style}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"
      title="${name}" aria-label="${name}">${icon(type)}<span>${esc(brief)}</span></a>`;
  }
  function row(a) {
    let actions='';
    if(catalog) {
      const [lecture,file]=catalog.links[a.id];
      let watch=lecture[0]==='f'?'Bản chữa viết tay':lecture[0]==='d'?'Video Drive':'Video YouTube';
      actions=external(link(lecture,a.id),watch,'cl-watch',lessonTitle(a));
      if (a.id==='p26') actions+=external(link(lecture),'Từ đầu','',lessonTitle(a));
      if(file && file!==lecture) actions+=external(link(file),file[0]==='d'?'Tài liệu PDF':'Thư mục tài liệu','',lessonTitle(a));
      if (!file && (a.id==='p32'||a.id==='b26'||a.id==='b27')) {
        const fallback=a.id==='p32'?'p31':'b25';
        actions+=external(link(catalog.links[fallback][1]),'Tài liệu buổi '+lessons[fallback].num,'',lessonTitle(a));
      }
      actions+=external(source(a),'Dòng gốc','cl-original',lessonTitle(a));
    }
    const [brand,course]=groups[a.source].split(' · ');
    return `<li class="cl-row"><div><span class="cl-brand"><b class="cl-school cl-${a.source}">${brand}</b> ${course} · ${esc(a.num)}</span>
      <strong>${esc(a.title)}</strong>${a.note?'<small>'+esc(a.note)+'</small>':''}</div>
      ${actions?'<div class="cl-actions">'+actions+'</div>':''}</li>`;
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
  function searchText(id) {
    const {core,extra,refs}=plan[id];
    return [id,...core.concat(extra).map(i=>lessonTitle(lessons[i])),...refs.map(i=>ref(i)[0])].join(' ');
  }
  const list=ids=>`<ul class="cl-list">${ids.map(k=>row(lessons[k])).join('')}</ul>`;
  function forSession(id) {
    const {core,extra,refs,hint}=plan[id];
    const related=refs.map(ref);
    const refLinks=related.length?`<div class="cl-references"><small>Tham khảo thêm · Cô Sương Mai · Thư viện viết có sẵn</small>
      ${related.map(([title,url])=>external(url.replace(/\?.*$/,param()),title)).join('')}</div>`:'';
    const primary=core.length?core:extra;
    return `<section class="cl-session" aria-label="Học liệu ${id}">
      <div class="cl-session-top"><b>${core.length?'Học cùng trung tâm':'Tài liệu luyện viết'}</b>
      ${!catalog&&primary.length?'<button type="button" data-cl="focus">Mở link lớp</button>':''}</div>
      ${hint?'<p class="cl-tip">'+esc(hint)+'</p>':''}
      ${core.length?list(core):''}${refLinks}
      ${extra.length?`<details><summary>${id>='B28'&&id<='B30'?'Luyện thêm · 10 buổi PEDA':'Ôn thêm · '+extra.length+' bài'}</summary>${list(extra)}</details>`:''}
      </section>`;
  }
  function options(data,chosen) {
    return Object.entries(data).map(([v,label])=>`<option value="${esc(v)}" ${chosen===String(v)?'selected':''}>${esc(label)}</option>`).join('');
  }
  function controls() {
    const isPlan=mode==='plan';
    const nav=`<nav class="cl-nav" aria-label="Lịch và kho bài giảng"><a href="#lo-trinh" ${isPlan?'aria-current="page"':''}>${icon('calendar')}Lộ trình 10 tuần</a><a href="#khoa-van" ${isPlan?'':'aria-current="page"'}>${icon('book')}Kho ${count} bài</a></nav>`;
    const status=notice?`<p class="cl-tip" role="status">${esc(notice)}</p>`:'';
    const accountNames={'0':'Tài khoản thứ nhất','1':'Tài khoản thứ hai','2':'Tài khoản thứ ba','3':'Tài khoản thứ tư'};
    const open=`<div class="cl-open">
      <a class="cl-index" target="_blank" rel="noopener noreferrer" href="https://docs.google.com/spreadsheets/d/${catalog?.home||''}/edit${param()}">Bảng tổng hợp ${icon('external')}</a>
      <label><input type="checkbox" data-cl-remember ${remember?'checked':''}> Ghi nhớ trên máy này</label>
      <button type="button" class="btn btn-outline btn-sm" data-cl="lock">Đóng link riêng</button></div>
      <details class="cl-help"><summary>Drive báo cần quyền truy cập?</summary>
      <p>Hãy dùng tài khoản đã đăng ký lớp. Nếu trình duyệt có nhiều tài khoản, chọn đúng thứ tự theo danh sách Google, rồi mở lại bài. Thứ tự này chỉ áp dụng cho Drive và Trang tính.</p>
      <label>Mở bằng <select data-cl-account><option value="">Tài khoản mặc định</option>${options(accountNames,account)}</select></label></details>`;
    const closed=`<form class="cl-form" data-cl-form><label for="cl-unlock">Địa chỉ bảng tổng hợp khóa học</label>
      <div><input type="url" id="cl-unlock" autocomplete="off" spellcheck="false" required placeholder="https://docs.google.com/spreadsheets/d/…">
      <button type="submit" class="btn btn-primary btn-sm">Mở học liệu</button></div>
      <small>Dùng địa chỉ bảng tổng hợp các môn. Trang kiểm tra ngay trên thiết bị. Không nhập mật khẩu Google.</small></form>`;
    const opened=Boolean(notice || root.querySelector('.cl-settings[open]'));
    return `<header class="cl-header">
      <div><h1>${isPlan?'Lộ trình Văn H-SCA':'Kho bài giảng Văn H-SCA'}</h1>
      <p>${isPlan?'04/12/2026 – 21/02/2027<span> · Giờ Việt Nam</span>':'47 bài 2K9 · 67 bài bổ trợ 2K8'}</p></div>
      ${nav}
      <details class="cl-settings" ${opened?'open':''}>
        <summary class="${catalog?'is-open':''}">${icon(catalog?'unlock':'link')}<span>${busy?'Đang mở học liệu…':catalog?'Đã mở học liệu lớp':'Mở bằng link bảng học'}</span>${icon('down')}</summary>
        <div class="cl-box">${status}${busy?'':catalog?open:closed}</div>
      </details></header>`;
  }
  function directoryRows() {
    const parts=fold(filters.term).split(/\s+/);
    const visible=rows.filter(a=>(!filters.source||filters.source===a.source) && matches(a,filters.topic) &&
       parts.every(w=>fold([lessonTitle(a),'buổi',a.note,...[].concat(a.topic).map(i=>topics[i])].join(' ')).includes(w)));
    return `<div class="cl-head"><span role="status">${visible.length} / ${count} bài</span><button class="btn btn-ghost btn-sm" data-cl="all" type="button">Bỏ bộ lọc</button></div>`+
      (visible.length?Object.keys(groups).map(k=>{
        const section=visible.filter(a=>a.source===k);
        return section.length?`<details class="cl-group" ${filters.topic!==''||filters.source||filters.term||k==='p'?'open':''}>
          <summary>${groups[k]} · ${section.length} bài</summary>${list(section.map(a=>a.id))}</details>`:'';
      }).join(''):'<p>Không có bài phù hợp. Hãy thử một chuyên đề khác hoặc bỏ bộ lọc.</p>');
  }
  function directory() {
    return `${controls()}<div class="cl-filter"><input type="search" aria-label="Tìm bài giảng" placeholder="Tìm tên bài, buổi, trung tâm…" value="${esc(filters.term)}" data-cl-filter="term">
      <select aria-label="Chọn khóa học" data-cl-filter="source"><option value="">Mọi khóa học</option>${options(groups,filters.source)}</select>
      <select aria-label="Chọn chủ đề" data-cl-filter="topic"><option value="">Mọi chủ đề</option>${options(topics,filters.topic)}</select></div>
      <div data-cl-results>${directoryRows()}</div>`;
  }
  function openLink() {
    const h=window.location?.hash;
    if(!isLink(h)) return false;
    mode=h.startsWith('#khoa-van')?'all':'plan';
    filters.term=filters.source='';
    filters.topic=h.match(/^#khoa-van-(\d+)$/)?.[1]||'';
    const token=h.split('/mo/')[1];
    if(token) {
      window.history.replaceState(null,'',window.location.pathname+window.location.search+'#lo-trinh');
      unlock(token,readKey(true)===token);
    }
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
    if(el.dataset?.clAccount!=null) {account=el.value;window.HSCA_PLAN.render();}
    if(el.dataset?.clRemember!=null) {
      remember=el.checked;
      notice=keep(remember?unlocked:'',true)?(remember?'Máy này sẽ tự mở các liên kết trong những lần sau.':'Chỉ giữ liên kết trong thẻ hiện tại.'):'Trình duyệt không lưu được thay đổi này.';
      remember=!!readKey(true);window.HSCA_PLAN.render();
    }
  });
  root.addEventListener('toggle', e=>{
    if (e.target.matches('.cl-settings') && !e.target.open) notice='';
  },true);
  root.addEventListener('submit',e=>{
    if(e.target.dataset?.clForm==null)return;
    e.preventDefault();
    const input=root.querySelector('#cl-unlock');
    const panel=root.querySelector('.cl-settings');
    if(panel)panel.open=false;
    unlock(input.value,false);
    input.value='';
    window.HSCA_PLAN.render();
  });
  root.addEventListener('click',e=>{
    const action=e.target.closest('button[data-cl]')?.dataset?.cl;
    if(action==='lock') {lock();window.HSCA_PLAN.render();}
    if(action==='all') {filters.source=filters.term=filters.topic='';window.HSCA_PLAN.render();}
    if(action==='focus') {
      const form=root.querySelector('[data-cl-form]');
      if(form){
        root.querySelector('.cl-settings').open=true;
        form.scrollIntoView({block:'center'});form.querySelector('input').focus({preventScroll:true});
      }
    }
  });
  function closeSettings(e) {
    const panel=root.querySelector('.cl-settings[open]');
    if(!panel || (e.type==='keydown' ? e.key!=='Escape' : panel.contains(e.target)))return;
    panel.open=false;
    if(e.type==='keydown')panel.querySelector('summary').focus();
  }
  function init() {
    document.addEventListener('pointerdown',closeSettings);
    document.addEventListener('keydown',closeSettings);
    const onDevice=readKey(true), key=readKey(false)||onDevice;
    if(key&&!window.location?.hash?.startsWith('#lo-trinh/mo/')) unlock(key,key===onDevice);
    openLink();
  }
  const moduleLink=i=>`<a class="cl-module" href="#khoa-van-${i+1}">Bài giảng và tài liệu theo chuyên đề ↗</a>`;
  window.HSCA_CLASSROOM={init,icon,forSession,controls,searchText,directory,openLink,isLink,moduleLink,
    isDirectory:()=>mode==='all',setPlan:()=>{mode='plan';},decrypt};
})();
