(function () {
  'use strict';

  var STUDY_STORAGE_KEY = 'hsca_study_v1';
  var MODULES = Array.isArray(window.HSCA_READING_MODULES) ? window.HSCA_READING_MODULES : [];

  var ui = {
    searchQuery: '',
    filterMode: 'all',
    activeModuleId: MODULES[0] ? MODULES[0].id : '',
    activeSubTab: 'theory',
    formsLevelFilter: 'all',
    vnSubTab: 'tu',
    activePassageId: null,
    practiceSetByModule: {},
    gradedModules: {},
    radarSearch: '',
    radarModuleFilter: 'all',
    timerSecondsLeft: 0,
    timerRunning: false,
    timerIntervalId: null,
    pendingSelection: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (window.HSCA_APP && typeof window.HSCA_APP.escapeHtml === 'function') {
      return window.HSCA_APP.escapeHtml(str);
    }
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function foldVietnamese(str) {
    return String(str == null ? '' : str)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function loadStudyState() {
    var fallback = {
      mastered: {},
      practiceAnswers: {},
      highlights: {},
      checklists: {},
      urls: {}
    };
    try {
      var raw = localStorage.getItem(STUDY_STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return {
        mastered: parsed.mastered || {},
        practiceAnswers: parsed.practiceAnswers || {},
        highlights: parsed.highlights || {},
        checklists: parsed.checklists || {},
        urls: parsed.urls || {}
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveStudyState(st) {
    try {
      localStorage.setItem(STUDY_STORAGE_KEY, JSON.stringify(st));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function getModuleById(modId) {
    for (var i = 0; i < MODULES.length; i++) {
      if (MODULES[i].id === modId) return MODULES[i];
    }
    return MODULES[0] || null;
  }

  function getModuleProgress(mod, studyState) {
    var theoryTotal = (mod.theoryCards || []).length;
    var theoryDone = 0;
    for (var i = 0; i < theoryTotal; i++) {
      if (studyState.mastered[mod.theoryCards[i].id]) theoryDone += 1;
    }

    var questions = (mod.practice && mod.practice.questions) || [];
    var ansMap = studyState.practiceAnswers[mod.id] || {};
    var qAnswered = 0;
    var qCorrect = 0;
    for (var q = 0; q < questions.length; q++) {
      var picked = ansMap[questions[q].id];
      if (picked) {
        qAnswered += 1;
        if (picked === questions[q].answer) qCorrect += 1;
      }
    }

    var chkList = mod.localLessons || [];
    var chkDone = 0;
    for (var c = 0; c < chkList.length; c++) {
      if (studyState.checklists[chkList[c].id]) chkDone += 1;
    }

    var totalUnits = theoryTotal + questions.length + chkList.length;
    var doneUnits = theoryDone + qAnswered + chkDone;
    var pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

    return {
      theoryDone: theoryDone,
      theoryTotal: theoryTotal,
      qAnswered: qAnswered,
      qCorrect: qCorrect,
      qTotal: questions.length,
      chkDone: chkDone,
      chkTotal: chkList.length,
      pct: pct
    };
  }

  function getRecommendedModules(genreStats) {
    var genres = (genreStats && genreStats.genres) || [];
    var mapPct = {};
    for (var i = 0; i < genres.length; i++) {
      mapPct[genres[i].category] = genres[i].pct;
    }

    var recs = [];
    var poetryPct = typeof mapPct['Văn bản nghệ thuật - Thơ'] === 'number' ? mapPct['Văn bản nghệ thuật - Thơ'] : null;
    var nlPct = typeof mapPct['Văn bản nghị luận xã hội'] === 'number' ? mapPct['Văn bản nghị luận xã hội'] : null;
    var infoPct = typeof mapPct['Văn bản thông tin'] === 'number' ? mapPct['Văn bản thông tin'] : null;

    if (poetryPct === null || poetryPct < 80) {
      recs.push({
        moduleId: 'cd1-tho',
        label: 'CĐ1: Đọc hiểu Thơ',
        reasonPct: poetryPct !== null ? poetryPct + '%' : 'Ưu tiên 1'
      });
    }
    if (nlPct === null || nlPct < 85) {
      recs.push({
        moduleId: 'cd2-nghi-luan',
        label: 'CĐ2: Văn bản Nghị luận',
        reasonPct: nlPct !== null ? nlPct + '%' : 'Ưu tiên cao'
      });
    }
    recs.push({
      moduleId: 'cd7-tieng-viet-bptt',
      label: 'CĐ7: Tiếng Việt & Biện pháp tu từ',
      reasonPct: 'Ôn nền tảng'
    });
    if (infoPct !== null && infoPct < 80) {
      recs.unshift({
        moduleId: 'cd3-thong-tin',
        label: 'CĐ3: Văn bản Thông tin',
        reasonPct: infoPct + '%'
      });
    }
    return recs;
  }

  // =========================================================
  // RENDER VIEW: 8-MODULE OVERVIEW (#view-study)
  // =========================================================
  function renderStudyHome() {
    var root = $('study-home-root');
    if (!root) return;

    var studyState = loadStudyState();
    var genreStats = window.HSCA_APP ? window.HSCA_APP.getGenreStats() : { isBaseline: true, sourceLabel: '', genres: [] };
    var recs = getRecommendedModules(genreStats);

    var html = '';
    html += '<section class="study-hero">';
    html += '  <h1 class="home-title">Chuyên đề Đọc hiểu</h1>';
    html += '  <p class="home-lead">Chọn một trong 8 chuyên đề để học lý thuyết, nhận diện bẫy và luyện câu hỏi H-SCA, SPT.</p>';
    html += '</section>';

    // Personalized Recommendation Banner
    html += '<section class="recommend-banner" aria-labelledby="recommend-heading">';
    html += '  <div class="recommend-head">';
    html += '    <h2 id="recommend-heading" class="recommend-title">Gợi ý chuyên đề</h2>';
    html += '    <span class="recommend-source">' + escapeHtml(genreStats.sourceLabel) + '</span>';
    html += '  </div>';
    html += '  <div class="recommend-chips">';
    for (var r = 0; r < recs.length; r++) {
      html += '<button type="button" class="recommend-btn" data-action="open-module" data-module-id="' + escapeHtml(recs[r].moduleId) + '">';
      html += '  <span>' + escapeHtml(recs[r].label) + '</span>';
      html += '  <span class="recommend-pct">' + escapeHtml(recs[r].reasonPct) + '</span>';
      html += '</button>';
    }
    html += '  </div>';
    html += '</section>';

    html += window.HSCA_LOGIC.entry();
    if (window.HSCA_READING_PACKS) html += '<details class="study-mini"><summary>Luyện đọc hiểu ngắn <span>6 bộ · 5 câu mỗi bộ</span></summary>' + window.HSCA_READING_PACKS.render() + '</details>';

    // Search & Filter Toolbar
    html += '<div class="study-toolbar">';
    html += '  <input type="search" class="study-search-input" id="study-search-input" value="' + escapeHtml(ui.searchQuery) + '" placeholder="Tìm chuyên đề, từ khóa…" aria-label="Tìm kiếm chuyên đề">';
    html += '  <div class="study-filter-pills" role="group" aria-label="Lọc chuyên đề">';
    var filters = [
      { id: 'all', label: 'Tất cả (' + MODULES.length + ')' },
      { id: 'high', label: 'Ưu tiên cao' },
      { id: 'pending', label: 'Chưa hoàn thành' },
      { id: 'done', label: 'Đã hoàn thành' }
    ];
    for (var f = 0; f < filters.length; f++) {
      html += '<button type="button" class="filter-pill' + (ui.filterMode === filters[f].id ? ' is-active' : '') + '" data-action="study-filter" data-filter="' + filters[f].id + '">' + escapeHtml(filters[f].label) + '</button>';
    }
    html += '  </div>';
    html += '</div>';

    // Grid of Modules
    html += '<div id="study-module-grid-wrap">' + buildStudyGridHtml(studyState) + '</div>';
    root.innerHTML = html;
  }

  function buildStudyGridHtml(studyState) {
    var query = (ui.searchQuery || '').trim().toLowerCase();
    var matchedCount = 0;
    var html = '<section class="module-grid" id="study-module-grid">';

    for (var i = 0; i < MODULES.length; i++) {
      var mod = MODULES[i];
      var prog = getModuleProgress(mod, studyState);

      if (ui.filterMode === 'high' && mod.priorityTier !== 'high') continue;
      if (ui.filterMode === 'pending' && prog.pct >= 100) continue;
      if (ui.filterMode === 'done' && prog.pct < 100) continue;

      if (query) {
        var foldedQ = foldVietnamese(query);
        var haystack = mod.code + ' ' + mod.title + ' ' + mod.description + ' ' + mod.sourceSummary + ' ' + mod.genreKey;
        var trapText = (mod.traps || []).map(function (t) { return t.title + ' ' + t.fixRule; }).join(' ');
        var thText = (mod.theoryCards || []).map(function (c) { return c.title + ' ' + c.summary; }).join(' ');
        if (foldVietnamese(haystack + ' ' + trapText + ' ' + thText).indexOf(foldedQ) === -1) {
          continue;
        }
      }

      matchedCount += 1;
      var badgeCls = mod.priorityTier === 'high' ? ' is-high' : mod.priorityTier === 'foundation' ? ' is-foundation' : '';
      var fillCls = prog.pct >= 80 ? ' is-ok' : prog.pct >= 40 ? '' : ' is-warn';

      html += '<article class="module-card" data-module-id="' + escapeHtml(mod.id) + '">';
      html += '  <div>';
      html += '    <div class="module-card-head">';
      html += '      <div>';
      html += '        <span class="module-code">' + escapeHtml(mod.code) + '</span>';
      html += '        <h2 class="module-card-title">' + escapeHtml(mod.title) + '</h2>';
      html += '      </div>';
      html += '      <span class="priority-badge' + badgeCls + '">' + escapeHtml(mod.priorityBadge) + '</span>';
      html += '    </div>';
      html += '    <p class="module-card-desc" style="margin-top: 12px;">' + escapeHtml(mod.description) + '</p>';
      html += '    <p class="module-source-line" style="margin-top: 10px;">Nguồn: ' + escapeHtml(mod.sourceSummary) + '</p>';
      html += '  </div>';

      html += '  <div>';
      html += '    <div class="progress-row"><span>Tiến độ hoàn thành</span><strong class="tabular">' + prog.pct + '%</strong></div>';
      html += '    <div class="progress-track"><div class="progress-fill' + fillCls + '" style="width:' + prog.pct + '%;"></div></div>';
      html += '    <div class="module-card-foot" style="margin-top: 14px;">';
      html += '      <span class="module-stats-text">Lý thuyết ' + prog.theoryDone + '/' + prog.theoryTotal + ' · Câu hỏi ' + prog.qCorrect + '/' + prog.qTotal + ' đúng · Học liệu ' + prog.chkDone + '/' + prog.chkTotal + '</span>';
      html += '      <button type="button" class="btn btn-primary btn-sm" data-action="open-module" data-module-id="' + escapeHtml(mod.id) + '">Học chuyên đề</button>';
      html += '    </div>';
      html += '  </div>';
      html += '</article>';
    }

    html += '</section>';

    if (!matchedCount) {
      html += '<p class="empty-state">Không tìm thấy chuyên đề phù hợp với bộ lọc hiện tại. Thử xóa từ khóa hoặc chuyển sang tab Tất cả.</p>';
    }
    return html;
  }

  // =========================================================
  // SPECIALIZED WIDGET RENDERERS (Inside Sub-tab 1: Theory)
  // =========================================================
  function renderVisualWidget(mod) {
    var w = mod.visualWidget;
    if (!w) return '';
    var html = '<section class="widget-panel">';

    if (w.type === 'poem-20-forms') {
      html += '<h2 class="widget-heading">' + escapeHtml(w.title) + '</h2>';
      html += '<div class="forms-filter-bar">';
      var levels = [
        { k: 'all', label: 'Tất cả 20 dạng' },
        { k: 'Nhận biết', label: 'Nhận biết (1–6)' },
        { k: 'Thông hiểu', label: 'Thông hiểu (7–15)' },
        { k: 'Vận dụng', label: 'Vận dụng (16–20)' }
      ];
      for (var l = 0; l < levels.length; l++) {
        html += '<button type="button" class="filter-pill' + (ui.formsLevelFilter === levels[l].k ? ' is-active' : '') + '" data-action="filter-forms" data-level="' + escapeHtml(levels[l].k) + '">' + escapeHtml(levels[l].label) + '</button>';
      }
      html += '</div>';
      html += '<div class="table-wrap"><table class="data-table"><thead><tr><th>Dạng</th><th>Mức độ</th><th>Tên dạng câu hỏi</th><th>Công thức trả lời 3–4 bước</th></tr></thead><tbody>';
      for (var i = 0; i < w.forms.length; i++) {
        var f = w.forms[i];
        if (ui.formsLevelFilter !== 'all' && f.level !== ui.formsLevelFilter) continue;
        html += '<tr>';
        html += '<td class="tabular"><strong>Dạng ' + f.num + '</strong></td>';
        html += '<td><span class="level-chip">' + escapeHtml(f.level) + '</span></td>';
        html += '<td><strong>' + escapeHtml(f.name) + '</strong>' + window.HSCA_SCOPE.formHint(f.num) + '</td>';
        html += '<td>' + escapeHtml(f.formula) + '</td>';
        html += '</tr>';
      }
      html += '</tbody></table></div>';
    } else if (w.type === 'nl-models-ops') {
      html += '<h2 class="widget-heading">4 Mô hình cấu trúc lập luận (Nhận diện dưới 2 phút)</h2>';
      html += '<div class="two-col-grid" style="margin-bottom: 24px;">';
      for (var m = 0; m < w.models.length; m++) {
        var md = w.models[m];
        html += '<div class="schema-box"><h4>' + escapeHtml(md.name) + '</h4>';
        html += '<p><strong>Luồng lập luận:</strong> ' + escapeHtml(md.flow) + '</p>';
        html += '<p><strong>Dấu hiệu nhận biết:</strong> ' + escapeHtml(md.signal) + '</p></div>';
      }
      html += '</div>';
      html += '<h3 class="widget-heading" style="margin-top: 8px;">Bảng phân biệt 6 thao tác lập luận</h3>';
      html += '<div class="table-wrap"><table class="data-table"><thead><tr><th>Thao tác</th><th>Bản chất</th><th>Dấu hiệu nhận diện nhanh</th></tr></thead><tbody>';
      for (var o = 0; o < w.operations.length; o++) {
        var op = w.operations[o];
        html += '<tr><td><strong>' + escapeHtml(op.name) + '</strong></td><td>' + escapeHtml(op.core) + '</td><td>' + escapeHtml(op.marker) + '</td></tr>';
      }
      html += '</tbody></table></div>';
    } else if (w.type === 'info-scan-matrix') {
      html += '<h2 class="widget-heading">4 Mô hình tổ chức thông tin &amp; Mẹo đọc dưới 6 phút</h2>';
      html += '<div class="two-col-grid">';
      for (var s = 0; s < w.structures.length; s++) {
        var st = w.structures[s];
        html += '<div class="schema-box"><h4>' + escapeHtml(st.pattern) + '</h4>';
        html += '<p><strong>Dấu hiệu:</strong> ' + escapeHtml(st.signal) + '</p>';
        html += '<p><strong>Mẹo chọn đáp án:</strong> ' + escapeHtml(st.tip) + '</p></div>';
      }
      html += '</div>';
    } else if (w.type === 'story-5-axes') {
      html += '<h2 class="widget-heading">Sơ đồ 5 trục phân tích Văn bản Truyện</h2>';
      html += '<div class="two-col-grid">';
      for (var a = 0; a < w.axes.length; a++) {
        html += '<div class="schema-box"><h4>' + escapeHtml(w.axes[a].axis) + '</h4>';
        html += '<p>' + escapeHtml(w.axes[a].question) + '</p></div>';
      }
      html += '</div>';
    } else if (w.type === 'ki-6-subgenres') {
      html += '<h2 class="widget-heading">Phân loại 6 tiểu thể loại Kí: Tự sự vs Trữ tình</h2>';
      html += '<div class="two-col-grid">';
      html += '<div class="schema-box"><h4>Nhóm 1: Kí thiên về Tự sự (Ghi chép sự kiện)</h4>';
      for (var n = 0; n < w.narrativeGroup.length; n++) {
        html += '<p><strong>' + escapeHtml(w.narrativeGroup[n].name) + ':</strong> ' + escapeHtml(w.narrativeGroup[n].focus) + '</p>';
      }
      html += '</div>';
      html += '<div class="schema-box"><h4>Nhóm 2: Kí thiên về Trữ tình (Mạch cảm xúc cái tôi)</h4>';
      for (var l2 = 0; l2 < w.lyricGroup.length; l2++) {
        html += '<p><strong>' + escapeHtml(w.lyricGroup[l2].name) + ':</strong> ' + escapeHtml(w.lyricGroup[l2].focus) + '</p>';
      }
      html += '</div></div>';
    } else if (w.type === 'drama-matrix') {
      html += '<h2 class="widget-heading">Bảng so sánh các loại hình Sân khấu dân gian &amp; Kịch</h2>';
      html += '<div class="table-wrap"><table class="data-table"><thead><tr><th>Loại hình</th><th>Phân nhóm</th><th>Đặc trưng xung đột &amp; nhân vật</th></tr></thead><tbody>';
      for (var d = 0; d < w.rows.length; d++) {
        html += '<tr><td><strong>' + escapeHtml(w.rows[d].form) + '</strong></td><td>' + escapeHtml(w.rows[d].nature) + '</td><td>' + escapeHtml(w.rows[d].feature) + '</td></tr>';
      }
      html += '</tbody></table></div>';
    } else if (w.type === 'vietnamese-4-tabs') {
      html += '<h2 class="widget-heading">Kiến thức Tiếng Việt theo 4 trục chuẩn H-SCA</h2>';
      html += '<div class="vn-subtabs" role="tablist">';
      var activeTabObj = w.tabs[0];
      for (var vt = 0; vt < w.tabs.length; vt++) {
        var tb = w.tabs[vt];
        var isAct = tb.id === ui.vnSubTab;
        if (isAct) activeTabObj = tb;
        html += '<button type="button" class="vn-subtab-btn' + (isAct ? ' is-active' : '') + '" data-action="switch-vn-tab" data-vn-tab="' + escapeHtml(tb.id) + '">' + escapeHtml(tb.label) + '</button>';
      }
      html += '</div>';
      if (activeTabObj) {
        html += '<div class="two-col-grid">';
        for (var sec = 0; sec < activeTabObj.sections.length; sec++) {
          var sObj = activeTabObj.sections[sec];
          html += '<div class="schema-box"><h4>' + escapeHtml(sObj.heading) + '</h4><ul class="theory-bullets">';
          for (var it = 0; it < sObj.items.length; it++) {
            html += '<li>' + escapeHtml(sObj.items[it]) + '</li>';
          }
          html += '</ul></div>';
        }
        html += '</div>';
        if (activeTabObj.compareTable) {
          var ct = activeTabObj.compareTable;
          html += '<div class="widget-subtable-wrap">';
          html += '<h3 class="widget-heading" style="margin-top: 20px;">' + escapeHtml(ct.title) + '</h3>';
          html += '<div class="table-wrap"><table class="data-table"><thead><tr>';
          for (var ch = 0; ch < ct.headers.length; ch++) {
            html += '<th>' + escapeHtml(ct.headers[ch]) + '</th>';
          }
          html += '</tr></thead><tbody>';
          for (var cr = 0; cr < ct.rows.length; cr++) {
            html += '<tr>';
            for (var cc = 0; cc < ct.rows[cr].length; cc++) {
              html += '<td>' + (cc === 0 ? '<strong>' + escapeHtml(ct.rows[cr][cc]) + '</strong>' : escapeHtml(ct.rows[cr][cc])) + '</td>';
            }
            html += '</tr>';
          }
          html += '</tbody></table></div></div>';
        }
      }
    } else if (w.type === 'author-exam-hub') {
      html += '<h2 class="widget-heading">Hồ sơ 3 Tác gia văn học lớn (PEDA CĐ7)</h2>';
      html += '<div class="two-col-grid" style="margin-bottom: 24px;">';
      for (var au = 0; au < w.authors.length; au++) {
        var auth = w.authors[au];
        html += '<div class="schema-box"><h4>' + escapeHtml(auth.name) + '</h4>';
        html += '<p><strong>Danh hiệu:</strong> ' + escapeHtml(auth.epithet) + '</p>';
        html += '<p><strong>Tác phẩm trọng tâm:</strong> ' + escapeHtml(auth.works) + '</p>';
        html += '<p><strong>Phong cách nghệ thuật:</strong> ' + escapeHtml(auth.style) + '</p></div>';
      }
      html += '</div>';
      html += '<h3 class="widget-heading">Chuyển nhanh vào Phòng thi thử H-SCA &amp; SPT</h3>';
      html += '<div class="two-col-grid">';
      for (var ex = 0; ex < w.examShortcuts.length; ex++) {
        var sh = w.examShortcuts[ex];
        html += '<div class="schema-box"><h4>' + escapeHtml(sh.title) + '</h4>';
        html += '<p>' + escapeHtml(sh.meta) + '</p>';
        html += '<button type="button" class="btn btn-primary btn-sm" style="margin-top: 8px;" data-action="launch-exam" data-test-id="' + escapeHtml(sh.testId) + '">Vào phòng thi đề này</button></div>';
      }
      html += '</div>';
    }

    html += '</section>';
    return html;
  }

  // =========================================================
  // RENDER VIEW: MODULE DETAIL (#view-study-detail)
  // =========================================================
  function stopPracticeTimer() {
    if (ui.timerIntervalId) {
      clearInterval(ui.timerIntervalId);
      ui.timerIntervalId = null;
    }
    ui.timerRunning = false;
  }

  function formatMmSs(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function renderHighlightedParagraph(text, pIdx, hlList) {
    if (!hlList || !hlList.length) return escapeHtml(text);
    var ranges = [];
    for (var i = 0; i < hlList.length; i++) {
      if (hlList[i].pIdx === pIdx) {
        ranges.push({ start: hlList[i].start, end: hlList[i].end, idx: i });
      }
    }
    if (!ranges.length) return escapeHtml(text);
    ranges.sort(function (a, b) { return a.start - b.start; });
    var merged = [];
    for (var r = 0; r < ranges.length; r++) {
      var cur = ranges[r];
      if (!merged.length || cur.start >= merged[merged.length - 1].end) {
        merged.push({ start: cur.start, end: cur.end, idList: [cur.idx] });
      } else {
        var last = merged[merged.length - 1];
        last.end = Math.max(last.end, cur.end);
        last.idList.push(cur.idx);
      }
    }
    var out = '';
    var cursor = 0;
    for (var m = 0; m < merged.length; m++) {
      var seg = merged[m];
      if (seg.start > cursor) out += escapeHtml(text.slice(cursor, seg.start));
      out += '<mark class="user-hl" title="Nhấp để bỏ tô sáng" data-hl-ids="' + seg.idList.join(',') + '">' + escapeHtml(text.slice(seg.start, seg.end)) + '</mark>';
      cursor = seg.end;
    }
    if (cursor < text.length) out += escapeHtml(text.slice(cursor));
    return out;
  }

  function renderTrapCompareCard(trap, modObj, includeJumpBtn) {
    var html = '<article class="trap-compare-card">';
    if (modObj) {
      html += '  <div class="detail-topbar" style="margin-bottom: 10px;"><span class="module-code" style="margin:0;">' + escapeHtml(modObj.code + ' · ' + modObj.title) + '</span>';
      if (includeJumpBtn) {
        html += '<button type="button" class="btn btn-outline btn-xs" data-action="open-module" data-module-id="' + escapeHtml(modObj.id) + '">Học chuyên đề</button>';
      }
      html += '</div>';
    }
    html += '  <h3 class="trap-title">' + escapeHtml(trap.title) + '</h3>';
    html += '  <div class="trap-compare-grid">';
    html += '    <div class="trap-col trap-col-danger">';
    html += '      <div class="trap-col-head">Bẫy đề thi hay gài</div>';
    html += '      <p class="trap-row"><span class="trap-label">Biểu hiện:</span> ' + escapeHtml(trap.symptom) + '</p>';
    html += '      <p class="trap-row"><span class="trap-label">Vì sao sai:</span> ' + escapeHtml(trap.whyWrong) + '</p>';
    html += '    </div>';
    html += '    <div class="trap-col trap-col-safe">';
    html += '      <div class="trap-col-head">Tư duy xử lý chuẩn H-SCA</div>';
    html += '      <p class="trap-row"><span class="trap-label">Quy tắc:</span> ' + escapeHtml(trap.fixRule) + '</p>';
    html += '      <p class="trap-row"><span class="trap-label">Ví dụ chuẩn:</span> ' + escapeHtml(trap.example) + '</p>';
    html += '    </div>';
    html += '  </div>';
    html += '</article>';
    return html;
  }

  function renderStudyDetail() {
    var root = $('study-detail-root');
    if (!root) return;
    var mod = getModuleById(ui.activeModuleId);
    if (!mod) return;

    var studyState = loadStudyState();
    var prog = getModuleProgress(mod, studyState);

    var html = '';
    html += '<div class="detail-topbar">';
    html += '  <button type="button" class="btn btn-outline btn-sm" data-action="back-to-study">Quay lại 8 Chuyên đề</button>';
    html += '  <span class="module-stats-text tabular">Tiến độ: <strong>' + prog.pct + '%</strong> · Thời gian mục tiêu: ' + mod.targetMinutes + ' phút</span>';
    html += '</div>';

    html += '<section class="detail-title-box">';
    html += '  <div class="detail-title-row">';
    html += '    <div><span class="module-code">' + escapeHtml(mod.code + ' · ' + mod.sourceSummary) + '</span><h1 class="detail-heading">' + escapeHtml(mod.title) + '</h1></div>';
    html += '    <span class="priority-badge' + (mod.priorityTier === 'high' ? ' is-high' : '') + '">' + escapeHtml(mod.priorityBadge) + '</span>';
    html += '  </div>';
    html += '  <p class="theory-summary" style="margin-bottom: 0;">' + escapeHtml(mod.description) + '</p>';
    html += '</section>';

    if (mod.id === 'cd1-tho' || mod.id === 'cd2-nghi-luan') html += window.HSCA_LOGIC.entry(mod.id === 'cd1-tho' ? 13 : 12, MODULES.indexOf(mod));
    else html += window.HSCA_SCOPE.entry(MODULES.indexOf(mod));

    if (window.HSCA_CLASSROOM) html += window.HSCA_CLASSROOM.moduleLink(MODULES.indexOf(mod), ui.fromSession);
    // 4 Sub-tabs
    html += '<nav class="study-subtabs" aria-label="Phần học trong chuyên đề">';
    var subTabs = [
      { id: 'theory', label: 'Lý thuyết & Sơ đồ' },
      { id: 'traps', label: 'Trap Radar (' + (mod.traps || []).length + ')' },
      { id: 'practice', label: 'Luyện nhanh (' + prog.qTotal + ' câu)' },
      { id: 'checklist', label: 'Checklist bài học (' + prog.chkDone + '/' + prog.chkTotal + ')' }
    ];
    for (var s = 0; s < subTabs.length; s++) {
      html += '<button type="button" class="study-subtab' + (ui.activeSubTab === subTabs[s].id ? ' is-active' : '') + '" data-action="switch-subtab" data-subtab="' + subTabs[s].id + '">' + escapeHtml(subTabs[s].label) + '</button>';
    }
    html += '</nav>';

    if (ui.activeSubTab === 'theory') {
      html += window.HSCA_TUTOR.miniLesson(mod.id);
      html += '<section class="theory-list">';
      for (var t = 0; t < mod.theoryCards.length; t++) {
        var card = mod.theoryCards[t];
        var done = Boolean(studyState.mastered[card.id]);
        html += '<details class="theory-accordion" open>';
        html += '  <summary class="theory-accordion-summary">';
        html += '    <span class="theory-item-title">' + escapeHtml(card.title) + '</span>';
        html += '    <span class="theory-status-chip' + (done ? ' is-done' : '') + '">' + (done ? 'Đã nắm vững' : 'Chưa tick') + '</span>';
        html += '  </summary>';
        html += '  <div class="theory-accordion-body">';
        html += '    <p class="theory-summary">' + escapeHtml(card.summary) + '</p>';
        html += '    <ul class="theory-bullets">';
        for (var b = 0; b < card.bullets.length; b++) {
          html += '<li>' + escapeHtml(card.bullets[b]) + '</li>';
        }
        html += '    </ul>';
        html += '    <div class="theory-accordion-foot">';
        html += '      <button type="button" class="mastery-toggle' + (done ? ' is-done' : '') + '" data-action="toggle-mastery" data-card-id="' + escapeHtml(card.id) + '">';
        html += done ? 'Đã nắm vững' : 'Đánh dấu đã nắm vững';
        html += '      </button>';
        html += '    </div>';
        html += '  </div>';
        html += '</details>';
      }
      html += '</section>';
      html += renderVisualWidget(mod);
    } else if (ui.activeSubTab === 'traps') {
      html += '<section class="trap-compare-list">';
      for (var tr = 0; tr < mod.traps.length; tr++) {
        html += renderTrapCompareCard(mod.traps[tr], null, false);
      }
      html += '</section>';
    } else if (ui.activeSubTab === 'practice') {
      html += renderPracticeTab(mod, studyState, prog);
    } else if (ui.activeSubTab === 'checklist') {
      html += '<section class="checklist-list"><h2 class="widget-heading">Checklist bài học tích hợp</h2><p>Nội dung dưới đây có sẵn trong web. Hoàn thành từng mục và đánh dấu để lưu tiến độ.</p>';
      (mod.localLessons || []).forEach(function (lesson) {
        html += '<div class="local-lesson-row"><label><input type="checkbox" data-action="toggle-checklist" data-chk-id="' + escapeHtml(lesson.id) + '"' + (studyState.checklists[lesson.id] ? ' checked' : '') + '> ' + escapeHtml(lesson.label) + '</label><button type="button" class="btn btn-outline btn-xs" data-action="switch-subtab" data-subtab="' + lesson.subTab + '">Mở bài học</button></div>';
      });
      html += '<details class="optional-materials"><summary>Học liệu nguồn tham khảo (tùy chọn)</summary>';
      for (var c = 0; c < mod.checklist.length; c++) {
        var chk = mod.checklist[c];
        var isChecked = Boolean(studyState.checklists[chk.id]);
        var savedUrl = typeof studyState.urls[chk.id] === 'string' ? studyState.urls[chk.id] : (chk.defaultUrl || '');
        html += '<div class="checklist-row">';
        html += '  <input type="checkbox" class="checklist-check" data-action="toggle-checklist" data-chk-id="' + escapeHtml(chk.id) + '"' + (isChecked ? ' checked' : '') + ' aria-label="' + escapeHtml(chk.label) + '">';
        html += '  <div><strong>' + escapeHtml(chk.label) + '</strong><div class="module-source-line">' + escapeHtml(chk.source) + '</div></div>';
        html += '  <input type="url" class="checklist-url-input" data-action="edit-chk-url" data-chk-id="' + escapeHtml(chk.id) + '" value="' + escapeHtml(savedUrl) + '" placeholder="Dán link Google Drive PDF của bạn...">';
        if (savedUrl && /^https?:\/\//i.test(savedUrl)) {
          html += '  <a class="btn btn-outline btn-xs" href="' + escapeHtml(savedUrl) + '" target="_blank" rel="noopener noreferrer">Mở Drive</a>';
        } else {
          html += '  <span class="questions-hint">Chưa có link</span>';
        }
        html += '</div>';
      }
      html += '</details></section>';
    }

    root.innerHTML = html;
  }

  function renderPracticeTab(mod, studyState, prog) {
    var practice = mod.practice;
    if (!practice) return '';
    var bank = practice.questions || [];
    var setCount = Math.ceil(bank.length / 10);
    var setIndex = ui.practiceSetByModule[mod.id] || 0;
    var setQuestions = bank.slice(setIndex * 10, (setIndex + 1) * 10);
    var passages = (practice.passages || []).filter(function (p) { return setQuestions.some(function (q) { return q.passageId === p.id; }); });
    var activePassage = passages[0];
    for (var i = 0; i < passages.length; i++) {
      if (passages[i].id === ui.activePassageId) {
        activePassage = passages[i];
        break;
      }
    }
    if (!activePassage) return '';

    var hlKey = mod.id + ':' + activePassage.id;
    var hlList = studyState.highlights[hlKey] || [];
    var ansMap = studyState.practiceAnswers[mod.id] || {};
    var isGraded = Boolean(ui.gradedModules[mod.id]);

    var html = '';
    html += '<div class="practice-bar">';
    html += '  <div><strong>' + escapeHtml(practice.title) + '</strong> <span class="questions-hint">· Tiến độ: ' + prog.qAnswered + '/' + prog.qTotal + ' câu (' + prog.qCorrect + ' đúng)</span></div>';
    html += '  <div class="test-actions">';
    html += '    <span class="timer-badge" id="study-timer-display">' + formatMmSs(ui.timerSecondsLeft) + '</span>';
    html += '    <button type="button" class="btn btn-outline btn-xs" data-action="toggle-practice-timer">' + (ui.timerRunning ? 'Tạm dừng' : 'Bắt đầu bấm giờ') + '</button>';
    html += '    <button type="button" class="btn btn-primary btn-xs" data-action="grade-practice">Tổng kết &amp; mở lời giải</button>';
    html += '    <button type="button" class="btn btn-ghost btn-xs" data-action="reset-practice">Làm lại</button>';
    html += '  </div>';
    html += '</div>';

    if (setCount > 1) {
      html += '<div class="practice-passage-tabs" role="group" aria-label="Chọn bộ luyện nhanh">';
      for (var si = 0; si < setCount; si++) html += '<button type="button" class="filter-pill' + (si === setIndex ? ' is-active' : '') + '" data-action="pick-practice-set" data-set="' + si + '">Bộ ' + (si + 1) + ' · ' + Math.min(10, bank.length - si * 10) + ' câu</button>';
      html += '</div>';
    }
    if (passages.length > 1) {
      html += '<div class="practice-passage-tabs" role="tablist">';
      for (var p = 0; p < passages.length; p++) {
        var ps = passages[p];
        html += '<button type="button" class="filter-pill' + (ps.id === activePassage.id ? ' is-active' : '') + '" data-action="pick-practice-passage" data-passage-id="' + escapeHtml(ps.id) + '">' + escapeHtml(ps.title.split('—')[0].trim()) + '</button>';
      }
      html += '</div>';
    }

    html += '<div class="practice-split">';
    // Left: Passage with highlighting
    html += '<article class="practice-passage-card">';
    html += '  <div class="practice-hl-bar">';
    html += '    <span>Bôi đen câu chữ bất kỳ để <strong>Tô sáng</strong> (nhấp lại phần vàng để bỏ).</span>';
    if (hlList.length) {
      html += '  <button type="button" class="btn btn-ghost btn-xs" data-action="clear-study-hl" data-hl-key="' + escapeHtml(hlKey) + '">Xóa tô sáng (' + hlList.length + ')</button>';
    }
    html += '  </div>';
    html += '  <h2 class="practice-passage-title">' + escapeHtml(activePassage.title) + '</h2>';
    html += '  <p class="practice-passage-source">' + escapeHtml(activePassage.source) + '</p>';
    if (activePassage.references) html += '<div class="bank-links">' + window.HSCA_TUTOR.links(activePassage.references) + '</div>';
    html += '  <div class="practice-passage-text" id="study-passage-body" data-hl-key="' + escapeHtml(hlKey) + '">';
    for (var paraIdx = 0; paraIdx < activePassage.paragraphs.length; paraIdx++) {
      html += '<p data-p-idx="' + paraIdx + '">' + renderHighlightedParagraph(activePassage.paragraphs[paraIdx], paraIdx, hlList) + '</p>';
    }
    if (activePassage.figure) {
      html += '<figure class="passage-figure">';
      html += '  <button type="button" class="figure-zoom-btn" data-action="open-study-lightbox" data-src="' + escapeHtml(activePassage.figure.src) + '" data-alt="' + escapeHtml(activePassage.figure.alt) + '" data-caption="' + escapeHtml(activePassage.figure.caption) + '">';
      html += '    <img src="' + escapeHtml(activePassage.figure.src) + '" alt="' + escapeHtml(activePassage.figure.alt) + '">';
      html += '    <span class="figure-zoom-hint">Nhấp vào hình để phóng to</span>';
      html += '  </button>';
      html += '  <figcaption class="passage-figure-caption">' + escapeHtml(activePassage.figure.caption) + '</figcaption>';
      html += '</figure>';
    }
    html += '  </div>';
    html += '</article>';

    // Right: Questions (filter by passage if >1 passage, or show all linked)
    html += '<div class="practice-questions-col">';
    var allQs = setQuestions;
    var filteredQs = passages.length > 1
      ? allQs.filter(function (q) { return q.passageId === activePassage.id; })
      : allQs;
    if (!filteredQs.length) filteredQs = allQs;

    for (var qi = 0; qi < filteredQs.length; qi++) {
      var q = filteredQs[qi];
      var picked = ansMap[q.id] || null;
      var showAnswer = Boolean(picked);
      var cardCls = 'practice-q-card';
      if (showAnswer) {
        cardCls += picked === q.answer ? ' is-correct' : ' is-wrong';
      }

      html += '<article class="' + cardCls + '">';
      html += '  <div class="question-card-head"><span class="question-num">Câu ' + q.id + '</span><span class="level-chip">' + escapeHtml(q.level || 'Luyện tập') + '</span></div>';
      html += '  <p class="question-prompt">' + escapeHtml(q.prompt) + '</p>';
      var keys = ['A', 'B', 'C', 'D'];
      for (var ok = 0; ok < keys.length; ok++) {
        var optKey = keys[ok];
        var cls = 'practice-opt-btn';
        if (picked === optKey) cls += ' is-selected';
        if (showAnswer) {
          if (picked === optKey && optKey === q.answer) cls += ' is-right-ans';
          else if (picked === optKey && optKey !== q.answer) cls += ' is-wrong-ans';
        }
        html += '<button type="button" class="' + cls + '" data-action="answer-practice-q" data-q-id="' + q.id + '" data-opt="' + optKey + '"' + (picked ? ' disabled' : '') + '>';
        html += '  <span class="option-key">' + optKey + '</span><span>' + escapeHtml(q.options[optKey]) + '</span>';
        html += '</button>';
      }

      if (picked) {
        html += '<p class="practice-instant-result" role="status"><strong>' + (picked === q.answer ? 'Đúng' : 'Sai') + '</strong></p>';
        html += '<details class="practice-feedback"' + (isGraded ? ' open' : '') + '><summary>Xem lời giải &amp; phân tích bẫy</summary>';
        html += '<p><strong>Đáp án ' + escapeHtml(q.answer) + ':</strong> ' + escapeHtml(q.explanation) + '</p>';
        if (q.distractorNote) html += '<p><strong>Phân tích phương án nhiễu:</strong> ' + escapeHtml(q.distractorNote) + '</p>';
        html += '</details>';
      }
      html += '</article>';
    }
    html += '</div>';
    html += '</div>';
    return html;
  }

  // =========================================================
  // SELECTION HIGHLIGHT & MODULE NAVIGATION HELPERS
  // =========================================================
  function getSelectionOffsetsWithinParagraph(pEl) {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return null;
    var range = sel.getRangeAt(0);
    if (!pEl.contains(range.startContainer) || !pEl.contains(range.endContainer)) return null;

    var preStart = document.createRange();
    preStart.selectNodeContents(pEl);
    preStart.setEnd(range.startContainer, range.startOffset);
    var start = preStart.toString().length;

    var preEnd = document.createRange();
    preEnd.selectNodeContents(pEl);
    preEnd.setEnd(range.endContainer, range.endOffset);
    var end = preEnd.toString().length;

    if (end <= start) return null;
    var rect = range.getBoundingClientRect();
    return { start: start, end: end, rect: rect };
  }

  function hideStudyFloatBtn() {
    var btn = $('study-floating-highlight-btn');
    if (btn) btn.hidden = true;
    ui.pendingSelection = null;
  }

  function openModule(modId, subTab, fromSession) {
    var mod = getModuleById(modId);
    if (!mod) return;
    stopPracticeTimer();
    ui.activeModuleId = mod.id;
    ui.fromSession = fromSession || '';
    ui.activeSubTab = subTab || 'theory';
    ui.activePassageId = mod.practice && mod.practice.passages && mod.practice.passages[0] ? mod.practice.passages[0].id : null;
    ui.timerSecondsLeft = (mod.practice ? mod.practice.targetMinutes : mod.targetMinutes || 10) * 60;
    hideStudyFloatBtn();
    renderStudyDetail();
    if (window.HSCA_APP) window.HSCA_APP.switchView('study-detail');
  }

  // =========================================================
  // EVENTS BINDING
  // =========================================================
  function bindStudyEvents() {
    var navStudy = $('nav-tab-study');
    if (navStudy) {
      navStudy.addEventListener('click', function () {
        stopPracticeTimer();
        renderStudyHome();
        if (window.HSCA_APP) window.HSCA_APP.switchView('study');
      });
    }

    window.addEventListener('hsca:attempt-saved', function () {
      if ($('view-study') && !$('view-study').hidden) renderStudyHome();
    });

    // View Study Home delegation
    var studyHomeRoot = $('study-home-root');
    if (studyHomeRoot) {
      studyHomeRoot.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        if (action === 'open-module') {
          openModule(btn.getAttribute('data-module-id'));
        } else if (action === 'study-filter') {
          ui.filterMode = btn.getAttribute('data-filter') || 'all';
          renderStudyHome();
        }
      });

      studyHomeRoot.addEventListener('input', function (e) {
        if (e.target && e.target.id === 'study-search-input') {
          ui.searchQuery = e.target.value;
          var gridWrap = $('study-module-grid-wrap');
          if (gridWrap) {
            gridWrap.innerHTML = buildStudyGridHtml(loadStudyState());
          }
        }
      });
    }

    // View Study Detail delegation
    var detailRoot = $('study-detail-root');
    if (detailRoot) {
      detailRoot.addEventListener('click', function (e) {
        // Handle removing existing highlight mark click
        var markEl = e.target.closest('mark.user-hl');
        if (markEl && detailRoot.contains(markEl)) {
          var bodyEl = $('study-passage-body');
          var hlKey = bodyEl ? bodyEl.getAttribute('data-hl-key') : '';
          var ids = (markEl.getAttribute('data-hl-ids') || '').split(',').map(function (n) { return parseInt(n, 10); }).filter(function (n) { return !isNaN(n); });
          if (hlKey && ids.length) {
            var st = loadStudyState();
            var list = st.highlights[hlKey] || [];
            st.highlights[hlKey] = list.filter(function (_, idx) { return ids.indexOf(idx) === -1; });
            saveStudyState(st);
            renderStudyDetail();
          }
          return;
        }

        var btn = e.target.closest('button[data-action]');
        if (!btn) return;
        var action = btn.getAttribute('data-action');
        var mod = getModuleById(ui.activeModuleId);
        if (!mod) return;

        if (action === 'back-to-study') {
          stopPracticeTimer();
          renderStudyHome();
          if (window.HSCA_APP) window.HSCA_APP.switchView('study');
        } else if (action === 'switch-subtab') {
          ui.activeSubTab = btn.getAttribute('data-subtab') || 'theory';
          if (ui.activeSubTab !== 'practice') stopPracticeTimer();
          hideStudyFloatBtn();
          renderStudyDetail();
        } else if (action === 'toggle-mastery') {
          var stM = loadStudyState();
          var cid = btn.getAttribute('data-card-id');
          stM.mastered[cid] = !stM.mastered[cid];
          saveStudyState(stM);
          renderStudyDetail();
        } else if (action === 'filter-forms') {
          ui.formsLevelFilter = btn.getAttribute('data-level') || 'all';
          renderStudyDetail();
        } else if (action === 'switch-vn-tab') {
          ui.vnSubTab = btn.getAttribute('data-vn-tab') || 'tu';
          renderStudyDetail();
        } else if (action === 'launch-exam') {
          var testId = btn.getAttribute('data-test-id');
          if (window.HSCA_APP && window.HSCA_APP.startTestById) {
            window.HSCA_APP.startTestById(testId);
          }
        } else if (action === 'pick-practice-set') {
          ui.practiceSetByModule[mod.id] = parseInt(btn.getAttribute('data-set'), 10) || 0;
          ui.activePassageId = null;
          renderStudyDetail();
        } else if (action === 'pick-practice-passage') {
          ui.activePassageId = btn.getAttribute('data-passage-id');
          hideStudyFloatBtn();
          renderStudyDetail();
        } else if (action === 'answer-practice-q') {
          var stA = loadStudyState();
          if (!stA.practiceAnswers[mod.id]) stA.practiceAnswers[mod.id] = {};
          var qId = btn.getAttribute('data-q-id');
          var opt = btn.getAttribute('data-opt');
          if (stA.practiceAnswers[mod.id][qId]) return;
          stA.practiceAnswers[mod.id][qId] = opt;
          saveStudyState(stA);
          if (window.HSCA_ANALYTICS) {
            var single = {}; single[qId] = opt;
            window.HSCA_ANALYTICS.syncPracticeResults(mod, single);
          }
          window.dispatchEvent(new CustomEvent('hsca:practice-graded', { detail: { moduleId: mod.id } }));
          var scrollY = window.scrollY;
          renderStudyDetail();
          window.scrollTo(0, scrollY);
        } else if (action === 'grade-practice') {
          ui.gradedModules[mod.id] = true;
          stopPracticeTimer();
          try {
            window.dispatchEvent(new CustomEvent('hsca:practice-graded', { detail: { moduleId: mod.id } }));
          } catch (eEvt) {}
          renderStudyDetail();
        } else if (action === 'reset-practice') {
          var stR = loadStudyState();
          stR.practiceAnswers[mod.id] = {};
          saveStudyState(stR);
          delete ui.gradedModules[mod.id];
          ui.timerSecondsLeft = (mod.practice ? mod.practice.targetMinutes : mod.targetMinutes || 10) * 60;
          stopPracticeTimer();
          renderStudyDetail();
        } else if (action === 'toggle-practice-timer') {
          if (ui.timerRunning) {
            stopPracticeTimer();
            renderStudyDetail();
          } else {
            ui.timerRunning = true;
            renderStudyDetail();
            ui.timerIntervalId = setInterval(function () {
              if (ui.timerSecondsLeft > 0) {
                ui.timerSecondsLeft -= 1;
                var el = $('study-timer-display');
                if (el) el.textContent = formatMmSs(ui.timerSecondsLeft);
              } else {
                stopPracticeTimer();
                renderStudyDetail();
              }
            }, 1000);
          }
        } else if (action === 'clear-study-hl') {
          var key = btn.getAttribute('data-hl-key');
          var stH = loadStudyState();
          delete stH.highlights[key];
          saveStudyState(stH);
          renderStudyDetail();
        } else if (action === 'open-study-lightbox') {
          if (window.HSCA_APP && window.HSCA_APP.openLightbox) {
            window.HSCA_APP.openLightbox(
              btn.getAttribute('data-src'),
              btn.getAttribute('data-alt'),
              btn.getAttribute('data-caption')
            );
          }
        }
      });

      detailRoot.addEventListener('change', function (e) {
        var el = e.target;
        if (!el) return;
        var action = el.getAttribute('data-action');
        if (action === 'toggle-checklist') {
          var stC = loadStudyState();
          stC.checklists[el.getAttribute('data-chk-id')] = Boolean(el.checked);
          saveStudyState(stC);
          renderStudyDetail();
        } else if (action === 'edit-chk-url') {
          var stU = loadStudyState();
          stU.urls[el.getAttribute('data-chk-id')] = el.value.trim();
          saveStudyState(stU);
          renderStudyDetail();
        }
      });

      // Selection popup inside study practice passage
      detailRoot.addEventListener('mouseup', function () {
        setTimeout(function () {
          var body = $('study-passage-body');
          var btn = $('study-floating-highlight-btn');
          if (!body || !btn) return;
          var sel = window.getSelection();
          if (!sel || sel.isCollapsed || !sel.rangeCount) {
            hideStudyFloatBtn();
            return;
          }
          var node = sel.getRangeAt(0).startContainer;
          var elNode = node.nodeType === 3 ? node.parentElement : node;
          var pEl = elNode ? elNode.closest('p[data-p-idx]') : null;
          if (!pEl || !body.contains(pEl)) {
            hideStudyFloatBtn();
            return;
          }
          var res = getSelectionOffsetsWithinParagraph(pEl);
          if (!res) {
            hideStudyFloatBtn();
            return;
          }
          ui.pendingSelection = {
            hlKey: body.getAttribute('data-hl-key'),
            pIdx: parseInt(pEl.getAttribute('data-p-idx'), 10),
            start: res.start,
            end: res.end
          };
          btn.style.left = Math.min(window.innerWidth - 150, Math.max(12, res.rect.left + res.rect.width / 2 - 60)) + 'px';
          btn.style.top = Math.max(12, res.rect.top - 42) + 'px';
          btn.hidden = false;
        }, 10);
      });
    }

    var floatBtn = $('study-floating-highlight-btn');
    if (floatBtn) {
      floatBtn.addEventListener('click', function () {
        if (!ui.pendingSelection) return;
        var ps = ui.pendingSelection;
        var st = loadStudyState();
        if (!st.highlights[ps.hlKey]) st.highlights[ps.hlKey] = [];
        st.highlights[ps.hlKey].push({ pIdx: ps.pIdx, start: ps.start, end: ps.end });
        saveStudyState(st);
        var sel = window.getSelection();
        if (sel) sel.removeAllRanges();
        hideStudyFloatBtn();
        renderStudyDetail();
      });
    }
  }

  window.HSCA_STUDY = {
    openModule: openModule,
    stopPracticeTimer: stopPracticeTimer,
    getModules: function () { return MODULES; },
    loadStudyState: loadStudyState,
    getModuleProgress: getModuleProgress,
    renderTrapCompareCard: renderTrapCompareCard,
    foldVietnamese: foldVietnamese,
    refreshStudyViews: function () {
      if ($('view-study') && !$('view-study').hidden) renderStudyHome();
      if ($('view-study-detail') && !$('view-study-detail').hidden) renderStudyDetail();
    }
  };

  bindStudyEvents();
})();
