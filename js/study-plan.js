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
  function today() {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  }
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
      if (mod) window.HSCA_STUDY.openModule(mod.id);
    } else if (item.actionTab === 'writing') {
      var scenario = item.id === 'B20' || item.id === 'B25' || item.id === 'B26' ? 'scenarioB' : 'scenarioA';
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
  function cardsHtml() {
    var state = load();
    var fold = window.HSCA_STUDY.foldVietnamese;
    var query = fold(ui.search);
    var shown = sessions.filter(function (s) {
      var st = status(s, state);
      return (ui.week === 'all' || String(s.week) === ui.week) &&
        (ui.filter === 'all' || ui.filter === st || (ui.filter === 'pending' && st !== 'done')) &&
        (!query || fold([s.code, s.title, s.target, s.materials, classes.searchText(s.id), (state[s.id] || {}).note].join(' ')).includes(query));
    });
    if (!shown.length) return '<p class="empty-state">Không có buổi học phù hợp với bộ lọc.</p>';
    var html = '';
    [0, 1, 2, 3, 4].forEach(function (stage) {
      var rows = shown.filter(function (s) { return s.stage === stage; });
      if (!rows.length) return;
      var allStage = sessions.filter(function (s) { return s.stage === stage; });
      var complete = allStage.filter(function (s) { return status(s, state) === 'done'; }).length;
      html += '<section class="plan-stage"><div class="section-head"><h2 class="section-title">' + esc(rows[0].stageTitle) + '</h2><span>' + complete + '/' + allStage.length + ' đã xong</span></div><div class="plan-grid">';
      rows.forEach(function (s) {
        var st = status(s, state), saved = state[s.id] || {};
        var names = { done: 'Đã xong', today: 'Hôm nay', overdue: 'Cần học bù', upcoming: 'Sắp tới' };
        html += '<article class="plan-card is-' + st + '" id="plan-' + s.id + '"><div class="plan-card-meta"><strong>' + esc(s.code) + '</strong><span class="plan-status">' + names[st] + '</span></div>';
        html += '<h3>' + esc(s.title) + '</h3><p class="plan-date"><time datetime="' + s.date + '">' + dateLabel(s.date) + '</time> · ' + esc(s.time) + '</p>';
        html += '<div class="plan-tags"><span class="meta-chip">' + esc(s.type) + '</span><span class="meta-chip">' + esc(s.priority) + '</span></div>';
        html += '<p><strong>Mục tiêu</strong> · ' + esc(s.target) + '</p>';
        html += classes.forSession(s.id);
        html += '<button class="btn btn-outline btn-sm" type="button" data-plan-action="open" data-session="' + s.id + '">' + (s.actionTab === 'exam' ? 'Mở đề thi · Full 90 phút' : s.actionTab === 'modules' ? 'Học chuyên đề tương ứng' : s.actionTab === 'writing' ? 'Mở phòng viết' : 'Mở bản đồ & sổ lỗi sai') + '</button>';
        html += '<label class="plan-complete"><input type="checkbox" data-plan-complete="' + s.id + '"' + (saved.completed ? ' checked' : '') + '> Đã hoàn thành buổi học</label>';
        html += '<label class="plan-note-label" for="note-' + s.id + '">Ghi chú buổi học</label><textarea id="note-' + s.id + '" class="plan-note" rows="2" maxlength="6000" data-plan-note="' + s.id + '" placeholder="Điểm đạt được, lỗi cần sửa, việc cần ôn lại…">' + esc(saved.note || '') + '</textarea></article>';
      });
      html += '</div></section>';
    });
    return html;
  }
  function show(id) {
    var target = sessions.find(function (s) { return s.id === id; });
    ui.week = target ? String(target.week) : 'all';
    ui.search = ''; ui.filter = 'all';
    render();
    window.HSCA_APP.switchView('plan');
    if (target) $('plan-' + target.id)?.scrollIntoView({ block:'start' });
  }
  function render() {
    var root = $('study-plan-root');
    if (!root) return;
    if (classes.isDirectory()) { root.innerHTML = classes.directory(); return; }
    var state = load(), done = sessions.filter(function (s) { return status(s, state) === 'done'; }).length;
    var next = sessions.find(function (s) { return status(s, state) !== 'done'; });
    var pct = Math.round(done / sessions.length * 100);
    var html = '<section class="study-hero"><h1 class="home-title">Lộ trình Văn H-SCA</h1><p class="home-lead">Từ 04/12/2026 đến 21/02/2027 · Học theo buổi hoặc chọn bài riêng của PEDA và EMPIRE.</p></section>';
    html += classes.controls();
    html += '<section class="plan-overview"><div><strong>' + done + '/' + sessions.length + ' buổi hoàn thành · ' + pct + '%</strong><p>B00 khởi động và B01–B31 · Giờ Việt Nam (UTC+7). Số buổi của trung tâm có thể khác lịch cá nhân.</p><div class="progress-track" role="progressbar" aria-label="Tiến độ lộ trình" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><div class="progress-fill is-ok" style="width:' + pct + '%"></div></div></div>';
    if (next) html += '<div><span class="questions-hint">Buổi tiếp theo chưa hoàn thành</span><h2>' + esc(next.code + ' · ' + next.title) + '</h2><a class="btn btn-primary btn-sm" href="#lo-trinh-' + next.id + '">Đến buổi học</a></div>';
    else html += '<p class="plan-all-done">Bạn đã hoàn thành toàn bộ lộ trình. Tiếp tục luyện sổ lỗi sai để giữ phong độ.</p>';
    html += '</section>';
    html += '<div class="study-toolbar"><label>Tuần học <select id="plan-week" class="plan-select"><option value="all">Tất cả các tuần</option>';
    for (var week = 0; week <= 10; week++) html += '<option value="' + week + '"' + (ui.week === String(week) ? ' selected' : '') + '>' + (week === 0 ? 'Khởi động' : 'Tuần ' + week) + '</option>';
    html += '</select></label><input type="search" class="study-search-input" id="plan-search" value="' + esc(ui.search) + '" placeholder="Tìm buổi, bài giảng hoặc ghi chú…" aria-label="Tìm buổi học"></div><div class="study-filter-pills">';
    [['all', 'Tất cả'], ['pending', 'Chưa xong'], ['today', 'Hôm nay'], ['overdue', 'Cần học bù'], ['done', 'Đã xong']].forEach(function (f) {
      html += '<button type="button" class="filter-pill' + (ui.filter === f[0] ? ' is-active' : '') + '" data-plan-filter="' + f[0] + '">' + f[1] + '</button>';
    });
    html += '</div><p id="plan-save-status" class="module-source-line" role="status">Tiến độ và ghi chú tự động lưu trên trình duyệt này. Có thể sao lưu ở Bản đồ năng lực.</p><div id="plan-sessions">' + cardsHtml() + '</div>';
    root.innerHTML = html;
  }
  $('nav-tab-plan').addEventListener('click', function () {
    classes.setPlan();
    if (window.location && window.history) window.history.replaceState(null, '', window.location.pathname + window.location.search + '#lo-trinh');
    show();
  });
  $('study-plan-root').addEventListener('click', function (e) {
    var open = e.target.closest('[data-plan-action="open"]');
    if (open) openSession(open.getAttribute('data-session'));
    var filter = e.target.closest('[data-plan-filter]');
    if (filter) { ui.filter = filter.getAttribute('data-plan-filter'); render(); }
  });
  $('study-plan-root').addEventListener('change', function (e) {
    if (e.target.id === 'plan-week') { ui.week = e.target.value; render(); }
    var id = e.target.getAttribute('data-plan-complete');
    if (!id) return;
    var state = load();
    state[id] = { completed: e.target.checked, note: (state[id] || {}).note || '' };
    if (save(state)) render();
  });
  $('study-plan-root').addEventListener('input', function (e) {
    if (e.target.id === 'plan-search') { ui.search = e.target.value; $('plan-sessions').innerHTML = cardsHtml(); return; }
    var id = e.target.getAttribute('data-plan-note');
    if (!id) return;
    var state = load();
    state[id] = { completed: Boolean((state[id] || {}).completed), note: e.target.value };
    if (save(state)) $('plan-save-status').textContent = 'Đã lưu ghi chú ' + id + '.';
  });
  window.HSCA_PLAN = { render: render, load: load, openSession: openSession, show: show };
  classes.init();
})();
