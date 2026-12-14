(function () {
  'use strict';
  var KEY = 'hsca_study_plan_v1';
  var classes = window.HSCA_CLASSROOM;
  var sessions = window.HSCA_STUDY_PLAN || [];
  var ui = { week: 'all', filter: 'all', search: '' };
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (value) { return window.HSCA_APP.escapeHtml(String(value == null ? '' : value)); };
  function load() {
    try {
      var state = JSON.parse(localStorage.getItem(KEY) || '{}');
      return state && typeof state === 'object' && !Array.isArray(state) ? state : {};
    } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { $('plan-save-status').textContent = 'Chưa lưu được. Hãy xuất sao lưu và kiểm tra dung lượng trình duyệt.'; return false; }
  }
  const vnDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' });
  function today() { return vnDate.format(new Date()); }
  function status(item, state) {
    if (state[item.id] && state[item.id].completed) return 'done';
    return item.date < today() ? 'overdue' : item.date === today() ? 'today' : 'upcoming';
  }
  function dateLabel(date) { return date.split('-').reverse().join('/'); }
  function openSession(id) {
    var item = sessions.find(function (s) { return s.id === id; });
    if (!item) return;
    if (item.actionTab === 'modules') {
      var mod = window.HSCA_STUDY.getModules()[item.actionModuleId - 1];
      if (mod) window.HSCA_STUDY.openModule(mod.id, null, item.id);
    } else if (item.actionTab === 'writing') {
      var scenario = item.id === 'B20' || item.id === 'B25' || item.id === 'B26' ? 'scenarioB' : 'scenarioA';
      window.HSCA_LEARN.writing(id);
      window.HSCA_APP.openWriting(scenario);
    } else if (item.actionTab === 'analytics') {
      window.HSCA_ANALYTICS.renderAnalyticsView();
      window.HSCA_APP.switchView('radar');
    } else if (item.actionTab === 'exam') {
      var tests = window.HSCA_APP.getTests();
      var idx = item.id === 'B29' ? 1 : item.id === 'B30' ? 2 : 0;
      window.HSCA_APP.prepareTest(tests[idx].id, 'full90');
    }
  }
  const root = $('study-plan-root');
  const icon = classes.icon;
  const names = { done:'Đã xong', today:'Hôm nay', overdue:'Cần học bù', upcoming:'Sắp tới' };
  const filterLabels = { all:'Trạng thái', today:'Hôm nay', pending:'Chưa xong', overdue:'Cần học bù', done:'Đã xong' };
  const query = s => root.querySelector(s);
  const narrow = () => window.innerWidth <= 960;
  ui.active = '';
  ui.wide = false;
  ui.showList = false;

  function matching(state) {
    const fold = window.HSCA_STUDY.foldVietnamese;
    const words = fold(ui.search).trim().split(/\s+/);
    return sessions.filter(s => {
      if (ui.week !== 'all' && String(s.week) !== ui.week) return false;
      const st = status(s,state);
      if (ui.filter !== 'all' && ui.filter !== st && !(ui.filter === 'pending' && st !== 'done')) return false;
      if (!words[0]) return true;
      const text = fold([s.code, 'Buổi '+Number(s.id.slice(1)), s.title, s.target, s.materials,
        s.type, s.stageTitle, classes.searchText(s.id), state[s.id]?.note || ''].join(' '));
      return words.every(w => text.includes(w));
    });
  }
  function preferred(shown, state) {
    return shown.find(s => s.id === ui.active) || shown.find(s => status(s,state)==='today') ||
      shown.find(s => !state[s.id]?.completed) || shown[0];
  }
  function indexHtml(shown,state) {
    let week = -1, html = '';
    for (const s of shown) {
      if (s.week !== week) {
        week = s.week;
        const same = sessions.filter(x=>x.week===week);
        const count = same.filter(x=>state[x.id]?.completed).length;
        html += `<div class="plan-week-title" title="${esc(s.stageTitle)}"><b>${week?'Tuần '+week:'Khởi động'}</b><span>${count}/${same.length} buổi</span></div>`;
      }
      const st=status(s,state);
      html += `<button type="button" class="plan-item is-${st}" data-pick-day="${s.id}" aria-controls="plan-${s.id}"${s.id===ui.active?' aria-current="true"':''}>
        <span class="plan-day">${dateLabel(s.date).slice(0,5)}<small>${s.id}</small></span>
        <span class="plan-item-title">${esc(s.title)}</span>
        <span class="plan-dot" title="${names[st]}" aria-label="${names[st]}">${st==='done'?icon('check'):''}</span>
        </button>`;
    }
    return html || '<p class="plan-empty">Không tìm thấy buổi học phù hợp.</p>';
  }
  function note(s, saved) {
    return `<details class="plan-journal"${saved.note?' open':''}><summary>${icon('pen')}Ghi chú buổi học ${icon('down')}</summary>
      <textarea aria-label="Ghi chú ${s.id}" class="plan-note" rows="3" maxlength="6000" data-plan-note="${s.id}" placeholder="Điểm đạt được, lỗi cần sửa, việc cần ôn lại…">${esc(saved.note||'')}</textarea>
      <small>Ghi chú và tiến độ tự lưu trên máy này. Bạn có thể sao lưu trong Sổ lỗi sai.</small></details>`;
  }
  function card(s,state) {
    const st=status(s,state), saved=state[s.id] || {};
    const actions = {exam:'Mở đề thi 90 phút', modules:'Học chuyên đề', writing:'Mở phòng viết', analytics:'Mở sổ lỗi sai'};
    return `<article class="plan-card is-${st}" id="plan-${s.id}" aria-labelledby="title-${s.id}" ${ui.active===s.id?'':'hidden'}>
      <div class="plan-banner">
        <div class="plan-card-meta"><strong>${s.week?'Tuần '+s.week:'Khởi động'} · Buổi ${s.id.slice(1)}</strong><span class="plan-status">${names[st]}</span></div>
        <h2 tabindex="-1" id="title-${s.id}">${esc(s.title)}</h2>
        <div class="plan-date"><span>${icon('calendar')}<time datetime="${s.date}">${dateLabel(s.date)}</time></span>
          <span>${icon('clock')}${esc(s.time.replace(' - ',' – '))}</span><span>${esc(s.type)}</span><span>${esc(s.priority)}</span></div>
        <p class="plan-target"><b>Mục tiêu</b> ${esc(s.target)}</p>
      </div>
      ${window.HSCA_LEARN.hub(s.id)}
      ${classes.forSession(s.id)}
      <div class="plan-actions">
        <button class="btn btn-outline" type="button" data-plan-action="open" data-session="${s.id}">${actions[s.actionTab]} ${icon('next')}</button>
        <label class="plan-complete"><input type="checkbox" data-plan-complete="${s.id}"${saved.completed?' checked':''}>Đã hoàn thành buổi học</label>
      </div>
      ${note(s,saved)}
    </article>`;
  }
  function toolbar(shown) {
    const n=shown.findIndex(s=>s.id===ui.active);
    const prev=shown[n-1], next=shown[n+1];
    const jump=(item,dir,name)=>`<button type="button" class="day-arrow" aria-label="${name}" title="${item?esc(item.title):name}" ${item?'data-pick-day="'+item.id+'"':'disabled'}>${icon(dir)}</button>`;
    return `<button type="button" data-plan-toggle aria-controls="plan-picker" aria-expanded="${narrow()?ui.showList:!ui.wide}">
      <span class="plan-regular">${icon('expand')}Mở rộng</span>
      <span class="plan-wide">${icon('list')}Hiện lịch</span>
      <span class="plan-phone">${icon('list')}${ui.showList?'Đóng lịch':'Chọn buổi'}</span>
      </button>
      ${jump(prev,'left','Buổi trước')}${jump(next,'right','Buổi sau')}`;
  }
  function resetFilters() { ui.week='all'; ui.filter='all'; ui.search=''; }
  function show(id) {
    resetFilters();
    const target=sessions.find(s=>s.id===id);
    if(target) { ui.active=target.id; ui.week=String(target.week); }
    ui.showList=false;
    render();
    window.HSCA_APP.switchView('plan');
    alignList();
  }
  function alignList() {
    const box=query('.plan-scroll'), current=query('.plan-item[aria-current]');
    if (!box || !current || !box.clientHeight) return;
    const top=current.offsetTop, end=top+current.offsetHeight;
    if (top<box.scrollTop || end>box.scrollTop+box.clientHeight-12) {
      let anchor=current;
      while (anchor.previousElementSibling && top-anchor.previousElementSibling.offsetTop<box.clientHeight*.5)
        anchor=anchor.previousElementSibling;
      box.scrollTop=Math.max(0,Math.min(top,Math.max(anchor.offsetTop-8,end-box.clientHeight+8)));
    }
  }
  const empty = '<div class="plan-empty"><p>Không có buổi học phù hợp với bộ lọc.</p><button class="btn btn-outline" type="button" data-plan-clear>Bỏ bộ lọc</button></div>';
  function render() {
    if (classes.isDirectory()) { root.innerHTML=classes.directory();return; }
    const state=load(), shown=matching(state);
    const picked=preferred(shown,state);
    if (picked) ui.active=picked.id;
    const done=sessions.filter(s=>state[s.id]?.completed).length;
    const pct=Math.round(done/sessions.length*100);
    const first=sessions.find(s=>!state[s.id]?.completed);
    const current=sessions.find(s=>s.date===today());
    const go=(item,label)=>item?`<button type="button" data-plan-goto="${item.id}" title="${esc(item.title)}">${label} ${icon('next')}</button>`:'';
    const weeks=['Mọi tuần','Khởi động',...Array.from({length:10},(_,i)=>'Tuần '+(i+1))];
    const option=(key,label,saved)=>`<option value="${key}"${String(key)===saved?' selected':''}>${label}</option>`;
    const last=query('.plan-card:not([hidden])');
    const oldScroll=query('.plan-scroll')?.scrollTop || 0;
    const openSteps=last?.querySelector('.lv-steps')?.open;
    const openNotes=query('.plan-card:not([hidden]) .plan-journal')?.open;
    const extras=query('.plan-card:not([hidden]) .cl-session details')?.open;
    root.innerHTML=classes.controls()+window.HSCA_LEARN.queue()+`
      <div id="plan-sessions" class="plan-layout${ui.wide?' is-wide':''}${ui.showList?' has-list':''}">
        <aside class="plan-picker" id="plan-picker" aria-label="Danh sách buổi học">
          <div class="plan-tools">
            <div class="plan-stats"><strong>Tiến độ</strong><span><b>${done}/${sessions.length}</b> buổi · ${pct}%</span>
              <button class="plan-close" type="button" data-close-picker aria-label="Đóng danh sách buổi học"><svg aria-hidden="true" fill="none" viewBox="0 0 20 20"><path d="m4 4 12 12M4 16 16 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
            </div>
            <progress value="${done}" max="${sessions.length}" aria-label="Tiến độ lộ trình"></progress>
            <label class="plan-query">${icon('search')}<input type="search" id="plan-search" value="${esc(ui.search)}" aria-label="Tìm buổi học" placeholder="Tìm buổi học, bài giảng…"></label>
            <div class="plan-filters">
              <select id="plan-week" aria-label="Tuần học">${weeks.map((w,i)=>option(i?i-1:'all',w,ui.week)).join('')}</select>
              <select id="plan-status" aria-label="Lọc theo trạng thái">${Object.entries(filterLabels).map(([k,label])=>option(k,label,ui.filter)).join('')}</select>
            </div>
            <div class="plan-jumps">${go(current,'Hôm nay')}${go(first,'Buổi chưa xong')}</div>
          </div>
          <div class="plan-scroll">${indexHtml(shown,state)}</div>
        </aside>
        <section class="plan-focus" aria-label="Buổi học đã chọn">
          <div class="plan-switch">${toolbar(shown)}</div>
          <div class="plan-content">${shown.length?shown.map(s=>card(s,state)).join(''):empty}</div>
          <div id="plan-save-status" role="status"></div>
        </section>
      </div>`;
    const box=query('.plan-scroll');
    if (box) box.scrollTop=oldScroll;
    const steps=query('.plan-card:not([hidden]) .lv-steps');
    if (last?.id==='plan-'+ui.active && openSteps && steps) steps.open=true;
    if (last?.id==='plan-'+ui.active && openNotes!=null && query('#plan-'+ui.active+' .plan-journal')) query('#plan-'+ui.active+' .plan-journal').open=openNotes;
    if (last?.id==='plan-'+ui.active && extras && query('#plan-'+ui.active+' .cl-session details')) query('#plan-'+ui.active+' .cl-session details').open=true;
    alignList();
  }
  function toggleList() {
    if (narrow()) ui.showList=!ui.showList;
    else ui.wide=!ui.wide;
    const main=query('.plan-layout');
    main.classList.toggle('is-wide',ui.wide);
    main.classList.toggle('has-list',ui.showList);
    query('.plan-switch').innerHTML=toolbar(matching(load()));
    alignList();
    if (ui.showList && narrow()) {
      query('.plan-close').focus({preventScroll:true});
      query('.plan-picker').scrollIntoView({block:'nearest'});
    } else query('[data-plan-toggle]').focus({preventScroll:true});
  }
  function select(id) {
    const chosen=query('#plan-'+id);
    if (!chosen) return;
    const shown=matching(load());
    ui.active=id;
    if (window.location && window.history)
      window.history.replaceState(null,'',window.location.pathname + window.location.search + '#lo-trinh-' + id);
    ui.showList=false;
    query('.plan-layout').classList.remove('has-list');
    root.querySelectorAll('.plan-item').forEach(el=>{
      if (el.dataset.pickDay===id) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
    root.querySelectorAll('.plan-card').forEach(el=>{el.hidden=el!==chosen;});
    query('.plan-switch').innerHTML=toolbar(shown);
    alignList();
    const panel=query('.plan-focus');
    if (panel.getBoundingClientRect().top<(narrow()?0:76))panel.scrollIntoView({block:'start'});
    chosen.querySelector('h2').focus({preventScroll:true});
  }
  $('nav-tab-plan').addEventListener('click', function () {
    classes.setPlan();
    if (window.location && window.history) window.history.replaceState(null, '', window.location.pathname + window.location.search + '#lo-trinh');
    show();
  });
  root.addEventListener('click',function(e) {
    const btn=e.target.closest('button');
    if(!btn)return;
    if (btn.dataset.planAction==='open') openSession(btn.dataset.session);
    if (btn.hasAttribute('data-plan-toggle') || btn.hasAttribute('data-close-picker')) toggleList();
    if (btn.hasAttribute('data-plan-clear')) { resetFilters(); render(); }
    if (btn.dataset.planGoto) { resetFilters(); render(); select(btn.dataset.planGoto); }
    if (btn.dataset.pickDay) select(btn.dataset.pickDay);
  });
  root.addEventListener('change',function(e) {
    const el=e.target;
    if(el.id==='plan-week' || el.id==='plan-status') {
      ui[el.id==='plan-week'?'week':'filter']=el.value;
      render();
      query('#'+el.id).focus({preventScroll:true});
      return;
    }
    const id=el.getAttribute('data-plan-complete');
    if (!id)return;
    const state=load();
    state[id]={completed:el.checked,note:state[id]?.note||''};
    if (save(state)) {
      render();
      query('.plan-card:not([hidden]) .plan-complete input')?.focus({preventScroll:true});
    }
  });
  root.addEventListener('input',function(e) {
    const el=e.target;
    if(el.id==='plan-search') {
      ui.search=el.value;
      const state=load(), shown=matching(state), picked=preferred(shown,state);
      if (picked) ui.active=picked.id;
      query('.plan-scroll').innerHTML=indexHtml(shown,state);
      query('.plan-content').innerHTML=shown.length?shown.map(s=>card(s,state)).join(''):empty;
      query('.plan-switch').innerHTML=toolbar(shown);
      alignList();
      return;
    }
    const id=el.getAttribute('data-plan-note');
    if (!id)return;
    const state=load();
    state[id]={completed:Boolean(state[id]?.completed),note:el.value};
    if (save(state)) $('plan-save-status').textContent='Đã lưu ghi chú '+id+'.';
  });
  window.matchMedia?.('(max-width:960px)').addEventListener?.('change',function() {
    const trigger=query('[data-plan-toggle]');
    if(trigger)trigger.setAttribute('aria-expanded',String(narrow()?ui.showList:!ui.wide));
    alignList();
  });
  window.HSCA_PLAN={render,load,openSession,show};
  classes.init();
  window.HSCA_LEARN.writing();
})();
