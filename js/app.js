(function () {
  'use strict';

  var TESTS = Array.isArray(window.HSCA_TESTS) ? window.HSCA_TESTS : [];

  var STORAGE_KEYS = {
    theme: 'hsca_theme',
    fontSize: 'hsca_font_size',
    history: 'hsca_history_v1',
    essayDrafts: 'hsca_essay_drafts_v1',
    essayRubric: 'hsca_essay_rubric_v1',
    draftPrefix: 'hsca_draft_v1_'
  };

  var state = {
    currentView: 'home', // 'home' | 'exam' | 'result' | 'essay' | 'study' | 'study-detail' | 'radar'
    selectedModeByTest: {}, // { testId: 'reading' | 'full90' }
    selectedMinutesByTest: {},
    activeTestId: null,
    activePassageId: null,
    draft: null,
    timerId: null,
    lastAttempt: null,
    reviewFilter: 'all',
    fontSize: 18,
    lightboxZoom: 1,
    pendingSelection: null,
    // Essay Studio state
    essaySubtab: 'studio', // 'studio' | 'outlines' | 'samples' | 'revisions'
    essayScenario: 'scenarioA',
    selectedPromptBySlot: {
      scenarioA_c1: 'essay-1',
      scenarioA_c2: 'essay-2',
      scenarioB_c1: 'spt2025-essay-1',
      scenarioB_c2: 'spt2025-essay-2'
    },
    selectedOutlineBySlot: {
      scenarioA_c1: 'k3l',
      scenarioA_c2: 'nlxh-4truc',
      scenarioB_c1: 'nlxh-200',
      scenarioB_c2: 'nlvh-dang1'
    },
    outlineOpenBySlot: {},
    customPracticePrompt: null,
    writingAttempt: null,
    outlineFilters: { center: 'all', length: 'all', type: 'all', query: '' },
    sampleFilters: { center: 'all', length: 'all', type: 'all', query: '' },
    essayTimers: {
      c1: { defaultSec: 1200, leftSec: 1200, running: false, intervalId: null },
      c2: { defaultSec: 2400, leftSec: 2400, running: false, intervalId: null }
    }
  };

  // DOM helpers
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDuration(totalSeconds) {
    var s = Math.max(0, Math.floor(totalSeconds || 0));
    var mins = Math.floor(s / 60);
    var secs = s % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function formatDateTime(isoString) {
    try {
      var d = new Date(isoString);
      return new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(d);
    } catch (e) {
      return isoString || '';
    }
  }

  function formatScore10(correctCount, totalQuestions) {
    var score = (correctCount / (totalQuestions || 20)) * 10;
    return score.toFixed(1).replace('.', ',');
  }

  function getDiagnosticLevel(correctCount, totalQuestions) {
    var total = totalQuestions || 20;
    var ratio = correctCount / total;
    if (ratio < 0.6) {
      return {
        code: 'A',
        label: 'Mức A',
        description: 'Cần củng cố nền tảng thể loại và kỹ năng đọc lọc thông tin.'
      };
    }
    if (ratio < 0.8) {
      return {
        code: 'B',
        label: 'Mức B',
        description: 'Đã có nền, cần rèn thêm câu suy luận hàm ý, mục đích viết và ngữ liệu thơ.'
      };
    }
    return {
      code: 'C',
      label: 'Mức C',
      description: 'Nền đọc hiểu vững, tập trung rút ngắn thời gian dưới 25 phút và dồn lực cho tự luận.'
    };
  }

  function getTestById(testId) {
    for (var i = 0; i < TESTS.length; i++) {
      if (TESTS[i].id === testId) {
        return state.draft && state.draft.testId === testId ? versionForRecord(TESTS[i], state.draft) : TESTS[i];
      }
    }
    var legacy = window.HSCA_LEGACY_TESTS || [];
    for (var j = 0; j < legacy.length; j++) if (legacy[j].id === testId) return legacy[j];
    return null;
  }

  // Đề 02 trước đây dùng hình vẽ theo độ cao. Giữ cả hình và khóa chấm của lượt cũ.
  function versionForRecord(test, record) {
    if (!test || test.diagramVersion !== 2 || !record || record.diagramVersion === 2) return test;
    var previous = window.HSCA_LEGACY_TESTS.find(t => t.id === 'spt-2025-legacy-10');
    var oldImage = previous.passages[1].blocks.find(b => b.type === 'figure');
    return { ...test, diagramVersion: 1, title: test.title + ' (hình cũ)',
      questions: test.questions.map(q => q.id === 9 ? { ...previous.questions[6], id:9 } : q),
      passages: test.passages.map(p => p.id !== 'nl2' ? p :
        { ...p, blocks: p.blocks.map(b => b.type === 'figure' ? oldImage : b) })
    };
  }

  function attemptTest(attempt) {
    return versionForRecord(getTestById(attempt.testId), attempt);
  }

  // Storage helpers
  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function getDraft(testId) {
    return readJson(STORAGE_KEYS.draftPrefix + testId, null);
  }

  function saveDraft() {
    if (!state.draft || !state.activeTestId) return;
    writeJson(STORAGE_KEYS.draftPrefix + state.activeTestId, state.draft);
  }

  function clearDraft(testId) {
    try {
      localStorage.removeItem(STORAGE_KEYS.draftPrefix + testId);
    } catch (e) {}
  }

  function getHistory() {
    var list = readJson(STORAGE_KEYS.history, []);
    return Array.isArray(list) ? list : [];
  }

  function saveAttemptToHistory(attempt) {
    var list = getHistory();
    list.unshift(attempt);
    if (list.length > 50) list = list.slice(0, 50);
    writeJson(STORAGE_KEYS.history, list);
  }

  function getLatestAttemptForTest(testId) {
    var list = getHistory();
    for (var i = 0; i < list.length; i++) {
      if (list[i].testId === testId) return list[i];
    }
    return null;
  }

  // Theme management
  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch (e) {}
    var nextTheme = theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối';
    ['btn-theme-main', 'btn-theme-exam'].forEach(function (id) {
      $(id).setAttribute('title', nextTheme);
      $(id).setAttribute('aria-label', nextTheme);
    });
  }

  function toggleTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  }

  // Scale the interface without overwriting the exam passage preference.
  function setupDisplaySize() {
    var key = 'van-display-size-v1';
    var base = 18, size = base;
    var smaller = $('display-smaller'), larger = $('display-larger'), reset = $('display-reset');
    function apply(value, persist) {
      size = Math.max(16, Math.min(22, value));
      document.documentElement.style.setProperty('--ui-size', (size / 16 * 100) + '%');
      reset.textContent = String(size);
      reset.setAttribute('aria-label', 'Cỡ chữ ' + size + '. Đặt lại về ' + base);
      smaller.disabled = size <= 16;
      larger.disabled = size >= 22;
      if (persist) try { localStorage.setItem(key, String(size)); } catch (_) {}
    }
    try {
      var stored = Number(localStorage.getItem(key));
      if (Number.isInteger(stored) && stored >= 16 && stored <= 22) size = stored;
    } catch (_) {}
    apply(size, false);
    smaller.addEventListener('click', function () { apply(size - 1, true); });
    larger.addEventListener('click', function () { apply(size + 1, true); });
    reset.addEventListener('click', function () { apply(base, true); });
  }

  // Font size management
  function applyFontSize(px) {
    var clamped = Math.min(22, Math.max(15, px));
    state.fontSize = clamped;
    document.documentElement.style.setProperty('--passage-size', clamped + 'px');
    var resetBtn = $('btn-font-reset');
    if (resetBtn) resetBtn.textContent = clamped + 'px';
    try {
      localStorage.setItem(STORAGE_KEYS.fontSize, String(clamped));
    } catch (e) {}
  }

  // View Switching
  function switchView(viewName) {
    if (state.currentView === 'logic' && viewName !== 'logic' && window.HSCA_LOGIC.isLink(window.location?.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (state.currentView === 'plan' && viewName !== 'plan' && window.HSCA_CLASSROOM?.isLink(window.location?.hash)) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    state.currentView = viewName;
    var isExam = viewName === 'exam';
    $('main-header').hidden = isExam;
    $('view-tutor').hidden = viewName !== 'tutor';
    $('view-logic').hidden = viewName !== 'logic';
    $('view-home').hidden = viewName !== 'home';
    $('view-exam').hidden = viewName !== 'exam';
    $('view-result').hidden = viewName !== 'result';
    $('view-essay').hidden = viewName !== 'essay';
    if ($('view-study')) $('view-study').hidden = viewName !== 'study';
    if ($('view-study-detail')) $('view-study-detail').hidden = viewName !== 'study-detail';
    if ($('view-radar')) $('view-radar').hidden = viewName !== 'radar';
    if ($('view-plan')) $('view-plan').hidden = viewName !== 'plan';

    var activeTabKey = viewName === 'study-detail' || viewName === 'logic' ? 'study' : (viewName === 'tutor' || viewName === 'result' ? 'home' : viewName);
    var tabs = document.querySelectorAll('.nav-tab');
    for (var i = 0; i < tabs.length; i++) {
      var navTarget = tabs[i].getAttribute('data-nav');
      tabs[i].classList.toggle('is-active', navTarget === activeTabKey);
      tabs[i].setAttribute('aria-current', navTarget === activeTabKey ? 'page' : 'false');
    }

    if (!isExam) {
      stopTimer();
      hideFloatingHighlightBtn();
    }
    if (viewName !== 'essay') {
      stopAllEssayTimers();
    }
    if (viewName !== 'study-detail' && window.HSCA_STUDY && typeof window.HSCA_STUDY.stopPracticeTimer === 'function') {
      window.HSCA_STUDY.stopPracticeTimer();
    }
    if (viewName === 'home') window.HSCA_BANK.alignMenu();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // =========================================================
  // HOME VIEW
  // =========================================================
  function renderHome() {
    window.HSCA_BANK.render({ state, getDraft, getHistory, formatDuration });
    renderHistoryPanel();
  }

  function renderHistoryPanel() {
    var panel = $('history-panel');
    var clearBtn = $('btn-clear-history');
    var history = getHistory();

    if (!history.length) {
      clearBtn.hidden = true;
      panel.innerHTML = '<p class="empty-state">Chưa có lượt làm bài nào được lưu. Hoàn thành bài thi để xem điểm số, phân tích thể loại và chẩn đoán mức xuất phát.</p>';
      return;
    }

    clearBtn.hidden = false;
    var html = '<div class="table-wrap"><table class="history-table"><thead><tr>';
    html += '<th>Thời điểm nộp</th><th>Đề thi</th><th>Số câu Đọc hiểu đúng</th><th>Điểm Đọc hiểu (/10)</th><th>Thời gian làm</th><th>Mức xuất phát</th><th>Thao tác</th>';
    html += '</tr></thead><tbody>';

    for (var i = 0; i < history.length; i++) {
      var item = history[i];
      var lvl = getDiagnosticLevel(item.correctCount, item.totalQuestions);
      html += '<tr>';
      html += '<td>' + escapeHtml(formatDateTime(item.submittedAt)) + '</td>';
      html += '<td>' + escapeHtml(item.testTitle) + '</td>';
      html += '<td class="tabular"><strong>' + item.correctCount + '/' + item.totalQuestions + '</strong></td>';
      html += '<td class="tabular">' + formatScore10(item.correctCount, item.totalQuestions) + '</td>';
      html += '<td class="tabular">' + formatDuration(item.elapsedSeconds) + '</td>';
      html += '<td><span class="level-tag level-' + lvl.code + '">' + escapeHtml(lvl.label) + '</span></td>';
      html += '<td><button type="button" class="btn btn-outline btn-xs" data-action="open-history-attempt" data-attempt-id="' + escapeHtml(item.attemptId) + '">Xem lại</button></td>';
      html += '</tr>';
    }

    html += '</tbody></table></div>';
    panel.innerHTML = html;
  }

  // =========================================================
  // EXAM LOGIC (SPLIT-SCREEN + FULL 90' MODE)
  // =========================================================
  function startNewTest(testId, overrideMode, previousDraft) {
    var test = getTestById(testId);
    if (!test) return;

    var hasEssays = Array.isArray(test.essays) && test.essays.length >= 2;
    var settings = window.HSCA_BANK.settings(test, state, previousDraft);
    var mode = overrideMode || settings.mode;
    if (mode === 'full90' && !hasEssays) mode = 'reading';

    var mins = mode === 'full90' ? 90 : settings.mins;

    state.activeTestId = test.id;
    state.activePassageId = test.passages[0].id;
    state.draft = {
      testId: test.id,
      dataVersion: 2,
      diagramVersion: test.diagramVersion,
      mode: mode,
      activePart: 'reading',
      durationSeconds: mins > 0 ? mins * 60 : 0,
      elapsedSeconds: 0,
      activePassageId: test.passages[0].id,
      answers: {},
      firstAnswers: {},
      flagged: {},
      highlights: {}, // { nl1: [ { blockIdx, start, end } ], ... }
      essays: {}
    };
    saveDraft();
    openExamView(test);
  }

  function resumeTest(testId) {
    var test = getTestById(testId);
    var draft = getDraft(testId);
    if (!test || !draft) {
      startNewTest(testId);
      return;
    }
    if (!draft.mode) draft.mode = 'reading';
    if (!draft.activePart) draft.activePart = 'reading';
    if (!draft.essays) draft.essays = {};
    state.activeTestId = test.id;
    state.draft = draft;
    test = versionForRecord(test, draft);
    state.activePassageId = draft.activePassageId || test.passages[0].id;
    openExamView(test);
  }

  function switchExamPart(part) {
    if (!state.draft) return;
    var targetPart = part === 'essay' && state.draft.mode === 'full90' ? 'essay' : 'reading';
    state.draft.activePart = targetPart;
    saveDraft();

    var isEssayPart = targetPart === 'essay';
    var examWs = $('exam-workspace');
    var mobileBar = document.querySelector('#view-exam .mobile-pane-bar');
    var essayWs = $('exam-essay-workspace');
    var btnR = $('btn-part-reading');
    var btnE = $('btn-part-essay');

    if (examWs) examWs.hidden = isEssayPart;
    if (mobileBar) mobileBar.hidden = isEssayPart;
    if (essayWs) essayWs.hidden = !isEssayPart;

    if (btnR && btnE) {
      btnR.className = 'btn btn-sm ' + (isEssayPart ? 'btn-outline' : 'btn-primary');
      btnE.className = 'btn btn-sm ' + (isEssayPart ? 'btn-primary' : 'btn-outline');
    }

    if (isEssayPart) {
      hideFloatingHighlightBtn();
      renderExamEssayWorkspace(getTestById(state.activeTestId));
    }
  }

  function renderExamEssayWorkspace(test) {
    var container = $('exam-essay-workspace');
    if (!container || !test || !state.draft) return;
    var essays = test.essays || [];
    if (!essays.length) {
      container.innerHTML = '<div class="wrap"><p class="empty-state">Đề này không có câu Tự luận.</p></div>';
      return;
    }

    var html = '<div class="wrap exam-essay-inner">';
    html += '<div class="exam-essay-head">';
    html += '  <div><h2 class="section-title">Phần II: Thực hành viết Tự luận (Thời gian khuyến nghị: 60 phút)</h2><p class="questions-hint">Bài viết được tự động lưu nháp trong bài thi và đồng bộ sang Phòng viết Tự luận để bạn dùng bảng kiểm thang 2,0 và 4,0 tự chấm điểm sau khi nộp bài.</p></div>';
    html += '  <button type="button" class="btn btn-outline btn-sm" id="btn-back-to-reading">Quay lại Phần I: Đọc hiểu</button>';
    html += '</div>';

    for (var i = 0; i < essays.length; i++) {
      var essay = essays[i];
      var slotKey = i === 0 ? 'c1' : 'c2';
      var saved = (state.draft.essays && state.draft.essays[essay.id]) || '';
      var wc = countWords(saved);
      var targetRange = essay.targetRange || (slotKey === 'c1' ? [180, 250] : [550, 650]);
      var wcState = getEssayWordCountState(wc, slotKey, targetRange);
      var rangeHint = 'Mục tiêu: ' + targetRange[0] + '–' + targetRange[1] + ' chữ';

      html += '<article class="essay-card" data-exam-essay-id="' + escapeHtml(essay.id) + '" data-slot="' + slotKey + '">';
      html += '  <div class="essay-card-head">';
      html += '    <span class="passage-genre-tag">' + escapeHtml(essay.label + ' · ' + essay.typeLabel) + '</span>';
      html += '    <span class="passage-range-tag">' + rangeHint + '</span>';
      html += '  </div>';
      html += '  <p class="essay-prompt">' + escapeHtml(essay.prompt) + '</p>';
      if (essay.referenceText) html += '<details class="essay-outline-box" open><summary>Ngữ liệu đề viết</summary><div class="essay-reference">' + escapeHtml(essay.referenceText) + '</div></details>';
      html += '  <div class="essay-editor-bar">';
      html += '    <div class="word-counter-group">';
      html += '      <span class="word-count-badge ' + wcState.cls + '" id="exam-wc-badge-' + escapeHtml(essay.id) + '"><span id="exam-wc-val-' + escapeHtml(essay.id) + '">' + wc + '</span> chữ · ' + escapeHtml(wcState.label) + '</span>';
      html += '      <span class="questions-hint" id="exam-cc-val-' + escapeHtml(essay.id) + '">' + saved.length + ' ký tự</span>';
      html += '    </div>';
      html += '  </div>';
      html += '  <textarea class="essay-textarea exam-essay-textarea" data-exam-essay-id="' + escapeHtml(essay.id) + '" data-slot="' + slotKey + '" placeholder="Nhập bài làm ' + escapeHtml(essay.label) + ' của bạn tại đây...">' + escapeHtml(saved) + '</textarea>';
      html += '</article>';
    }
    html += '</div>';
    container.innerHTML = html;
  }

  function updatePacingBar() {
    var fullBar = $('exam-full90-bar');
    if (!fullBar || !state.draft || state.draft.mode !== 'full90') return;
    var elapsed = state.draft.elapsedSeconds || 0;
    // Stages: 0 (0-25m: 0..1499s), 1 (25-45m: 1500..2699s), 2 (45-85m: 2700..5099s), 3 (85-90m: >=5100s)
    var activeStage = 0;
    if (elapsed >= 5100) activeStage = 3;
    else if (elapsed >= 2700) activeStage = 2;
    else if (elapsed >= 1500) activeStage = 1;

    var stages = document.querySelectorAll('#exam-pacing-bar .pacing-stage');
    for (var i = 0; i < stages.length; i++) {
      var stIdx = parseInt(stages[i].getAttribute('data-stage'), 10);
      stages[i].classList.toggle('is-active', stIdx === activeStage);
      stages[i].classList.toggle('is-done', stIdx < activeStage);
    }
  }

  function openExamView(test) {
    var isFull90 = Boolean(state.draft && state.draft.mode === 'full90');
    $('exam-title-text').textContent = test.code + (isFull90 ? ' [Full 90\']' : '') + ': ' + test.title;
    if ($('exam-total-count')) $('exam-total-count').textContent = String(test.totalQuestions);
    if ($('mobile-total-count')) $('mobile-total-count').textContent = String(test.totalQuestions);
    if ($('navigator-title-text')) $('navigator-title-text').textContent = 'Bảng câu hỏi (1–' + test.totalQuestions + ')';

    var fullBar = $('exam-full90-bar');
    if (fullBar) fullBar.hidden = !isFull90;

    setMobilePane('passage');
    switchView('exam');
    switchExamPart(isFull90 && state.draft.activePart === 'essay' ? 'essay' : 'reading');
    renderPassageTabs(test);
    renderActivePassage(test);
    renderQuestionNavigator(test);
    renderActiveQuestions(test);
    updateExamProgress(test);
    updateTimerDisplay();
    startTimer();
  }

  function startTimer() {
    stopTimer();
    state.timerId = setInterval(function () {
      if (!state.draft || state.currentView !== 'exam') return;
      state.draft.elapsedSeconds += 1;
      saveDraft();
      updateTimerDisplay();

      if (state.draft.durationSeconds > 0 && state.draft.elapsedSeconds >= state.draft.durationSeconds) {
        stopTimer();
        submitCurrentExam(true);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    if (!state.draft) return;
    var badge = $('exam-timer');
    var txt = $('exam-timer-text');
    if (state.draft.durationSeconds > 0) {
      var remaining = Math.max(0, state.draft.durationSeconds - state.draft.elapsedSeconds);
      txt.textContent = formatDuration(remaining);
      badge.classList.toggle('is-warning', remaining <= 300);
    } else {
      txt.textContent = formatDuration(state.draft.elapsedSeconds);
      badge.classList.remove('is-warning');
    }
    updatePacingBar();
  }

  function setMobilePane(pane) {
    var ws = $('exam-workspace');
    if (ws) ws.setAttribute('data-mobile-pane', pane);
    var tabP = $('mobile-tab-passage');
    var tabQ = $('mobile-tab-questions');
    if (tabP && tabQ) {
      tabP.classList.toggle('is-active', pane === 'passage');
      tabP.setAttribute('aria-selected', pane === 'passage' ? 'true' : 'false');
      tabQ.classList.toggle('is-active', pane === 'questions');
      tabQ.setAttribute('aria-selected', pane === 'questions' ? 'true' : 'false');
    }
  }

  function renderPassageTabs(test) {
    var container = $('passage-tabs');
    var html = '';
    for (var i = 0; i < test.passages.length; i++) {
      var p = test.passages[i];
      var activeCls = p.id === state.activePassageId ? ' is-active' : '';
      html += '<button type="button" class="passage-tab' + activeCls + '" data-passage-id="' + escapeHtml(p.id) + '" role="tab" aria-selected="' + (p.id === state.activePassageId ? 'true' : 'false') + '">';
      html += '<span class="passage-long">' + escapeHtml(p.shortLabel) + '</span><span class="passage-mini">Câu ' + p.questionRange.join('–') + '</span>';
      html += '</button>';
    }
    container.innerHTML = html;
  }

  function getActivePassage(test) {
    for (var i = 0; i < test.passages.length; i++) {
      if (test.passages[i].id === state.activePassageId) return test.passages[i];
    }
    return test.passages[0];
  }

  function renderHighlightedText(text, blockIdx, passageHighlights) {
    var ranges = [];
    for (var i = 0; i < passageHighlights.length; i++) {
      var h = passageHighlights[i];
      if (h.blockIdx === blockIdx && h.end > h.start) {
        ranges.push({ idx: i, start: Math.max(0, h.start), end: Math.min(text.length, h.end) });
      }
    }
    if (!ranges.length) return escapeHtml(text);

    ranges.sort(function (a, b) {
      return a.start - b.start;
    });

    // Merge overlapping spans while tracking original indices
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
      if (seg.start > cursor) {
        out += escapeHtml(text.slice(cursor, seg.start));
      }
      out += '<mark class="user-hl" title="Nhấp để bỏ tô sáng" data-hl-ids="' + seg.idList.join(',') + '">' + escapeHtml(text.slice(seg.start, seg.end)) + '</mark>';
      cursor = seg.end;
    }
    if (cursor < text.length) {
      out += escapeHtml(text.slice(cursor));
    }
    return out;
  }

  function buildPassageBlocksHtml(passage, passageHighlights) {
    var hasStanzas = false;
    for (var k = 0; k < passage.blocks.length; k++) {
      if (passage.blocks[k].type === 'stanza') {
        hasStanzas = true;
        break;
      }
    }

    var html = hasStanzas ? '<div class="poem-stanzas">' : '';
    for (var i = 0; i < passage.blocks.length; i++) {
      var block = passage.blocks[i];
      if (block.type === 'paragraph') {
        html += '<p class="passage-paragraph" data-block-idx="' + i + '">';
        html += renderHighlightedText(block.text, i, passageHighlights);
        html += '</p>';
      } else if (block.type === 'stanza') {
        var stanzaText = block.lines.join('\n');
        html += '<p class="poem-stanza" data-block-idx="' + i + '" style="white-space: pre-line;">';
        html += renderHighlightedText(stanzaText, i, passageHighlights);
        html += '</p>';
      } else if (block.type === 'figure') {
        html += '<figure class="passage-figure" data-block-idx="' + i + '">';
        html += '  <button type="button" class="figure-zoom-btn" data-action="open-lightbox" data-src="' + escapeHtml(block.src) + '" data-alt="' + escapeHtml(block.alt) + '" data-caption="' + escapeHtml(block.caption) + '">';
        html += '    <img src="' + escapeHtml(block.src) + '" alt="' + escapeHtml(block.alt) + '" loading="eager">';
        html += '    <span class="figure-zoom-hint">Nhấp vào hình để phóng to</span>';
        html += '  </button>';
        html += '  <figcaption class="passage-figure-caption">' + escapeHtml(block.caption) + '</figcaption>';
        html += '</figure>';
      }
    }
    if (hasStanzas) html += '</div>';
    return html;
  }

  function renderActivePassage(test) {
    var passage = getActivePassage(test);
    var highlights = (state.draft && state.draft.highlights && state.draft.highlights[passage.id]) || [];

    $('passage-genre-tag').textContent = passage.category;
    $('passage-range-tag').textContent = 'Câu ' + passage.questionRange[0] + '–' + passage.questionRange[1];
    $('passage-instruction').textContent = passage.instruction;

    var titleEl = $('passage-work-title');
    if (passage.title) {
      titleEl.textContent = passage.title;
      titleEl.hidden = false;
    } else {
      titleEl.hidden = true;
    }

    $('passage-body').innerHTML = buildPassageBlocksHtml(passage, highlights);
    $('passage-source').textContent = passage.source || '';

    var clearHlBtn = $('btn-clear-highlights');
    $('highlight-count').textContent = String(highlights.length);
    clearHlBtn.hidden = highlights.length === 0;
  }

  function renderQuestionNavigator(test) {
    var nav = $('question-navigator');
    var activePassage = getActivePassage(test);
    var html = '';
    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      var isAnswered = Boolean(state.draft && state.draft.answers[q.id]);
      var isFlagged = Boolean(state.draft && state.draft.flagged[q.id]);
      var inPassage = q.passageId === activePassage.id;
      var cls = 'nav-q-btn';
      if (isAnswered) cls += ' is-answered';
      if (isFlagged) cls += ' is-flagged';
      if (inPassage) cls += ' is-in-passage';
      html += '<button type="button" class="' + cls + '" data-q-id="' + q.id + '" data-passage-id="' + escapeHtml(q.passageId) + '" title="Câu ' + q.id + '">';
      html += q.id;
      html += '</button>';
    }
    nav.innerHTML = html;
  }

  function renderActiveQuestions(test) {
    var passage = getActivePassage(test);
    $('questions-section-title').textContent = 'Câu hỏi ' + passage.label + ' (' + passage.category + ')';

    var listEl = $('question-list');
    var html = '';

    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      if (q.passageId !== passage.id) continue;

      var selected = state.draft && state.draft.answers[q.id];
      var flagged = Boolean(state.draft && state.draft.flagged[q.id]);

      html += '<article class="question-card" id="q-card-' + q.id + '" data-q-id="' + q.id + '">';
      html += '  <div class="question-card-head">';
      html += '    <span class="question-num">Câu ' + q.id + '</span>';
      html += '    <button type="button" class="flag-btn' + (flagged ? ' is-flagged' : '') + '" data-action="toggle-flag" data-q-id="' + q.id + '" aria-pressed="' + (flagged ? 'true' : 'false') + '">';
      html += flagged ? 'Đã gắn cờ' : 'Gắn cờ xem lại';
      html += '    </button>';
      html += '  </div>';
      html += '  <p class="question-prompt">' + escapeHtml(q.prompt) + '</p>';

      if (q.quote && q.quote.length) {
        html += '  <blockquote class="question-quote">';
        for (var lineIdx = 0; lineIdx < q.quote.length; lineIdx++) {
          html += escapeHtml(q.quote[lineIdx]) + (lineIdx < q.quote.length - 1 ? '<br>' : '');
        }
        html += '  </blockquote>';
      }

      html += '  <div class="option-list" role="radiogroup" aria-label="Phương án Câu ' + q.id + '">';
      var keys = ['A', 'B', 'C', 'D'];
      for (var k = 0; k < keys.length; k++) {
        var optKey = keys[k];
        var isSel = selected === optKey;
        html += '    <label class="option-item' + (isSel ? ' is-selected' : '') + '">';
        html += '      <input class="option-radio" type="radio" name="q_' + q.id + '" value="' + optKey + '"' + (isSel ? ' checked' : '') + ' data-q-id="' + q.id + '">';
        html += '      <span class="option-key">' + optKey + '</span>';
        html += '      <span class="option-text">' + escapeHtml(q.options[optKey]) + '</span>';
        html += '    </label>';
      }
      html += '  </div>';
      html += '</article>';
    }

    listEl.innerHTML = html;

    // Passage footer navigation buttons
    var idx = -1;
    for (var p = 0; p < test.passages.length; p++) {
      if (test.passages[p].id === passage.id) {
        idx = p;
        break;
      }
    }
    var prevBtn = $('btn-prev-passage');
    var nextBtn = $('btn-next-passage');
    prevBtn.disabled = idx <= 0;
    if (idx >= test.passages.length - 1) {
      nextBtn.textContent = 'Hoàn tất & Nộp bài';
      nextBtn.setAttribute('data-is-last', 'true');
    } else {
      nextBtn.textContent = 'Ngữ liệu tiếp theo';
      nextBtn.setAttribute('data-is-last', 'false');
    }
  }

  function updateExamProgress(test) {
    var answered = state.draft && state.draft.answers ? Object.keys(state.draft.answers).length : 0;
    $('exam-answered-count').textContent = String(answered);
    $('mobile-answered-count').textContent = String(answered);
  }

  function switchPassage(passageId, scrollTop) {
    var test = getTestById(state.activeTestId);
    if (!test) return;
    state.activePassageId = passageId;
    if (state.draft) {
      state.draft.activePassageId = passageId;
      saveDraft();
    }
    hideFloatingHighlightBtn();
    renderPassageTabs(test);
    renderActivePassage(test);
    renderQuestionNavigator(test);
    renderActiveQuestions(test);

    if (scrollTop !== false) {
      $('pane-passage').scrollTop = 0;
      $('pane-questions').scrollTop = 0;
    }
  }

  function jumpToQuestion(qId, passageId) {
    var test = getTestById(state.activeTestId);
    if (!test) return;

    if (passageId && passageId !== state.activePassageId) {
      switchPassage(passageId, false);
      $('pane-passage').scrollTop = 0;
    }

    setMobilePane('questions');

    setTimeout(function () {
      var card = $('q-card-' + qId);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
        card.classList.add('is-highlighted-scroll');
        setTimeout(function () {
          card.classList.remove('is-highlighted-scroll');
        }, 900);
      }
    }, 30);
  }

  // =========================================================
  // TEXT HIGHLIGHTING IN PASSAGE BODY
  // =========================================================
  function getOffsetInElement(rootEl, targetNode, targetOffset) {
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null);
    var offset = 0;
    var node;
    while ((node = walker.nextNode())) {
      if (node === targetNode) {
        return offset + targetOffset;
      }
      offset += node.nodeValue.length;
    }
    return offset;
  }

  function findBlockElement(node) {
    var cur = node && node.nodeType === 3 ? node.parentElement : node;
    while (cur && cur !== document.body) {
      if (cur.hasAttribute && cur.hasAttribute('data-block-idx')) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function capturePassageSelection() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;

    var range = sel.getRangeAt(0);
    var bodyEl = $('passage-body');
    if (!bodyEl || !bodyEl.contains(range.commonAncestorContainer)) return null;

    var startBlock = findBlockElement(range.startContainer);
    var endBlock = findBlockElement(range.endContainer);
    if (!startBlock || !endBlock) return null;

    var test = getTestById(state.activeTestId);
    var passage = test ? getActivePassage(test) : null;
    if (!passage) return null;

    var startIdx = parseInt(startBlock.getAttribute('data-block-idx'), 10);
    var endIdx = parseInt(endBlock.getAttribute('data-block-idx'), 10);
    if (isNaN(startIdx) || isNaN(endIdx)) return null;

    var segments = [];
    for (var bIdx = Math.min(startIdx, endIdx); bIdx <= Math.max(startIdx, endIdx); bIdx++) {
      var blockObj = passage.blocks[bIdx];
      if (!blockObj || blockObj.type === 'figure') continue;
      var blockEl = bodyEl.querySelector('[data-block-idx="' + bIdx + '"]');
      if (!blockEl) continue;

      var textLen = blockObj.type === 'stanza' ? blockObj.lines.join('\n').length : blockObj.text.length;
      var s = bIdx === startIdx ? getOffsetInElement(blockEl, range.startContainer, range.startOffset) : 0;
      var e = bIdx === endIdx ? getOffsetInElement(blockEl, range.endContainer, range.endOffset) : textLen;
      if (e > s) {
        segments.push({ blockIdx: bIdx, start: s, end: e });
      }
    }

    if (!segments.length) return null;
    return {
      passageId: passage.id,
      segments: segments,
      rect: range.getBoundingClientRect()
    };
  }

  function applyHighlightSegments(captured) {
    if (!captured || !state.draft) return;
    if (!state.draft.highlights) state.draft.highlights = {};
    var list = state.draft.highlights[captured.passageId] || [];
    for (var i = 0; i < captured.segments.length; i++) {
      list.push(captured.segments[i]);
    }
    state.draft.highlights[captured.passageId] = list;
    saveDraft();

    var sel = window.getSelection();
    if (sel) sel.removeAllRanges();
    hideFloatingHighlightBtn();

    var test = getTestById(state.activeTestId);
    if (test) renderActivePassage(test);
  }

  function hideFloatingHighlightBtn() {
    state.pendingSelection = null;
    var btn = $('floating-highlight-btn');
    if (btn) btn.hidden = true;
  }

  // =========================================================
  // SUBMIT & GRADING
  // =========================================================
  function openSubmitConfirmation() {
    var test = getTestById(state.activeTestId);
    if (!test || !state.draft) return;

    var answered = Object.keys(state.draft.answers).length;
    var unanswered = test.totalQuestions - answered;
    var flagged = Object.keys(state.draft.flagged).filter(function (k) {
      return state.draft.flagged[k];
    }).length;

    var msg = 'Bạn đã trả lời ' + answered + '/' + test.totalQuestions + ' câu Đọc hiểu';
    if (unanswered > 0) {
      msg += ' (còn ' + unanswered + ' câu chưa chọn đáp án)';
    }
    if (flagged > 0) {
      msg += ', đang gắn cờ xem lại ' + flagged + ' câu';
    }
    if (state.draft.mode === 'full90' && test.essays && test.essays.length) {
      var eDrafts = state.draft.essays || {};
      var c1Words = countWords(eDrafts[test.essays[0].id] || '');
      var c2Words = test.essays[1] ? countWords(eDrafts[test.essays[1].id] || '') : 0;
      msg += '. Phần Tự luận: Câu 1 (' + c1Words + ' chữ), Câu 2 (' + c2Words + ' chữ)';
    }
    msg += '. Bạn có chắc chắn muốn nộp bài và xem kết quả chẩn đoán ngay bây giờ?';

    $('submit-modal-summary').textContent = msg;
    $('submit-modal').hidden = false;
  }

  function submitCurrentExam(isAutoTimeout) {
    var test = getTestById(state.activeTestId);
    if (!test || !state.draft) return;

    stopTimer();
    $('submit-modal').hidden = true;

    var correctCount = 0;
    var breakdownMap = {};
    for (var p = 0; p < test.passages.length; p++) {
      var ps = test.passages[p];
      breakdownMap[ps.id] = {
        passageId: ps.id,
        category: ps.category,
        rangeText: 'Câu ' + ps.questionRange[0] + '–' + ps.questionRange[1],
        correct: 0,
        total: 0
      };
    }

    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      var userAns = state.draft.answers[q.id] || null;
      var isCorrect = userAns === q.answer;
      if (isCorrect) correctCount += 1;
      if (breakdownMap[q.passageId]) {
        breakdownMap[q.passageId].total += 1;
        if (isCorrect) breakdownMap[q.passageId].correct += 1;
      }
    }

    var essayWordCounts = {};
    if (state.draft.mode === 'full90' && state.draft.essays) {
      Object.entries(state.draft.essays).forEach(function (entry) { essayWordCounts[entry[0]] = countWords(entry[1]); });
    }

    var attempt = {
      diagramVersion: test.diagramVersion,
      attemptId: 'att_' + Date.now(),
      testId: test.id,
      testTitle: test.code + ': ' + test.title,
      mode: state.draft.mode || 'reading',
      submittedAt: new Date().toISOString(),
      elapsedSeconds: state.draft.elapsedSeconds,
      durationSeconds: state.draft.durationSeconds,
      timedOut: Boolean(isAutoTimeout),
      correctCount: correctCount,
      totalQuestions: test.totalQuestions,
      answers: Object.assign({}, state.draft.answers),
      firstAnswers: Object.assign({}, state.draft.firstAnswers),
      flagged: Object.assign({}, state.draft.flagged),
      essayWordCounts: essayWordCounts,
      essays: Object.assign({}, state.draft.essays || {}),
      breakdown: test.passages.map(function (ps) {
        return breakdownMap[ps.id];
      })
    };

    saveAttemptToHistory(attempt);
    clearDraft(test.id);
    state.draft = null;
    state.lastAttempt = attempt;
    state.reviewFilter = 'all';

    if (window.HSCA_ANALYTICS && typeof window.HSCA_ANALYTICS.syncExamAttempt === 'function') {
      try {
        window.HSCA_ANALYTICS.syncExamAttempt(test, attempt);
      } catch (errSync) {}
    }

    try {
      window.dispatchEvent(new CustomEvent('hsca:attempt-saved', { detail: attempt }));
    } catch (e) {
      // Ignore if CustomEvent is unavailable
    }

    renderResultView(attempt);
  }

  // =========================================================
  // RESULT & DIAGNOSTIC VIEW
  // =========================================================
  function attemptEssayId(attempt, essay) {
    return 'submitted-' + attempt.attemptId + '-' + essay.id;
  }

  function renderSubmittedWriting(test, attempt) {
    var section = $('res-writing-section');
    var essays = test.essays || [];
    section.hidden = attempt.mode !== 'full90' || !essays.length;
    if (section.hidden) return;

    var scores = readJson('hsca_essay_scores_v1', {});
    var revisions = window.HSCA_ESSAY_REVISIONS;
    $('res-writing-summary').innerHTML = essays.map(function (essay, index) {
      var text = (attempt.essays && attempt.essays[essay.id]) || '';
      var id = attemptEssayId(attempt, essay);
      var hasText = Boolean(text.trim());
      var saved = [scores[id], scores[essay.id]].find(function (item) {
        return hasText && item && item.text === text && Object.values(item.checked || {}).some(Boolean);
      });
      var grade = hasText && revisions && (revisions.getGrade(id, text) || revisions.getGrade(essay.id, text));
      var maxScore = index === 0 ? 2 : 4;
      var original = hasText ? '<details><summary>Đọc bản đã nộp</summary><p class="revision-text">' + escapeHtml(text) + '</p></details>' : '';
      return '<article class="revision-version"><h4>' + escapeHtml(essay.label) + ' · ' + maxScore + ' điểm</h4><p class="questions-hint">' +
        (hasText ? countWords(text) + ' chữ đã nộp' : 'Chưa có bài viết') + '</p><p>Tự chấm: <strong>' +
        (saved ? formatViDecimal(saved.score) + ' / ' + maxScore : 'Chưa tự chấm bản đã nộp') + '</strong></p><p>Gemini: <strong>' +
        (grade ? formatViDecimal(grade.total) + ' / ' + maxScore : 'Chưa chấm bản đã nộp') + '</strong></p>' + original +
        (hasText && window.HSCA_GEMINI ? window.HSCA_GEMINI.button('Gemini chấm bài viết', function(){
          return { title:essay.label, mode:'grade', slot:index===0?'c1':'c2',
            rows:[{number:'V'+(index+1),kind:'essay',prompt:essay.prompt,source:window.HSCA_GEMINI.essaySource(essay),answer:text}],
            saved:function(result){
              if (!revisions || !revisions.recordSubmittedGrade(id,text,result)) return false;
              renderSubmittedWriting(test,attempt);
              return true;
            } };
        }) : '') + '</article>';
    }).join('');
  }

  function renderResultView(attempt) {
    var test = attemptTest(attempt);
    if (!test) return;

    if (state.lastAttempt !== attempt) state.reviewFilter = 'all';
    state.lastAttempt = attempt;
    state.activeTestId = test.id;

    $('result-test-title').textContent = 'Kết quả: ' + test.code + (attempt.mode === 'full90' ? ' [Full 90\']' : '') + ' – ' + test.title;
    $('result-timestamp').textContent = 'Nộp bài lúc ' + formatDateTime(attempt.submittedAt) + (attempt.timedOut ? ' (Tự động nộp khi hết giờ)' : '');
    var btnResEssay = $('btn-result-essay');
    if (btnResEssay) btnResEssay.hidden = attempt.mode !== 'full90';
    $('res-correct-count').textContent = attempt.correctCount + '/' + attempt.totalQuestions;
    $('res-score-10').textContent = formatScore10(attempt.correctCount, attempt.totalQuestions);
    $('res-duration').textContent = formatDuration(attempt.elapsedSeconds);
    $('result-changes').innerHTML = window.HSCA_LOGIC.changeSummary(test.questions, attempt.firstAnswers, attempt.answers);
    if (window.HSCA_GEMINI) $('ga-exam').innerHTML = window.HSCA_GEMINI.button('Gemini chữa bài thi', function () {
      return { title: test.code + ' · Bài đã nộp', rows: window.HSCA_GEMINI.examRows(test,attempt) };
    });
    renderSubmittedWriting(test, attempt);

    var lvl = getDiagnosticLevel(attempt.correctCount, attempt.totalQuestions);
    var levelCard = $('res-level-card');
    levelCard.classList.remove('level-A', 'level-B', 'level-C');
    levelCard.classList.add('level-' + lvl.code);
    $('res-level-badge').textContent = lvl.label;
    $('res-level-desc').textContent = lvl.description;

    // 3-genre breakdown table
    var tbodyHtml = '';
    for (var b = 0; b < attempt.breakdown.length; b++) {
      var row = attempt.breakdown[b];
      var pct = row.total ? Math.round((row.correct / row.total) * 100) : 0;
      var note = pct >= 80 ? 'Tốt' : pct >= 60 ? 'Khá, cần rà lại lỗi sai' : 'Cần luyện tập thêm';
      tbodyHtml += '<tr>';
      tbodyHtml += '<td><strong>' + escapeHtml(row.category) + '</strong></td>';
      tbodyHtml += '<td class="tabular">' + escapeHtml(row.rangeText) + '</td>';
      tbodyHtml += '<td class="tabular"><strong>' + row.correct + '/' + row.total + '</strong></td>';
      tbodyHtml += '<td class="tabular">' + pct + '%</td>';
      tbodyHtml += '<td>' + note + '</td>';
      tbodyHtml += '</tr>';
    }
    $('res-breakdown-body').innerHTML = tbodyHtml;
    var weakest = attempt.breakdown.slice().sort(function (a,b) {
      return a.correct / a.total - b.correct / b.total;
    })[0];
    var focus = weakest && test.passages.find(p => p.category === weakest.category);
    var missed = focus && test.questions.find(q => q.passageId === focus.id && attempt.answers[q.id] !== q.answer);
    var next = $('result-next');
    next.innerHTML = '';
    if (test.diagramVersion === 1) {
      next.innerHTML = '<p class="bank-help">Lượt này giữ cách chấm theo hình cũ minh họa độ cao. Bản mới đã đổi hình và đáp án câu 9 để khớp SPT 2025.</p>';
    } else if (missed && TESTS.includes(test)) {
      next.innerHTML = '<div class="next-step"><div><b>Ôn tiếp · ' + escapeHtml(window.HSCA_TUTOR.category(focus)) +
        ' (' + weakest.correct + '/' + weakest.total + ')</b><p>Thử lại câu ' + missed.id +
        (missed.skill ? ' về ' + escapeHtml(missed.skill.toLowerCase()) : '') +
        ' trước khi xem lời giải.</p></div><button class="btn btn-outline btn-sm" id="next-guided">Học lại ngữ liệu này</button></div>';
      var nextBtn = next.querySelector('button');
      if (nextBtn) nextBtn.onclick = () => { window.HSCA_BANK.choose(test.id); window.HSCA_TUTOR.open(test, focus.id, missed.id); };
    }

    // Filter counts
    var wrongCount = 0;
    var correctCount = 0;
    var flaggedCount = 0;
    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      var uAns = attempt.answers[q.id] || null;
      if (uAns === q.answer) correctCount += 1;
      else wrongCount += 1;
      if (attempt.flagged && attempt.flagged[q.id]) flaggedCount += 1;
    }
    $('cnt-all').textContent = String(test.questions.length);
    $('cnt-wrong').textContent = String(wrongCount);
    $('cnt-correct').textContent = String(correctCount);
    $('cnt-flagged').textContent = String(flaggedCount);

    updateFilterButtons();
    renderReviewQuestions(test, attempt);
    switchView('result');
  }

  function updateFilterButtons() {
    var pills = document.querySelectorAll('#review-filters .filter-pill');
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle('is-active', pills[i].getAttribute('data-filter') === state.reviewFilter);
    }
  }

  function renderReviewQuestions(test, attempt) {
    var container = $('review-list');
    var html = '';
    var shown = 0;

    var passageMap = {};
    for (var p = 0; p < test.passages.length; p++) {
      passageMap[test.passages[p].id] = test.passages[p];
    }

    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      var userAns = attempt.answers[q.id] || null;
      var isCorrect = userAns === q.answer;
      var isFlagged = Boolean(attempt.flagged && attempt.flagged[q.id]);

      if (state.reviewFilter === 'wrong' && isCorrect) continue;
      if (state.reviewFilter === 'correct' && !isCorrect) continue;
      if (state.reviewFilter === 'flagged' && !isFlagged) continue;

      shown += 1;
      var ps = passageMap[q.passageId];

      html += '<article class="review-card">';
      html += '  <div class="review-card-head">';
      html += '    <div class="review-badges">';
      html += '      <span class="question-num">Câu ' + q.id + '</span>';
      var initial = attempt.firstAnswers?.[q.id];
      if (initial && initial !== userAns && userAns) {
        html += '<span class="meta-chip">Lần đầu ' + escapeHtml(initial) + ' → Chốt ' + escapeHtml(userAns) + '</span>';
      }
      if (ps) {
        html += '      <span class="meta-chip">' + escapeHtml(ps.category) + '</span>';
      }
      if (isCorrect) {
        html += '      <span class="status-pill is-correct">Đúng</span>';
      } else {
        html += '      <span class="status-pill is-wrong">' + (userAns ? 'Sai (chọn ' + userAns + ')' : 'Chưa chọn đáp án') + '</span>';
      }
      if (isFlagged) {
        html += '      <span class="status-pill is-flagged">Đã gắn cờ</span>';
      }
      html += '    </div>';
      html += '    <button type="button" class="btn btn-ghost btn-xs" data-action="view-passage-modal" data-test-id="' + escapeHtml(test.id) + '" data-passage-id="' + escapeHtml(q.passageId) + '">Xem ngữ liệu</button>';
      html += '  </div>';

      html += '  <p class="question-prompt">' + escapeHtml(q.prompt) + '</p>';
      if (q.quote && q.quote.length) {
        html += '  <blockquote class="question-quote">';
        for (var l = 0; l < q.quote.length; l++) {
          html += escapeHtml(q.quote[l]) + (l < q.quote.length - 1 ? '<br>' : '');
        }
        html += '  </blockquote>';
      }

      html += '  <div class="review-options">';
      var keys = ['A', 'B', 'C', 'D'];
      for (var k = 0; k < keys.length; k++) {
        var optKey = keys[k];
        var isRightOpt = optKey === q.answer;
        var isUserWrongOpt = userAns === optKey && !isRightOpt;
        var cls = 'review-option';
        if (isRightOpt) cls += ' is-answer';
        else if (isUserWrongOpt) cls += ' is-user-wrong';

        html += '    <div class="' + cls + '">';
        html += '      <div class="review-option-main">';
        html += '        <strong>' + optKey + '.</strong>';
        html += '        <span>' + escapeHtml(q.options[optKey]) + '</span>';
        html += '      </div>';
        if (isRightOpt && userAns === optKey) {
          html += '      <span class="review-option-tag">Bạn chọn · Đáp án đúng</span>';
        } else if (isRightOpt) {
          html += '      <span class="review-option-tag">Đáp án đúng</span>';
        } else if (isUserWrongOpt) {
          html += '      <span class="review-option-tag">Bạn chọn</span>';
        }
        html += '    </div>';
      }
      html += '  </div>';

      html += window.HSCA_TUTOR.explanation(q, ps, userAns);
      if (userAns && window.HSCA_GEMINI) html += window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(q,ps,userAns,{first:initial||''}));
      html += '</article>';
    }

    if (!shown) {
      html = '<div class="review-card"><p class="empty-state" style="padding:0;">Không có câu hỏi nào thuộc bộ lọc này.</p></div>';
    }

    container.innerHTML = html;
  }

  // =========================================================
  // ESSAY STUDIO TAB (PHÒNG VIẾT TỰ LUẬN H-SCA)
  // =========================================================
  function countWords(text) {
    var trimmed = (text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function getEssayWordCountState(wc, slotKey, targetRange) {
    if (!wc) return { cls: '', label: 'Chưa viết' };
    var short = slotKey === 'c1';
    var range = targetRange || (short ? [180, 250] : [550, 650]);
    var lowerWarning = short ? 150 : 500, upperWarning = short ? 280 : 750;
    if (wc >= range[0] && wc <= range[1]) return { cls: 'is-in-range', label: 'Đạt chuẩn ' + range[0] + '–' + range[1] + ' chữ' };
    if (wc < lowerWarning) return { cls: 'is-warn-range', label: 'Cảnh báo: Dưới ' + lowerWarning + ' chữ' };
    if (wc > upperWarning) return { cls: 'is-warn-range', label: 'Cảnh báo: Vượt quá ' + upperWarning + ' chữ' };
    return { cls: 'is-near-range', label: wc < range[0] ? 'Gần đạt ngưỡng dưới ' + range[0] : 'Hơi vượt ngưỡng ' + range[1] };
  }

  function stopEssayTimer(slotKey) {
    var t = state.essayTimers[slotKey];
    if (!t) return;
    if (t.intervalId) {
      clearInterval(t.intervalId);
      t.intervalId = null;
    }
    t.running = false;
  }

  function stopAllEssayTimers() {
    stopEssayTimer('c1');
    stopEssayTimer('c2');
  }

  function updateEssayTimerDom(slotKey) {
    var t = state.essayTimers[slotKey];
    if (!t) return;
    var disp = $('essay-timer-' + slotKey);
    var toggleBtn = $('essay-timer-toggle-' + slotKey);
    if (disp) {
      disp.textContent = formatDuration(t.leftSec);
      disp.classList.toggle('is-warning', t.leftSec > 0 && t.leftSec <= 180);
    }
    if (toggleBtn) {
      toggleBtn.textContent = t.running ? 'Tạm dừng' : (t.leftSec < t.defaultSec ? 'Tiếp tục' : 'Bắt đầu bấm giờ');
    }
  }

  function toggleEssayTimer(slotKey) {
    var t = state.essayTimers[slotKey];
    if (!t) return;
    if (t.running) {
      stopEssayTimer(slotKey);
      updateEssayTimerDom(slotKey);
      return;
    }
    if (t.leftSec <= 0) t.leftSec = t.defaultSec;
    t.running = true;
    updateEssayTimerDom(slotKey);
    t.intervalId = setInterval(function () {
      if (t.leftSec > 0) {
        t.leftSec -= 1;
        updateEssayTimerDom(slotKey);
      } else {
        stopEssayTimer(slotKey);
        updateEssayTimerDom(slotKey);
      }
    }, 1000);
  }

  function resetEssayTimer(slotKey) {
    var t = state.essayTimers[slotKey];
    if (!t) return;
    stopEssayTimer(slotKey);
    t.leftSec = t.defaultSec;
    updateEssayTimerDom(slotKey);
  }

  function computeRubricScore(rubricDef, checkedMap) {
    if (!rubricDef || !rubricDef.items) return 0;
    var sum = 0;
    for (var i = 0; i < rubricDef.items.length; i++) {
      var item = rubricDef.items[i];
      if (checkedMap && checkedMap[item.id]) {
        sum += item.maxScore;
      }
    }
    return Math.round(sum * 100) / 100;
  }

  function formatViDecimal(num) {
    return (Math.round(num * 100) / 100).toFixed(2).replace('.', ',');
  }

  function saveEssayAssessment(essayId, slotKey) {
    var scores = readJson('hsca_essay_scores_v1', {});
    var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
    var checked = (readJson(STORAGE_KEYS.essayRubric, {})[essayId] || {});
    var rubric = window.HSCA_ESSAY_RUBRICS[slotKey === 'c1' ? 'cau1' : 'cau2'];
    scores[essayId] = { text: drafts[essayId] || '', words: countWords(drafts[essayId] || ''), score: computeRubricScore(rubric, checked), maxScore: rubric.totalMax, checked: checked, updatedAt: new Date().toISOString() };
    writeJson('hsca_essay_scores_v1', scores);
    updateEssayTotal();
  }

  function updateEssayTotal() {
    var checked = readJson(STORAGE_KEYS.essayRubric, {}), total = 0;
    var cards = document.querySelectorAll('#essay-list .essay-card[data-prompt-id]');
    for (var i = 0; i < cards.length; i++) {
      var def = window.HSCA_ESSAY_RUBRICS[cards[i].getAttribute('data-slot-key') === 'c1' ? 'cau1' : 'cau2'];
      total += computeRubricScore(def, checked[cards[i].getAttribute('data-prompt-id')] || {});
    }
    if ($('essay-total-score')) $('essay-total-score').textContent = 'Tự luận tự ước lượng: ' + formatViDecimal(total) + ' / 6,00 điểm';
  }

  function renderEssaySlotCard(slot, rubricDef, drafts, rubricState) {
    var stateSlotKey = state.essayScenario + '_' + slot.slotKey;
    var selectedPromptId = state.selectedPromptBySlot[stateSlotKey] || (slot.prompts[0] && slot.prompts[0].id);
    var activePrompt = slot.prompts[0];
    for (var p = 0; p < slot.prompts.length; p++) {
      if (slot.prompts[p].id === selectedPromptId) {
        activePrompt = slot.prompts[p];
        break;
      }
    }
    var writing = state.writingAttempt;
    var submitted = writing && writing.test.essays[slot.slotKey === 'c1' ? 0 : 1];
    var isUsingCustomPrompt = Boolean(!writing && state.customPracticePrompt && state.customPracticePrompt.slotKey === slot.slotKey);
    if (isUsingCustomPrompt) {
      activePrompt = state.customPracticePrompt;
    }
    if (submitted) {
      var referencePrompt = slot.prompts.find(function (prompt) { return prompt.id === submitted.id; });
      activePrompt = {
        id: attemptEssayId(writing.attempt, submitted), source: writing.test.code + ' · ' + submitted.label,
        prompt: submitted.prompt, guidelines: submitted.guidelines, referenceText: submitted.referenceText || (referencePrompt && referencePrompt.referenceText)
      };
    }
    if (!activePrompt) return '';

    var savedText = Object.prototype.hasOwnProperty.call(drafts, activePrompt.id) ? drafts[activePrompt.id] :
      submitted && writing.attempt.essays ? (writing.attempt.essays[submitted.id] || '') : '';
    var wc = countWords(savedText);
    var wcState = getEssayWordCountState(wc, slot.slotKey, submitted ? submitted.targetRange : (activePrompt.targetRange || slot.targetRange));
    var timerObj = state.essayTimers[slot.slotKey];
    var checkedMap = rubricState[activePrompt.id] || {};
    var estScore = computeRubricScore(rubricDef, checkedMap);

    var html = '<article class="essay-card" data-slot-key="' + slot.slotKey + '" data-prompt-id="' + escapeHtml(activePrompt.id) + '">';
    html += '  <div class="essay-card-head">';
    html += '    <span class="passage-genre-tag">' + escapeHtml(submitted ? submitted.label + ' · ' + submitted.typeLabel : slot.badge) + '</span>';
    var specificRange = submitted ? submitted.targetRange : activePrompt.targetRange;
    if (specificRange) {
      html += '    <span class="passage-range-tag">Mục tiêu của đề: ' + specificRange[0] + '–' + specificRange[1] + ' chữ</span>';
    } else {
      html += '    <span class="passage-range-tag">Chuẩn xanh: ' + slot.targetRange[0] + '–' + slot.targetRange[1] + ' chữ · Cảnh báo: &lt;' + slot.warnBounds[0] + ' hoặc &gt;' + slot.warnBounds[1] + ' chữ</span>';
    }
    html += '  </div>';

    if (isUsingCustomPrompt) {
      html += '  <div class="essay-prompt-picker" role="group" aria-label="Đề đang nạp từ Kho bài mẫu">';
      html += '    <span class="meta-chip is-accent">Đề từ Kho bài mẫu: ' + escapeHtml(activePrompt.label) + '</span>';
      html += '    <button type="button" class="btn btn-ghost btn-xs" data-action="clear-custom-prompt" data-slot-key="' + slot.slotKey + '">Quay lại bộ đề mặc định</button>';
      html += '  </div>';
    } else if (!submitted && slot.prompts.length > 1) {
      html += '  <div class="essay-prompt-picker" role="group" aria-label="Chọn đề luyện tập">';
      html += '    <span class="time-selector-label">Chọn đề:</span>';
      for (var pi = 0; pi < slot.prompts.length; pi++) {
        var pr = slot.prompts[pi];
        html += '    <button type="button" class="filter-pill' + (pr.id === activePrompt.id ? ' is-active' : '') + '" data-action="pick-essay-prompt" data-slot-key="' + slot.slotKey + '" data-prompt-id="' + escapeHtml(pr.id) + '">' + escapeHtml(pr.label) + '</button>';
      }
      html += '  </div>';
    }

    html += '  <p class="module-source-line">Nguồn đề: ' + escapeHtml(activePrompt.source) + '</p>';
    html += '  <p class="essay-prompt">' + escapeHtml(activePrompt.prompt) + '</p>';
    if (activePrompt.referenceText) html += '<details class="essay-outline-box" open><summary>Ngữ liệu tích hợp</summary><div class="essay-reference">' + escapeHtml(activePrompt.referenceText) + '</div></details>';
    if (activePrompt.guidelines && activePrompt.guidelines.length) {
      html += '<details class="guide-answer"><summary>Gợi ý triển khai đề này</summary><ol>' +
        activePrompt.guidelines.map(line => '<li>' + escapeHtml(line) + '</li>').join('') + '</ol></details>';
    }
    if (activePrompt.tips) {
      html += '  <p class="essay-tips-line"><strong>Gợi ý nhanh:</strong> ' + escapeHtml(activePrompt.tips) + '</p>';
    }

    // Independent Timer Bar
    html += '  <div class="essay-timer-bar">';
    html += '    <div class="essay-timer-info">';
    html += '      <span class="questions-hint">Đồng hồ viết độc lập (' + slot.defaultMinutes + ' phút):</span>';
    html += '      <span class="timer-badge' + (timerObj.leftSec > 0 && timerObj.leftSec <= 180 ? ' is-warning' : '') + '" id="essay-timer-' + slot.slotKey + '">' + formatDuration(timerObj.leftSec) + '</span>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    html += '      <button type="button" class="btn btn-outline btn-xs" id="essay-timer-toggle-' + slot.slotKey + '" data-action="toggle-essay-timer" data-slot-key="' + slot.slotKey + '">' + (timerObj.running ? 'Tạm dừng' : (timerObj.leftSec < timerObj.defaultSec ? 'Tiếp tục' : 'Bắt đầu bấm giờ')) + '</button>';
    html += '      <button type="button" class="btn btn-ghost btn-xs" data-action="reset-essay-timer" data-slot-key="' + slot.slotKey + '">Đặt lại</button>';
    html += '    </div>';
    html += '  </div>';

    // Collapsible Interactive Outline
    if (!submitted && slot.outlines && slot.outlines.length) {
      var activeOutlineId = state.selectedOutlineBySlot[stateSlotKey] || slot.outlines[0].id;
      var activeOutline = slot.outlines[0];
      for (var oi = 0; oi < slot.outlines.length; oi++) {
        if (slot.outlines[oi].id === activeOutlineId) {
          activeOutline = slot.outlines[oi];
          break;
        }
      }
      var isOutlineOpen = Boolean(state.outlineOpenBySlot[stateSlotKey]);
      html += '  <details class="essay-outline-box" data-outline-slot="' + escapeHtml(stateSlotKey) + '"' + (isOutlineOpen ? ' open' : '') + '>';
      html += '    <summary>' + escapeHtml(slot.outlineTitle) + '</summary>';
      html += '    <div class="essay-outline-body">';
      if (slot.outlines.length > 1) {
        html += '      <div class="essay-outline-tabs" role="tablist">';
        for (var ot = 0; ot < slot.outlines.length; ot++) {
          var ol = slot.outlines[ot];
          html += '        <button type="button" class="filter-pill' + (ol.id === activeOutline.id ? ' is-active' : '') + '" data-action="pick-essay-outline" data-slot-key="' + slot.slotKey + '" data-outline-id="' + escapeHtml(ol.id) + '">' + escapeHtml(ol.name) + '</button>';
        }
        html += '      </div>';
      } else {
        html += '      <h3 class="essay-outline-heading">' + escapeHtml(activeOutline.name) + '</h3>';
      }
      html += '      <ol class="essay-outline-steps">';
      for (var stIdx = 0; stIdx < activeOutline.steps.length; stIdx++) {
        var stepObj = activeOutline.steps[stIdx];
        html += '        <li><strong>' + escapeHtml(stepObj.title) + ':</strong> ' + escapeHtml(stepObj.detail) + '</li>';
      }
      html += '      </ol>';
      html += '    </div>';
      html += '  </details>';
    }

    // Editor Bar + Realtime Word Counter
    html += '  <div class="essay-editor-bar">';
    html += '    <div class="word-counter-group">';
    html += '      <span class="word-count-badge ' + wcState.cls + '" id="wc-badge-' + escapeHtml(activePrompt.id) + '"><span id="wc-val-' + escapeHtml(activePrompt.id) + '">' + wc + '</span> chữ · <span id="wc-status-' + escapeHtml(activePrompt.id) + '">' + escapeHtml(wcState.label) + '</span></span>';
    html += '      <span class="questions-hint" id="cc-val-' + escapeHtml(activePrompt.id) + '">' + savedText.length + ' ký tự</span>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    html += '      <button type="button" class="btn btn-outline btn-xs" data-action="copy-essay" data-essay-id="' + escapeHtml(activePrompt.id) + '">Sao chép bài viết</button>';
    html += '      <button type="button" class="btn btn-ghost btn-xs" data-action="clear-essay" data-essay-id="' + escapeHtml(activePrompt.id) + '">Xóa nháp</button>';
    html += '    </div>';
    html += '  </div>';

    html += '  <textarea class="essay-textarea" id="essay-input-' + escapeHtml(activePrompt.id) + '" data-essay-id="' + escapeHtml(activePrompt.id) + '" data-slot="' + slot.slotKey + '" placeholder="Gõ bài làm của bạn tại đây để đếm chữ theo thời gian thực và tự động lưu vào trình duyệt...">' + escapeHtml(savedText) + '</textarea>';
    if (window.HSCA_ESSAY_COACH) html += window.HSCA_ESSAY_COACH.panel(slot.slotKey);
    if (window.HSCA_ESSAY_REVISIONS) html += window.HSCA_ESSAY_REVISIONS.panel(activePrompt.id);

    // Interactive Self-Scoring Rubric Checklist (EMPIRE GV p.11-13)
    if (rubricDef && rubricDef.items) {
      html += '  <section class="rubric-checklist" aria-label="' + escapeHtml(rubricDef.title) + '">';
      html += '    <div class="rubric-head">';
      html += '      <div>';
      html += '        <h3 class="rubric-title">' + escapeHtml(rubricDef.title) + '</h3>';
      html += '        <p class="module-source-line">' + escapeHtml(rubricDef.sourceNote) + '</p>';
      html += '      </div>';
      html += '      <div class="rubric-score-box">';
      html += '        <span class="rubric-score-pill tabular" id="rubric-score-' + escapeHtml(activePrompt.id) + '">Ước lượng: <strong>' + formatViDecimal(estScore) + ' / ' + formatViDecimal(rubricDef.totalMax) + 'đ</strong></span>';
      html += '        <button type="button" class="btn btn-ghost btn-xs" data-action="reset-rubric" data-essay-id="' + escapeHtml(activePrompt.id) + '">Đặt lại</button>';
      html += '      </div>';
      html += '    </div>';
      html += '    <div class="rubric-items">';
      for (var ri = 0; ri < rubricDef.items.length; ri++) {
        var rItem = rubricDef.items[ri];
        var isChecked = Boolean(checkedMap[rItem.id]);
        html += '      <label class="rubric-item' + (isChecked ? ' is-checked' : '') + '">';
        html += '        <input type="checkbox" class="rubric-checkbox" data-action="toggle-rubric" data-essay-id="' + escapeHtml(activePrompt.id) + '" data-slot-key="' + slot.slotKey + '" data-rubric-id="' + escapeHtml(rItem.id) + '"' + (isChecked ? ' checked' : '') + '>';
        html += '        <div class="rubric-item-body">';
        html += '          <div class="rubric-item-top"><strong>' + escapeHtml(rItem.label) + '</strong><span class="rubric-pts tabular">+' + formatViDecimal(rItem.maxScore) + 'đ <small>(' + escapeHtml(rItem.origScore) + ')</small></span></div>';
        html += '          <p class="rubric-item-desc">' + escapeHtml(rItem.desc) + '</p>';
        html += '        </div>';
        html += '      </label>';
      }
      html += '    </div>';
      html += '  </section>';
    }

    html += '</article>';
    return html;
  }

  function foldVi(str) {
    if (window.HSCA_STUDY && typeof window.HSCA_STUDY.foldVietnamese === 'function') {
      return window.HSCA_STUDY.foldVietnamese(str);
    }
    return String(str == null ? '' : str).toLowerCase();
  }

  function matchesLengthFilter(itemLen, filterLen) {
    if (filterLen === 'all') return true;
    return String(itemLen || '').indexOf(filterLen) !== -1;
  }

  function buildCenterOutlinesHtml() {
    var outlines = Array.isArray(window.HSCA_CENTER_OUTLINES) ? window.HSCA_CENTER_OUTLINES : [];
    var f = state.outlineFilters;
    var q = foldVi((f.query || '').trim());

    var filtered = outlines.filter(function (item) {
      if (f.center !== 'all' && item.center !== f.center) return false;
      if (!matchesLengthFilter(item.length, f.length)) return false;
      if (f.type !== 'all' && item.type !== f.type) return false;
      if (q) {
        var hay = item.center + ' ' + item.title + ' ' + item.formulaTag + ' ' + item.sourceDoc + ' ' + item.summary + ' ' + (item.tips || '');
        if (foldVi(hay).indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!filtered.length) {
      return '<p class="empty-state">Không tìm thấy dàn ý phù hợp với bộ lọc hiện tại.</p>';
    }

    var html = '<div class="outline-card-list">';
    for (var i = 0; i < filtered.length; i++) {
      var ol = filtered[i];
      html += '<article class="outline-card">';
      html += '  <div class="error-card-head">';
      html += '    <div class="review-badges">';
      html += '      <span class="meta-chip is-accent">' + escapeHtml(ol.center) + '</span>';
      html += '      <span class="meta-chip">' + escapeHtml(ol.length) + ' chữ</span>';
      html += '      <span class="meta-chip">' + escapeHtml(ol.type) + '</span>';
      html += '    </div>';
      if (ol.driveUrl) {
        html += '    <a href="' + escapeHtml(ol.driveUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">Mở tài liệu gốc (Drive)</a>';
      }
      html += '  </div>';
      html += '  <h2 class="outline-card-title">' + escapeHtml(ol.title) + '</h2>';
      if (ol.formulaTag) {
        html += '  <p class="outline-formula-line"><strong>Trục công thức:</strong> ' + escapeHtml(ol.formulaTag) + '</p>';
      }
      html += '  <p class="module-source-line">Nguồn: ' + escapeHtml(ol.sourceDoc) + '</p>';
      html += '  <p class="outline-summary-text">' + escapeHtml(ol.summary) + '</p>';

      html += '  <details class="essay-outline-box">';
      html += '    <summary>Xem chi tiết các bước lập dàn ý &amp; mẫu câu Mở/Kết</summary>';
      html += '    <div class="essay-outline-body">';
      html += '      <ol class="essay-outline-steps">';
      for (var s = 0; s < (ol.steps || []).length; s++) {
        var st = ol.steps[s];
        html += '        <li><strong>' + escapeHtml(st.title) + ':</strong> ' + escapeHtml(st.detail).replace(/\n/g, '<br>') + '</li>';
      }
      html += '      </ol>';

      if (ol.openCloseTemplates && ol.openCloseTemplates.length) {
        html += '      <div class="outline-templates-grid">';
        for (var t = 0; t < ol.openCloseTemplates.length; t++) {
          var tpl = ol.openCloseTemplates[t];
          html += '        <div class="outline-template-box">';
          html += '          <h3>' + escapeHtml(tpl.label) + '</h3>';
          html += '          <p>' + escapeHtml(tpl.text) + '</p>';
          html += '        </div>';
        }
        html += '      </div>';
      }

      if (ol.tips) {
        html += '      <p class="essay-tips-line" style="margin:14px 0 0;"><strong>Lưu ý trọng tâm:</strong> ' + escapeHtml(ol.tips) + '</p>';
      }
      html += '    </div>';
      html += '  </details>';
      html += '</article>';
    }
    html += '</div>';
    return html;
  }

  function renderCenterOutlinesSubtab() {
    var outlines = Array.isArray(window.HSCA_CENTER_OUTLINES) ? window.HSCA_CENTER_OUTLINES : [];
    var f = state.outlineFilters;
    var centers = [
      { id: 'all', label: 'Tất cả (' + outlines.length + ')' },
      { id: 'EMPIRE Team', label: 'EMPIRE Team' },
      { id: 'Học Văn Cô Sương Mai', label: 'Học Văn Cô Sương Mai' },
      { id: 'PEDA EDU', label: 'PEDA EDU' }
    ];
    var lengths = [
      { id: 'all', label: 'Mọi dung lượng' },
      { id: '200', label: 'Đoạn 200 chữ' },
      { id: '600', label: 'Bài 600 chữ' }
    ];
    var types = [
      { id: 'all', label: 'Cả NLVH & NLXH' },
      { id: 'NLVH', label: 'NLVH' },
      { id: 'NLXH', label: 'NLXH' }
    ];

    var html = '<section class="library-filter-bar" aria-label="Bộ lọc kho dàn ý">';
    html += '  <div class="library-filter-top">';
    html += '    <div><h2 class="widget-heading" style="margin:0 0 4px;">Kho Dàn ý 200 chữ &amp; 600 chữ (Theo Trung tâm)</h2><p class="module-source-line">Tổng hợp chuẩn hóa từ giáo trình EMPIRE Team, Học Văn Cô Sương Mai và PEDA EDU.</p></div>';
    html += '    <input type="search" class="study-search-input" id="outline-search-input" value="' + escapeHtml(f.query) + '" placeholder="Tìm dạng bài, tác phẩm, công thức..." aria-label="Tìm kiếm dàn ý">';
    html += '  </div>';

    html += '  <div class="library-filter-groups">';
    html += '    <div class="library-filter-row" role="group" aria-label="Lọc theo trung tâm">';
    for (var c = 0; c < centers.length; c++) {
      html += '      <button type="button" class="filter-pill' + (f.center === centers[c].id ? ' is-active' : '') + '" data-action="filter-outlines" data-filter-key="center" data-filter-val="' + escapeHtml(centers[c].id) + '">' + escapeHtml(centers[c].label) + '</button>';
    }
    html += '    </div>';
    html += '    <div class="library-filter-row" role="group" aria-label="Lọc theo dung lượng và dạng bài">';
    for (var l = 0; l < lengths.length; l++) {
      html += '      <button type="button" class="filter-pill' + (f.length === lengths[l].id ? ' is-active' : '') + '" data-action="filter-outlines" data-filter-key="length" data-filter-val="' + escapeHtml(lengths[l].id) + '">' + escapeHtml(lengths[l].label) + '</button>';
    }
    for (var tp = 0; tp < types.length; tp++) {
      html += '      <button type="button" class="filter-pill' + (f.type === types[tp].id ? ' is-active' : '') + '" data-action="filter-outlines" data-filter-key="type" data-filter-val="' + escapeHtml(types[tp].id) + '">' + escapeHtml(types[tp].label) + '</button>';
    }
    html += '    </div>';
    html += '  </div>';
    html += '</section>';
    html += '<div id="outline-cards-wrap">' + buildCenterOutlinesHtml() + '</div>';
    return html;
  }

  function buildSampleEssaysHtml() {
    var samples = Array.isArray(window.HSCA_SAMPLE_ESSAYS) ? window.HSCA_SAMPLE_ESSAYS : [];
    var f = state.sampleFilters;
    var q = foldVi((f.query || '').trim());

    var filtered = samples.filter(function (item) {
      if (f.center !== 'all' && item.center !== f.center) return false;
      if (!matchesLengthFilter(item.length, f.length)) return false;
      if (f.type !== 'all' && item.type !== f.type) return false;
      if (q) {
        var hay = item.center + ' ' + item.title + ' ' + item.prompt + ' ' + item.sourceDoc + ' ' + (item.takeaways || []).join(' ');
        if (foldVi(hay).indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!filtered.length) {
      return '<p class="empty-state">Không tìm thấy bài mẫu nào phù hợp với bộ lọc hiện tại.</p>';
    }

    var html = '<div class="sample-card-list">';
    for (var i = 0; i < filtered.length; i++) {
      var sm = filtered[i];
      html += '<article class="sample-card">';
      html += '  <div class="error-card-head">';
      html += '    <div class="review-badges">';
      html += '      <span class="meta-chip is-accent">' + escapeHtml(sm.center) + '</span>';
      html += '      <span class="meta-chip">Đoạn/Bài ' + escapeHtml(sm.length) + ' chữ</span>';
      html += '      <span class="meta-chip">' + escapeHtml(sm.type) + '</span>';
      html += '      <span class="meta-chip tabular">Thực tế: ' + sm.wordCount + ' chữ</span>';
      html += '    </div>';
      html += '    <div class="test-actions">';
      html += '      <button type="button" class="btn btn-primary btn-xs" data-action="practice-sample-prompt" data-sample-id="' + escapeHtml(sm.id) + '">Luyện viết đề này</button>';
      if (sm.driveUrl) {
        html += '      <a href="' + escapeHtml(sm.driveUrl) + '" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">Mở PDF gốc (Drive)</a>';
      }
      html += '    </div>';
      html += '  </div>';

      html += '  <h3 class="outline-card-title">' + escapeHtml(sm.title) + '</h3>';
      html += '  <p class="module-source-line">Nguồn: ' + escapeHtml(sm.sourceDoc) + '</p>';
      html += '  <p class="sample-prompt-box"><strong>Đề bài:</strong> ' + escapeHtml(sm.prompt) + '</p>';

      if (sm.takeaways && sm.takeaways.length) {
        html += '  <ul class="sample-takeaways">';
        for (var tk = 0; tk < sm.takeaways.length; tk++) {
          html += '    <li>' + escapeHtml(sm.takeaways[tk]) + '</li>';
        }
        html += '  </ul>';
      }

      html += '  <details class="essay-outline-box">';
      html += '    <summary>Đọc toàn văn bài viết tham khảo (' + sm.wordCount + ' chữ)</summary>';
      html += '    <div class="essay-outline-body sample-essay-body">';
      for (var p = 0; p < (sm.paragraphs || []).length; p++) {
        html += '      <p>' + escapeHtml(sm.paragraphs[p]) + '</p>';
      }
      html += '    </div>';
      html += '  </details>';
      html += '</article>';
    }
    html += '</div>';
    return html;
  }

  function buildDriveDirectoryHtml() {
    var groups = Array.isArray(window.HSCA_DRIVE_SAMPLES) ? window.HSCA_DRIVE_SAMPLES : [];
    if (!groups.length) return '';

    var html = '<section class="drive-groups-wrap" aria-labelledby="drive-directory-heading">';
    html += '  <div class="section-head" style="margin-bottom: 14px;">';
    html += '    <div>';
    html += '      <h2 id="drive-directory-heading" class="widget-heading" style="margin:0 0 4px;">Google Drive · Bài viết 8–9,25 điểm và tài liệu trung tâm</h2>';
    html += '      <p class="module-source-line">Mở tài liệu bằng tài khoản Google đã đăng ký lớp.</p>';
    html += '    </div>';
    html += '  </div>';

    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      html += '  <div class="drive-group-block">';
      html += '    <h3 class="drive-group-title">' + escapeHtml(grp.groupTitle) + '</h3>';
      html += '    <p class="module-source-line" style="margin-bottom: 14px;">' + escapeHtml(grp.groupDesc) + '</p>';
      html += '    <div class="drive-links-grid">';
      for (var k = 0; k < (grp.items || []).length; k++) {
        var it = grp.items[k];
        html += '      <a href="' + escapeHtml(it.url) + '" target="_blank" rel="noopener noreferrer" class="drive-link-card">';
        html += '        <span class="meta-chip is-accent">' + escapeHtml(it.badge) + '</span>';
        html += '        <strong class="drive-link-title">' + escapeHtml(it.title) + '</strong>';
        html += '        <span class="drive-link-hint">Mở trên Google Drive</span>';
        html += '      </a>';
      }
      html += '    </div>';
      html += '  </div>';
    }
    html += '</section>';
    return html;
  }

  function renderSamplesAndDriveSubtab() {
    var samples = Array.isArray(window.HSCA_SAMPLE_ESSAYS) ? window.HSCA_SAMPLE_ESSAYS : [];
    var f = state.sampleFilters;
    var centers = [
      { id: 'all', label: 'Tất cả (' + samples.length + ')' },
      { id: 'Học Văn Cô Sương Mai', label: 'Học Văn Cô Sương Mai' },
      { id: 'PEDA EDU', label: 'PEDA EDU' }
    ];
    var lengths = [
      { id: 'all', label: 'Mọi dung lượng' },
      { id: '200', label: 'Đoạn 200 chữ' },
      { id: '600', label: 'Bài 600 chữ' }
    ];
    var types = [
      { id: 'all', label: 'Cả NLXH & NLVH' },
      { id: 'NLXH', label: 'NLXH' },
      { id: 'NLVH', label: 'NLVH' }
    ];

    var html = '<section class="library-filter-bar" aria-label="Bộ lọc bài mẫu toàn văn">';
    html += '  <div class="library-filter-top">';
    html += '    <div><h2 class="widget-heading" style="margin:0 0 4px;">Bài viết tham khảo toàn văn (Đọc trực tiếp)</h2><p class="module-source-line">Trích nguyên văn từ giáo trình Cô Sương Mai và đáp án PEDA EDU; bấm “Luyện viết đề này” để thực hành ngay.</p></div>';
    html += '    <input type="search" class="study-search-input" id="sample-search-input" value="' + escapeHtml(f.query) + '" placeholder="Tìm tên bài, đề bài, dẫn chứng..." aria-label="Tìm kiếm bài mẫu">';
    html += '  </div>';

    html += '  <div class="library-filter-groups">';
    html += '    <div class="library-filter-row" role="group" aria-label="Lọc theo trung tâm">';
    for (var c = 0; c < centers.length; c++) {
      html += '      <button type="button" class="filter-pill' + (f.center === centers[c].id ? ' is-active' : '') + '" data-action="filter-samples" data-filter-key="center" data-filter-val="' + escapeHtml(centers[c].id) + '">' + escapeHtml(centers[c].label) + '</button>';
    }
    html += '    </div>';
    html += '    <div class="library-filter-row" role="group" aria-label="Lọc theo dung lượng và dạng bài">';
    for (var l = 0; l < lengths.length; l++) {
      html += '      <button type="button" class="filter-pill' + (f.length === lengths[l].id ? ' is-active' : '') + '" data-action="filter-samples" data-filter-key="length" data-filter-val="' + escapeHtml(lengths[l].id) + '">' + escapeHtml(lengths[l].label) + '</button>';
    }
    for (var tp = 0; tp < types.length; tp++) {
      html += '      <button type="button" class="filter-pill' + (f.type === types[tp].id ? ' is-active' : '') + '" data-action="filter-samples" data-filter-key="type" data-filter-val="' + escapeHtml(types[tp].id) + '">' + escapeHtml(types[tp].label) + '</button>';
    }
    html += '    </div>';
    html += '  </div>';
    html += '</section>';

    html += '<div id="sample-cards-wrap">' + buildSampleEssaysHtml() + '</div>';
    html += buildDriveDirectoryHtml();
    return html;
  }

  function renderEssayView() {
    var container = $('essay-list');
    if (!container) return;
    var scenarios = window.HSCA_ESSAY_SCENARIOS;
    var rubrics = window.HSCA_ESSAY_RUBRICS;
    if (!scenarios || !rubrics) {
      container.innerHTML = '<p class="empty-state">Chưa nạp được dữ liệu Phòng viết Tự luận trong <code>data/tests.js</code>.</p>';
      return;
    }

    var activeScenario = scenarios[state.essayScenario] || scenarios.scenarioA;
    var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
    var rubricState = readJson(STORAGE_KEYS.essayRubric, {});

    var outlinesCount = Array.isArray(window.HSCA_CENTER_OUTLINES) ? window.HSCA_CENTER_OUTLINES.length : 0;
    var samplesCount = Array.isArray(window.HSCA_SAMPLE_ESSAYS) ? window.HSCA_SAMPLE_ESSAYS.length : 0;

    var html = '<div class="study-subtabs" role="tablist" aria-label="Phân khu Phòng viết Tự luận">';
    html += '  <button type="button" class="study-subtab' + (state.essaySubtab === 'studio' ? ' is-active' : '') + '" data-action="pick-essay-subtab" data-subtab="studio" role="tab" aria-selected="' + (state.essaySubtab === 'studio') + '">Luyện viết</button>';
    html += '  <button type="button" class="study-subtab' + (state.essaySubtab === 'outlines' ? ' is-active' : '') + '" data-action="pick-essay-subtab" data-subtab="outlines" role="tab" aria-selected="' + (state.essaySubtab === 'outlines') + '">Dàn ý (' + outlinesCount + ')</button>';
    html += '  <button type="button" class="study-subtab' + (state.essaySubtab === 'samples' ? ' is-active' : '') + '" data-action="pick-essay-subtab" data-subtab="samples" role="tab" aria-selected="' + (state.essaySubtab === 'samples') + '">Bài mẫu (' + samplesCount + ')</button>';
    html += '  <button type="button" class="study-subtab' + (state.essaySubtab === 'revisions' ? ' is-active' : '') + '" data-action="pick-essay-subtab" data-subtab="revisions" role="tab" aria-selected="' + (state.essaySubtab === 'revisions') + '">So sánh bản sửa</button>';
    html += '</div>';

    if (state.essaySubtab === 'outlines') {
      html += renderCenterOutlinesSubtab();
      container.innerHTML = html;
      return;
    }

    if (state.essaySubtab === 'samples') {
      html += renderSamplesAndDriveSubtab();
      container.innerHTML = html;
      return;
    }

    if (state.essaySubtab === 'revisions') {
      container.innerHTML = html + (window.HSCA_ESSAY_REVISIONS ? window.HSCA_ESSAY_REVISIONS.renderExamples() : '');
      return;
    }

    if (window.HSCA_ESSAY_COACH) html += '<details class="essay-assistant"><summary>Hỗ trợ chữa bài với Gemini</summary>' + window.HSCA_ESSAY_COACH.entry() + '</details>';
    if (state.writingAttempt) {
      html += '<section class="rubric-checklist"><h2 class="rubric-title">Sửa bài đã nộp · ' + escapeHtml(state.writingAttempt.test.code) + '</h2>' +
        '<p class="questions-hint">Bạn đang sửa một bản làm việc của bài đã nộp lúc ' + escapeHtml(formatDateTime(state.writingAttempt.attempt.submittedAt)) + '.</p>' +
        '<div class="test-actions"><button type="button" class="btn btn-outline btn-sm" data-action="return-writing-result">Xem kết quả lượt thi</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-action="exit-writing-attempt">Về đề luyện viết mặc định</button></div></section>';
    } else {
      html += '<section class="scenario-switcher" role="group" aria-label="Chọn kịch bản đề Tự luận">';
      var scKeys = ['scenarioA', 'scenarioB'];
      for (var s = 0; s < scKeys.length; s++) {
        var sc = scenarios[scKeys[s]];
        if (!sc) continue;
        var isAct = sc.id === activeScenario.id;
        html += '  <button type="button" class="scenario-btn' + (isAct ? ' is-active' : '') + '" data-action="pick-scenario" data-scenario="' + escapeHtml(sc.id) + '">';
        html += '    <strong>' + escapeHtml(sc.label) + '</strong>';
        html += '    <span>' + escapeHtml(sc.shortDesc) + '</span>';
        html += '  </button>';
      }
      html += '</section>';
    }

    html += '<p id="essay-total-score" class="essay-total-score" role="status"></p>';
    html += '<p class="module-source-line">Đánh dấu từng tiêu chí để ước lượng điểm. Hệ thống lưu bài viết và điểm tự chấm; chất lượng lập luận cần được bạn hoặc giáo viên đối chiếu.</p>';
    html += '<div class="essay-studio-cards">';
    html += renderEssaySlotCard(activeScenario.slots.c1, rubrics.cau1, drafts, rubricState);
    html += renderEssaySlotCard(activeScenario.slots.c2, rubrics.cau2, drafts, rubricState);
    html += '</div>';

    container.innerHTML = html;
    updateEssayTotal();
  }

  // =========================================================
  // LIGHTBOX & PASSAGE MODAL
  // =========================================================
  function openLightbox(src, alt, caption) {
    state.lightboxZoom = 1;
    var img = $('lightbox-img');
    img.src = src;
    img.alt = alt || '';
    applyLightboxZoom();
    $('lightbox-caption').textContent = caption || '';
    $('lightbox-modal').hidden = false;
  }

  function applyLightboxZoom() {
    var img = $('lightbox-img');
    img.style.width = Math.round(state.lightboxZoom * 100) + '%';
    $('zoom-level-label').textContent = Math.round(state.lightboxZoom * 100) + '%';
  }

  function closeLightbox() {
    $('lightbox-modal').hidden = true;
  }

  function openPassageModal(testId, passageId) {
    var test = state.currentView === 'result' && state.lastAttempt && state.lastAttempt.testId === testId ? attemptTest(state.lastAttempt) : getTestById(testId);
    if (!test) return;
    var passage = null;
    for (var i = 0; i < test.passages.length; i++) {
      if (test.passages[i].id === passageId) {
        passage = test.passages[i];
        break;
      }
    }
    if (!passage) return;

    $('passage-modal-title').textContent = passage.label + ' · ' + passage.category;
    var bodyHtml = '<p class="passage-instruction">' + escapeHtml(passage.instruction) + '</p>';
    if (passage.title) {
      bodyHtml += '<h3 class="passage-work-title">' + escapeHtml(passage.title) + '</h3>';
    }
    bodyHtml += '<div class="passage-body">' + buildPassageBlocksHtml(passage, []) + '</div>';
    if (passage.source) {
      bodyHtml += '<p class="passage-source">' + escapeHtml(passage.source) + '</p>';
    }
    $('passage-modal-body').innerHTML = bodyHtml;
    $('passage-modal').hidden = false;
  }

  // =========================================================
  // EVENT WIRING
  // =========================================================
  function bindEvents() {
    // Theme toggles
    $('btn-theme-main').addEventListener('click', toggleTheme);
    $('btn-theme-exam').addEventListener('click', toggleTheme);

    // Top navigation
    $('brand-home-link').addEventListener('click', function (e) {
      e.preventDefault();
      renderHome();
      switchView('home');
    });

    $('nav-tab-home').addEventListener('click', function () {
      renderHome();
      switchView('home');
    });

    $('nav-tab-essay').addEventListener('click', function () {
      renderEssayView();
      switchView('essay');
    });

    if ($('btn-home-baseline-errors')) {
      $('btn-home-baseline-errors').addEventListener('click', function () {
        if (window.HSCA_ANALYTICS && window.HSCA_ANALYTICS.openBaselineErrors) {
          window.HSCA_ANALYTICS.openBaselineErrors();
        }
      });
    }
    $('btn-home-today-review').addEventListener('click', function () {
      if (window.HSCA_ANALYTICS && window.HSCA_ANALYTICS.openTodayReview) window.HSCA_ANALYTICS.openTodayReview();
    });
    if ($('btn-home-essay-library')) {
      $('btn-home-essay-library').addEventListener('click', function () {
        state.essaySubtab = 'outlines';
        renderEssayView();
        switchView('essay');
      });
    }

    // Home interactions
    $('test-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      var testId = btn.getAttribute('data-test-id');

      if (action === 'pick-time') {
        state.selectedMinutesByTest[testId] = parseInt(btn.getAttribute('data-minutes'), 10);
        window.HSCA_BANK.render();
        $('test-list').querySelector('.time-pill.is-active')?.focus({ preventScroll:true });
      } else if (action === 'pick-mode') {
        state.selectedModeByTest[testId] = btn.getAttribute('data-mode') || 'reading';
        window.HSCA_BANK.render();
        $('test-list').querySelector('.bank-mode[aria-pressed="true"]')?.focus({ preventScroll:true });
      } else if (action === 'practice-writing') {
        window.HSCA_BANK.startWriting(getTestById(testId), state);
        renderEssayView();
        switchView('essay');
      } else if (action === 'start-test') {
        startNewTest(testId);
      } else if (action === 'resume-test') {
        resumeTest(testId);
      } else if (action === 'restart-test') {
        var previousDraft = getDraft(testId);
        if (previousDraft && !window.confirm('Làm lại sẽ thay bản nháp của đề này, kể cả bài viết. Bạn muốn tiếp tục?')) return;
        startNewTest(testId, null, previousDraft);
      } else if (action === 'review-latest') {
        var latest = getLatestAttemptForTest(testId);
        if (latest) renderResultView(latest);
      }
    });

    // Full 90' part switcher & in-exam essay editor
    if ($('btn-part-reading')) {
      $('btn-part-reading').addEventListener('click', function () {
        switchExamPart('reading');
      });
    }
    if ($('btn-part-essay')) {
      $('btn-part-essay').addEventListener('click', function () {
        switchExamPart('essay');
      });
    }
    if ($('exam-essay-workspace')) {
      $('exam-essay-workspace').addEventListener('click', function (e) {
        if (e.target && e.target.id === 'btn-back-to-reading') {
          switchExamPart('reading');
        }
      });
      $('exam-essay-workspace').addEventListener('input', function (e) {
        var ta = e.target.closest('.exam-essay-textarea');
        if (!ta || !state.draft) return;
        var eid = ta.getAttribute('data-exam-essay-id');
        var slotKey = ta.getAttribute('data-slot') || 'c1';
        var txt = ta.value;
        if (!state.draft.essays) state.draft.essays = {};
        state.draft.essays[eid] = txt;
        saveDraft();

        var wc = countWords(txt);
        var currentTest = getTestById(state.activeTestId);
        var examEssay = currentTest && (currentTest.essays || []).find(function (essay) { return essay.id === eid; });
        var wcState = getEssayWordCountState(wc, slotKey, examEssay && examEssay.targetRange);
        var badge = $('exam-wc-badge-' + eid);
        var cc = $('exam-cc-val-' + eid);
        if (badge) {
          badge.className = 'word-count-badge ' + wcState.cls;
          badge.innerHTML = '<span id="exam-wc-val-' + escapeHtml(eid) + '">' + wc + '</span> chữ · ' + escapeHtml(wcState.label);
        }
        if (cc) cc.textContent = txt.length + ' ký tự';
      });
    }

    $('history-panel').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action="open-history-attempt"]');
      if (!btn) return;
      var attId = btn.getAttribute('data-attempt-id');
      var history = getHistory();
      for (var i = 0; i < history.length; i++) {
        if (history[i].attemptId === attId) {
          renderResultView(history[i]);
          break;
        }
      }
    });

    $('btn-clear-history').addEventListener('click', function () {
      if (window.confirm('Xóa toàn bộ lịch sử các lượt làm bài đã lưu trên trình duyệt này?')) {
        writeJson(STORAGE_KEYS.history, []);
        renderHome();
        try {
          window.dispatchEvent(new CustomEvent('hsca:attempt-saved', { detail: null }));
        } catch (e) {
          // Ignore
        }
      }
    });

    // Exam topbar & mobile tabs
    $('btn-exam-exit').addEventListener('click', function () {
      saveDraft();
      state.draft = null;
      window.HSCA_BANK.choose(state.activeTestId);
      renderHome();
      switchView('home');
    });

    $('btn-submit-exam').addEventListener('click', openSubmitConfirmation);
    $('btn-cancel-submit').addEventListener('click', function () {
      $('submit-modal').hidden = true;
    });
    $('btn-confirm-submit').addEventListener('click', function () {
      submitCurrentExam(false);
    });

    $('mobile-tab-passage').addEventListener('click', function () {
      setMobilePane('passage');
    });
    $('mobile-tab-questions').addEventListener('click', function () {
      setMobilePane('questions');
    });

    // Passage switcher tabs
    $('passage-tabs').addEventListener('click', function (e) {
      var tab = e.target.closest('.passage-tab');
      if (!tab) return;
      switchPassage(tab.getAttribute('data-passage-id'));
    });

    // Font size controls
    $('btn-font-dec').addEventListener('click', function () {
      applyFontSize(state.fontSize - 1);
    });
    $('btn-font-reset').addEventListener('click', function () {
      applyFontSize(18);
    });
    $('btn-font-inc').addEventListener('click', function () {
      applyFontSize(state.fontSize + 1);
    });

    // Highlight controls
    $('passage-body').addEventListener('mouseup', function () {
      setTimeout(function () {
        var captured = capturePassageSelection();
        var btn = $('floating-highlight-btn');
        if (!captured) {
          hideFloatingHighlightBtn();
          return;
        }
        state.pendingSelection = captured;
        var top = Math.max(70, captured.rect.top - 40);
        var left = Math.min(window.innerWidth - 110, Math.max(16, captured.rect.left + captured.rect.width / 2 - 42));
        btn.style.top = top + 'px';
        btn.style.left = left + 'px';
        btn.hidden = false;
      }, 10);
    });

    $('floating-highlight-btn').addEventListener('click', function () {
      if (state.pendingSelection) {
        applyHighlightSegments(state.pendingSelection);
      }
    });

    $('btn-highlight-selection').addEventListener('click', function () {
      var captured = capturePassageSelection() || state.pendingSelection;
      if (captured) {
        applyHighlightSegments(captured);
      }
    });

    $('btn-clear-highlights').addEventListener('click', function () {
      var test = getTestById(state.activeTestId);
      if (!test || !state.draft || !state.draft.highlights) return;
      state.draft.highlights[state.activePassageId] = [];
      saveDraft();
      renderActivePassage(test);
    });

    // Click existing highlight to remove or open figure lightbox
    $('passage-body').addEventListener('click', function (e) {
      var zoomBtn = e.target.closest('button[data-action="open-lightbox"]');
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute('data-src'),
          zoomBtn.getAttribute('data-alt'),
          zoomBtn.getAttribute('data-caption')
        );
        return;
      }

      var hl = e.target.closest('mark.user-hl');
      if (hl && state.draft && state.draft.highlights) {
        var idsStr = hl.getAttribute('data-hl-ids') || '';
        var idsToRemove = idsStr.split(',').map(function (x) {
          return parseInt(x, 10);
        });
        var arr = state.draft.highlights[state.activePassageId] || [];
        state.draft.highlights[state.activePassageId] = arr.filter(function (_, idx) {
          return idsToRemove.indexOf(idx) === -1;
        });
        saveDraft();
        var test = getTestById(state.activeTestId);
        if (test) renderActivePassage(test);
      }
    });

    // Passage modal also supports lightbox zoom on figure click
    $('passage-modal-body').addEventListener('click', function (e) {
      var zoomBtn = e.target.closest('button[data-action="open-lightbox"]');
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute('data-src'),
          zoomBtn.getAttribute('data-alt'),
          zoomBtn.getAttribute('data-caption')
        );
      }
    });

    // Question navigator
    $('question-navigator').addEventListener('click', function (e) {
      var btn = e.target.closest('.nav-q-btn');
      if (!btn) return;
      var qId = parseInt(btn.getAttribute('data-q-id'), 10);
      var pId = btn.getAttribute('data-passage-id');
      jumpToQuestion(qId, pId);
    });

    // Answer selection & Flag toggle
    $('question-list').addEventListener('change', function (e) {
      var radio = e.target.closest('.option-radio');
      if (!radio || !state.draft) return;
      var qId = parseInt(radio.getAttribute('data-q-id'), 10);
      // An old draft may already have an answer with no known first choice.
      if (!state.draft.answers[qId]) {
        if (!state.draft.firstAnswers) state.draft.firstAnswers = {};
        state.draft.firstAnswers[qId] = radio.value;
      }
      state.draft.answers[qId] = radio.value;
      saveDraft();

      var card = $('q-card-' + qId);
      if (card) {
        var items = card.querySelectorAll('.option-item');
        for (var i = 0; i < items.length; i++) {
          var input = items[i].querySelector('.option-radio');
          items[i].classList.toggle('is-selected', input && input.checked);
        }
      }

      var test = getTestById(state.activeTestId);
      if (test) {
        renderQuestionNavigator(test);
        updateExamProgress(test);
      }
    });

    $('question-list').addEventListener('click', function (e) {
      var flagBtn = e.target.closest('button[data-action="toggle-flag"]');
      if (!flagBtn || !state.draft) return;
      var qId = parseInt(flagBtn.getAttribute('data-q-id'), 10);
      var nextFlag = !state.draft.flagged[qId];
      state.draft.flagged[qId] = nextFlag;
      saveDraft();

      flagBtn.classList.toggle('is-flagged', nextFlag);
      flagBtn.setAttribute('aria-pressed', nextFlag ? 'true' : 'false');
      flagBtn.textContent = nextFlag ? 'Đã gắn cờ' : 'Gắn cờ xem lại';

      var test = getTestById(state.activeTestId);
      if (test) renderQuestionNavigator(test);
    });

    // Passage footer navigation
    $('btn-prev-passage').addEventListener('click', function () {
      var test = getTestById(state.activeTestId);
      if (!test) return;
      for (var i = 0; i < test.passages.length; i++) {
        if (test.passages[i].id === state.activePassageId && i > 0) {
          switchPassage(test.passages[i - 1].id);
          break;
        }
      }
    });

    $('btn-next-passage').addEventListener('click', function () {
      if ($('btn-next-passage').getAttribute('data-is-last') === 'true') {
        openSubmitConfirmation();
        return;
      }
      var test = getTestById(state.activeTestId);
      if (!test) return;
      for (var i = 0; i < test.passages.length; i++) {
        if (test.passages[i].id === state.activePassageId && i < test.passages.length - 1) {
          switchPassage(test.passages[i + 1].id);
          break;
        }
      }
    });

    // Result view controls
    if ($('btn-result-essay')) {
      $('btn-result-essay').addEventListener('click', function () {
        var attempt = state.lastAttempt;
        var test = attempt && getTestById(attempt.testId);
        if (!test || attempt.mode !== 'full90' || !test.essays || !test.essays.length) return;
        var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
        var revisions = window.HSCA_ESSAY_REVISIONS;
        test.essays.forEach(function (essay) {
          var id = attemptEssayId(attempt, essay);
          var text = (attempt.essays && attempt.essays[essay.id]) || '';
          if (!Object.prototype.hasOwnProperty.call(drafts, id)) drafts[id] = text;
          if (revisions) revisions.seedSubmitted(id, text, attempt.submittedAt);
        });
        writeJson(STORAGE_KEYS.essayDrafts, drafts);
        state.essayScenario = /xã hội/i.test(test.essays[0].typeLabel) ? 'scenarioB' : 'scenarioA';
        state.essaySubtab = 'studio';
        state.writingAttempt = { test: test, attempt: attempt };
        renderEssayView();
        switchView('essay');
      });
    }

    $('btn-result-home').addEventListener('click', function () {
      renderHome();
      switchView('home');
    });

    $('btn-result-retry').addEventListener('click', function () {
      if (state.activeTestId) {
        if (getDraft(state.activeTestId) && !window.confirm('Làm lại sẽ thay bản nháp hiện tại. Bạn muốn tiếp tục?')) return;
        clearDraft(state.activeTestId);
        startNewTest(state.activeTestId, state.lastAttempt && state.lastAttempt.mode);
      }
    });

    $('review-filters').addEventListener('click', function (e) {
      var pill = e.target.closest('.filter-pill');
      if (!pill) return;
      state.reviewFilter = pill.getAttribute('data-filter');
      updateFilterButtons();
      var test = attemptTest(state.lastAttempt);
      if (test && state.lastAttempt) {
        renderReviewQuestions(test, state.lastAttempt);
      }
    });

    $('review-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action="view-passage-modal"]');
      if (!btn) return;
      openPassageModal(btn.getAttribute('data-test-id'), btn.getAttribute('data-passage-id'));
    });

    // Essay Studio live word counter, auto-save, timers, outlines, center library & rubric checklist
    $('essay-list').addEventListener('input', function (e) {
      if (e.target && e.target.id === 'outline-search-input') {
        state.outlineFilters.query = e.target.value;
        var olWrap = $('outline-cards-wrap');
        if (olWrap) olWrap.innerHTML = buildCenterOutlinesHtml();
        return;
      }
      if (e.target && e.target.id === 'sample-search-input') {
        state.sampleFilters.query = e.target.value;
        var smWrap = $('sample-cards-wrap');
        if (smWrap) smWrap.innerHTML = buildSampleEssaysHtml();
        return;
      }

      var textarea = e.target.closest('.essay-textarea');
      if (!textarea) return;
      var essayId = textarea.getAttribute('data-essay-id');
      var slotKey = textarea.getAttribute('data-slot') || 'c1';
      var text = textarea.value;
      var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
      drafts[essayId] = text;
      writeJson(STORAGE_KEYS.essayDrafts, drafts);

      saveEssayAssessment(essayId, slotKey);
      var wc = countWords(text);
      var writing = state.writingAttempt;
      var submitted = writing && writing.test.essays[slotKey === 'c1' ? 0 : 1];
      var related = submitted || TESTS.flatMap(t => t.essays || []).find(x => x.id === essayId);
      var wcState = getEssayWordCountState(wc, slotKey, related && related.targetRange);
      var wcVal = $('wc-val-' + essayId);
      var wcStatus = $('wc-status-' + essayId);
      var ccVal = $('cc-val-' + essayId);
      var badge = $('wc-badge-' + essayId);
      if (wcVal) wcVal.textContent = String(wc);
      if (wcStatus) wcStatus.textContent = wcState.label;
      if (ccVal) ccVal.textContent = text.length + ' ký tự';
      if (badge) {
        badge.className = 'word-count-badge ' + wcState.cls;
      }
    });

    $('essay-list').addEventListener('change', function (e) {
      var cb = e.target.closest('input[data-action="toggle-rubric"]');
      if (!cb) return;
      var essayId = cb.getAttribute('data-essay-id');
      var slotKey = cb.getAttribute('data-slot-key');
      var rubricId = cb.getAttribute('data-rubric-id');
      var rubricState = readJson(STORAGE_KEYS.essayRubric, {});
      if (!rubricState[essayId]) rubricState[essayId] = {};
      rubricState[essayId][rubricId] = Boolean(cb.checked);
      writeJson(STORAGE_KEYS.essayRubric, rubricState);
      saveEssayAssessment(essayId, slotKey);

      var labelEl = cb.closest('.rubric-item');
      if (labelEl) labelEl.classList.toggle('is-checked', Boolean(cb.checked));

      var rubrics = window.HSCA_ESSAY_RUBRICS;
      var rDef = rubrics ? (slotKey === 'c1' ? rubrics.cau1 : rubrics.cau2) : null;
      var scoreEl = $('rubric-score-' + essayId);
      if (scoreEl && rDef) {
        var score = computeRubricScore(rDef, rubricState[essayId]);
        scoreEl.innerHTML = 'Ước lượng: <strong>' + formatViDecimal(score) + ' / ' + formatViDecimal(rDef.totalMax) + 'đ</strong>';
      }
    });

    $('essay-list').addEventListener('toggle', function (e) {
      var detailsEl = e.target;
      if (detailsEl && detailsEl.hasAttribute && detailsEl.hasAttribute('data-outline-slot')) {
        state.outlineOpenBySlot[detailsEl.getAttribute('data-outline-slot')] = Boolean(detailsEl.open);
      }
    }, true);

    $('essay-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');

      if (action === 'pick-essay-subtab') {
        state.essaySubtab = btn.getAttribute('data-subtab') || 'studio';
        renderEssayView();
        return;
      }
      if (action === 'filter-outlines') {
        var oKey = btn.getAttribute('data-filter-key');
        var oVal = btn.getAttribute('data-filter-val');
        if (oKey) state.outlineFilters[oKey] = oVal || 'all';
        renderEssayView();
        return;
      }
      if (action === 'filter-samples') {
        var sKey = btn.getAttribute('data-filter-key');
        var sVal = btn.getAttribute('data-filter-val');
        if (sKey) state.sampleFilters[sKey] = sVal || 'all';
        renderEssayView();
        return;
      }
      if (action === 'practice-sample-prompt') {
        var smId = btn.getAttribute('data-sample-id');
        var allSamples = Array.isArray(window.HSCA_SAMPLE_ESSAYS) ? window.HSCA_SAMPLE_ESSAYS : [];
        var pickedSample = null;
        for (var si = 0; si < allSamples.length; si++) {
          if (allSamples[si].id === smId) {
            pickedSample = allSamples[si];
            break;
          }
        }
        if (pickedSample) {
          state.writingAttempt = null;
          var targetSlotKey = pickedSample.length === '200' ? 'c1' : 'c2';
          if (pickedSample.type === 'NLXH' && targetSlotKey === 'c2') state.essayScenario = 'scenarioA';
          else if (pickedSample.type === 'NLVH' && targetSlotKey === 'c1') state.essayScenario = 'scenarioA';
          else if (pickedSample.type === 'NLXH' && targetSlotKey === 'c1') state.essayScenario = 'scenarioB';
          else if (pickedSample.type === 'NLVH' && targetSlotKey === 'c2') state.essayScenario = 'scenarioB';

          state.customPracticePrompt = {
            slotKey: targetSlotKey,
            id: pickedSample.id,
            label: pickedSample.title,
            source: pickedSample.sourceDoc,
            prompt: pickedSample.prompt,
            tips: (pickedSample.takeaways || []).join(' • ')
          };
          state.essaySubtab = 'studio';
          renderEssayView();
          var targetEl = document.querySelector('.essay-card[data-slot-key="' + targetSlotKey + '"]');
          if (targetEl && targetEl.scrollIntoView) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        return;
      }
      if (action === 'clear-custom-prompt') {
        state.customPracticePrompt = null;
        renderEssayView();
        return;
      }
      if (action === 'exit-writing-attempt') {
        state.writingAttempt = null;
        renderEssayView();
        return;
      }
      if (action === 'return-writing-result' && state.writingAttempt) {
        renderResultView(state.writingAttempt.attempt);
        return;
      }
      if (action === 'pick-scenario') {
        state.essayScenario = btn.getAttribute('data-scenario') || 'scenarioA';
        renderEssayView();
        return;
      }
      if (action === 'pick-essay-prompt') {
        var sk = state.essayScenario + '_' + btn.getAttribute('data-slot-key');
        state.selectedPromptBySlot[sk] = btn.getAttribute('data-prompt-id');
        renderEssayView();
        return;
      }
      if (action === 'pick-essay-outline') {
        var ok = state.essayScenario + '_' + btn.getAttribute('data-slot-key');
        state.selectedOutlineBySlot[ok] = btn.getAttribute('data-outline-id');
        state.outlineOpenBySlot[ok] = true;
        renderEssayView();
        return;
      }
      if (action === 'toggle-essay-timer') {
        toggleEssayTimer(btn.getAttribute('data-slot-key'));
        return;
      }
      if (action === 'reset-essay-timer') {
        resetEssayTimer(btn.getAttribute('data-slot-key'));
        return;
      }
      if (action === 'reset-rubric') {
        var rEid = btn.getAttribute('data-essay-id');
        var rubricState = readJson(STORAGE_KEYS.essayRubric, {});
        delete rubricState[rEid];
        writeJson(STORAGE_KEYS.essayRubric, rubricState);
        saveEssayAssessment(rEid, btn.closest('.essay-card').getAttribute('data-slot-key'));
        renderEssayView();
        return;
      }

      var essayId = btn.getAttribute('data-essay-id');
      var textarea = $('essay-input-' + essayId);
      if (!textarea) return;

      if (action === 'copy-essay') {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(textarea.value);
          var orig = btn.textContent;
          btn.textContent = 'Đã sao chép';
          setTimeout(function () {
            btn.textContent = orig;
          }, 1400);
        }
      } else if (action === 'clear-essay') {
        if (textarea.value && !window.confirm('Xóa bản nháp bài viết này?')) return;
        textarea.value = '';
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
      }
    });

    // Lightbox controls
    $('btn-zoom-in').addEventListener('click', function () {
      state.lightboxZoom = Math.min(2.5, Math.round((state.lightboxZoom + 0.25) * 100) / 100);
      applyLightboxZoom();
    });
    $('btn-zoom-out').addEventListener('click', function () {
      state.lightboxZoom = Math.max(0.75, Math.round((state.lightboxZoom - 0.25) * 100) / 100);
      applyLightboxZoom();
    });
    $('btn-zoom-reset').addEventListener('click', function () {
      state.lightboxZoom = 1;
      applyLightboxZoom();
    });
    $('btn-lightbox-close').addEventListener('click', closeLightbox);
    $('lightbox-modal').addEventListener('click', function (e) {
      if (e.target === $('lightbox-modal')) closeLightbox();
    });

    // Passage modal & Submit modal backdrop close + Escape key
    $('btn-passage-modal-close').addEventListener('click', function () {
      $('passage-modal').hidden = true;
    });
    $('passage-modal').addEventListener('click', function (e) {
      if (e.target === $('passage-modal')) $('passage-modal').hidden = true;
    });
    $('submit-modal').addEventListener('click', function (e) {
      if (e.target === $('submit-modal')) $('submit-modal').hidden = true;
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('lightbox-modal').hidden) closeLightbox();
        else if (!$('passage-modal').hidden) $('passage-modal').hidden = true;
        else if (!$('submit-modal').hidden) $('submit-modal').hidden = true;
      }
    });
  }

  // =========================================================
  // PUBLIC BRIDGE API (for study.js)
  // =========================================================
  function getGenreStats() {
    var history = getHistory();
    if (!history.length) {
      return {
        isBaseline: true,
        sourceLabel: 'Gợi ý bắt đầu. Nộp một đề để nhận gợi ý theo kết quả của bạn.',
        genres: []
      };
    }

    var map = Object.create(null);
    for (var i = 0; i < history.length; i++) {
      var att = history[i];
      var rows = att.breakdown || [];
      for (var b = 0; b < rows.length; b++) {
        var r = rows[b];
        if (!map[r.category]) {
          map[r.category] = { category: r.category, correct: 0, total: 0 };
        }
        map[r.category].correct += r.correct || 0;
        map[r.category].total += r.total || 0;
      }
    }

    var genres = Object.keys(map).map(function (cat) {
      var item = map[cat];
      var pct = item.total ? Math.round((item.correct / item.total) * 1000) / 10 : 0;
      return {
        category: item.category,
        correct: item.correct,
        total: item.total,
        pct: pct
      };
    });

    return {
      isBaseline: false,
      sourceLabel: 'Tổng hợp từ ' + history.length + ' lượt thi thử đã nộp',
      genres: genres
    };
  }

  window.HSCA_APP = {
    startTestById: function (testId, mode) {
      clearDraft(testId);
      startNewTest(testId, mode);
    },
    passageHtml: buildPassageBlocksHtml,
    prepareTest: function (testId, mode) {
      window.HSCA_BANK.choose(testId);
      state.selectedModeByTest[testId] = mode;
      renderHome();
      switchView('home');
      var card = document.querySelector('article[data-test-id="' + testId + '"]');
      if (card) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    },
    openWriting: function (scenario) {
      state.writingAttempt = null;
      state.essaySubtab = 'studio';
      state.essayScenario = scenario;
      renderEssayView();
      switchView('essay');
    },
    getHistory: getHistory,
    getTests: function () {
      return TESTS;
    },
    getGenreStats: getGenreStats,
    switchView: switchView,
    migrateLegacyData: migrateLegacyData,
    applyTheme: applyTheme,
    refreshHome: renderHome,
    saveEssayAssessment: saveEssayAssessment,
    refreshEssay: renderEssayView,
    openEssaySubtab: function (subtab) {
      state.essaySubtab = subtab || 'studio';
      renderEssayView();
      switchView('essay');
    },
    openPassageModal: openPassageModal,
    openLightbox: openLightbox,
    escapeHtml: escapeHtml
  };

  function migrateLegacyData() {
    try {
      var oldHistory = getHistory();
      oldHistory.forEach(function (a) {
        if (a.testId === 'spt-2025-chinh-thuc' && a.totalQuestions === 10) a.testId = 'spt-2025-legacy-10';
      });
      writeJson(STORAGE_KEYS.history, oldHistory);
      var errorMap = readJson('hsca_error_log_v1', {});
      if (readJson('hsca_data_version_v1', 0) !== 2) {
        Object.keys(errorMap).forEach(function (key) {
          if (key.indexOf('exam:spt-2025-chinh-thuc:') === 0) {
            var nextKey = key.replace('spt-2025-chinh-thuc', 'spt-2025-legacy-10');
            errorMap[nextKey] = errorMap[key]; errorMap[nextKey].key = nextKey; delete errorMap[key];
          }
        });
        writeJson('hsca_error_log_v1', errorMap);
      }
      writeJson('hsca_data_version_v1', 2);
      var oldDraft = getDraft('spt-2025-chinh-thuc');
      if (oldDraft && !oldDraft.dataVersion) {
        oldDraft.testId = 'spt-2025-legacy-10';
        writeJson(STORAGE_KEYS.draftPrefix + oldDraft.testId, oldDraft);
        clearDraft('spt-2025-chinh-thuc');
      }
    } catch (migrationError) {}
  }

  // =========================================================
  // INIT
  // =========================================================
  function init() {
    var savedTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(savedTheme);
    setupDisplaySize();

    try {
      var savedFont = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize), 10);
      applyFontSize(!isNaN(savedFont) ? savedFont : 18);
    } catch (e) {
      applyFontSize(18);
    }

    migrateLegacyData();
    bindEvents();
    window.HSCA_BANK.openLink();
    renderHome();
    if (!window.HSCA_LOGIC.openLink()) {
      if (window.location && window.location.hash === '#phong-viet') {
        window.HSCA_APP.openEssaySubtab('studio');
      } else {
        switchView('home');
        if (/^#de-(0[1-8]|goc)$/.test(window.location?.hash)) $('test-list-heading').scrollIntoView({block:'start'});
      }
    }
    window.addEventListener('hashchange', function () {
      if (state.currentView === 'exam' || window.HSCA_CLASSROOM?.openLink() || window.HSCA_LOGIC.openLink()) return;
      if (state.currentView === 'plan' && !window.location.hash) { renderHome(); switchView('home'); return; }
      if (state.currentView === 'logic') {
        if (window.location.hash === '#phong-viet') return window.HSCA_APP.openEssaySubtab('studio');
        renderHome();
        switchView('home');
      }
      window.HSCA_BANK.openLink();
    });
  }

  init();
})();
