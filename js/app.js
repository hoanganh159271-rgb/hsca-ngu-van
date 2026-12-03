(function () {
  'use strict';

  var TESTS = Array.isArray(window.HSCA_TESTS) ? window.HSCA_TESTS : [];

  var STORAGE_KEYS = {
    theme: 'hsca_theme',
    fontSize: 'hsca_font_size',
    history: 'hsca_history_v1',
    essayDrafts: 'hsca_essay_drafts_v1',
    draftPrefix: 'hsca_draft_v1_'
  };

  var state = {
    currentView: 'home', // 'home' | 'exam' | 'result' | 'essay'
    selectedMinutesByTest: {},
    activeTestId: null,
    activePassageId: null,
    draft: null,
    timerId: null,
    lastAttempt: null,
    reviewFilter: 'all',
    fontSize: 18,
    lightboxZoom: 1,
    pendingSelection: null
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
      if (TESTS[i].id === testId) return TESTS[i];
    }
    return TESTS[0] || null;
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
    var label = document.querySelector('#btn-theme-main .theme-label');
    if (label) {
      label.textContent = theme === 'dark' ? 'Giao diện sáng' : 'Giao diện tối';
    }
  }

  function toggleTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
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
    state.currentView = viewName;
    var isExam = viewName === 'exam';
    $('main-header').hidden = isExam;
    $('view-home').hidden = viewName !== 'home';
    $('view-exam').hidden = viewName !== 'exam';
    $('view-result').hidden = viewName !== 'result';
    $('view-essay').hidden = viewName !== 'essay';
    if ($('view-study')) $('view-study').hidden = viewName !== 'study';
    if ($('view-study-detail')) $('view-study-detail').hidden = viewName !== 'study-detail';
    if ($('view-radar')) $('view-radar').hidden = viewName !== 'radar';

    var activeTabKey = viewName === 'study-detail' ? 'study' : viewName;
    var tabs = document.querySelectorAll('.nav-tab');
    for (var i = 0; i < tabs.length; i++) {
      var navTarget = tabs[i].getAttribute('data-nav');
      tabs[i].classList.toggle('is-active', navTarget === activeTabKey);
    }

    if (!isExam) {
      stopTimer();
      hideFloatingHighlightBtn();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // =========================================================
  // HOME VIEW
  // =========================================================
  function renderHome() {
    var container = $('test-list');
    if (!container) return;

    if (!TESTS.length) {
      container.innerHTML = '<p class="empty-state">Chưa có dữ liệu đề thi trong <code>data/tests.js</code>.</p>';
      return;
    }

    var html = '';
    for (var i = 0; i < TESTS.length; i++) {
      var test = TESTS[i];
      var draft = getDraft(test.id);
      var latest = getLatestAttemptForTest(test.id);
      var selectedMins = state.selectedMinutesByTest[test.id];
      if (selectedMins === undefined) {
        selectedMins = test.defaultMinutes;
        state.selectedMinutesByTest[test.id] = selectedMins;
      }

      var answeredInDraft = draft && draft.answers ? Object.keys(draft.answers).length : 0;

      html += '<article class="test-card" data-test-id="' + escapeHtml(test.id) + '">';
      html += '  <div class="test-card-top">';
      html += '    <div>';
      html += '      <h3 class="test-card-title">' + escapeHtml(test.code + ': ' + test.title) + '</h3>';
      html += '      <p class="test-card-sub">' + escapeHtml(test.subtitle) + '</p>';
      html += '    </div>';
      html += '  </div>';

      html += '  <ul class="test-meta-list">';
      html += '    <li class="meta-chip">' + test.totalQuestions + ' câu trắc nghiệm</li>';
      for (var p = 0; p < test.passages.length; p++) {
        var ps = test.passages[p];
        html += '    <li class="meta-chip">' + escapeHtml(ps.category) + ' (Câu ' + ps.questionRange[0] + '–' + ps.questionRange[1] + ')</li>';
      }
      html += '  </ul>';

      if (latest) {
        var lvl = getDiagnosticLevel(latest.correctCount, latest.totalQuestions);
        html += '  <div class="latest-attempt-bar">';
        html += '    <div class="latest-stats">';
        html += '      <span>Bài gần nhất: <strong>' + latest.correctCount + '/' + latest.totalQuestions + ' câu</strong></span>';
        html += '      <span>Điểm: <strong>' + formatScore10(latest.correctCount, latest.totalQuestions) + '/10</strong></span>';
        html += '      <span>Thời gian: <strong>' + formatDuration(latest.elapsedSeconds) + '</strong></span>';
        html += '      <span class="level-tag level-' + lvl.code + '">' + escapeHtml(lvl.label) + '</span>';
        html += '    </div>';
        html += '    <div class="test-actions">';
        html += '      <button type="button" class="btn btn-outline btn-sm" data-action="review-latest" data-test-id="' + escapeHtml(test.id) + '">Xem lại bài làm gần nhất</button>';
        html += '      <button type="button" class="btn btn-ghost btn-sm" data-action="restart-test" data-test-id="' + escapeHtml(test.id) + '">Làm lại từ đầu</button>';
        html += '    </div>';
        html += '  </div>';
      }

      html += '  <div class="test-setup-row">';
      html += '    <div class="time-selector" role="group" aria-label="Chọn thời gian làm bài">';
      html += '      <span class="time-selector-label">Thời gian:</span>';
      for (var t = 0; t < test.timeOptions.length; t++) {
        var mins = test.timeOptions[t];
        var label = mins === 0 ? 'Không giới hạn' : mins + ' phút';
        var activeCls = selectedMins === mins ? ' is-active' : '';
        html += '      <button type="button" class="time-pill' + activeCls + '" data-action="pick-time" data-test-id="' + escapeHtml(test.id) + '" data-minutes="' + mins + '">' + label + '</button>';
      }
      html += '    </div>';

      html += '    <div class="test-actions">';
      if (draft) {
        html += '      <button type="button" class="btn btn-primary" data-action="resume-test" data-test-id="' + escapeHtml(test.id) + '">Tiếp tục làm bài (' + answeredInDraft + '/' + test.totalQuestions + ')</button>';
        html += '      <button type="button" class="btn btn-outline" data-action="restart-test" data-test-id="' + escapeHtml(test.id) + '">Làm lại từ đầu</button>';
      } else {
        html += '      <button type="button" class="btn btn-primary" data-action="start-test" data-test-id="' + escapeHtml(test.id) + '">Bắt đầu làm bài</button>';
      }
      html += '    </div>';
      html += '  </div>';
      html += '</article>';
    }

    container.innerHTML = html;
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
    html += '<th>Thời điểm nộp</th><th>Đề thi</th><th>Số câu đúng</th><th>Điểm (thang 10)</th><th>Thời gian làm</th><th>Mức xuất phát</th><th>Thao tác</th>';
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
  // EXAM LOGIC (SPLIT-SCREEN)
  // =========================================================
  function startNewTest(testId) {
    var test = getTestById(testId);
    if (!test) return;

    var mins = state.selectedMinutesByTest[testId];
    if (mins === undefined) mins = test.defaultMinutes;

    state.activeTestId = test.id;
    state.activePassageId = test.passages[0].id;
    state.draft = {
      testId: test.id,
      durationSeconds: mins > 0 ? mins * 60 : 0,
      elapsedSeconds: 0,
      activePassageId: test.passages[0].id,
      answers: {},
      flagged: {},
      highlights: {} // { nl1: [ { blockIdx, start, end } ], ... }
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
    state.activeTestId = test.id;
    state.draft = draft;
    state.activePassageId = draft.activePassageId || test.passages[0].id;
    openExamView(test);
  }

  function openExamView(test) {
    $('exam-title-text').textContent = test.code + ': ' + test.title;
    if ($('exam-total-count')) $('exam-total-count').textContent = String(test.totalQuestions);
    if ($('mobile-total-count')) $('mobile-total-count').textContent = String(test.totalQuestions);
    if ($('navigator-title-text')) $('navigator-title-text').textContent = 'Bảng câu hỏi (1–' + test.totalQuestions + ')';
    setMobilePane('passage');
    switchView('exam');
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
      html += escapeHtml(p.shortLabel);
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

    var msg = 'Bạn đã trả lời ' + answered + '/' + test.totalQuestions + ' câu';
    if (unanswered > 0) {
      msg += ' (còn ' + unanswered + ' câu chưa chọn đáp án)';
    }
    if (flagged > 0) {
      msg += ', đang gắn cờ xem lại ' + flagged + ' câu';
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

    var attempt = {
      attemptId: 'att_' + Date.now(),
      testId: test.id,
      testTitle: test.code + ': ' + test.title,
      submittedAt: new Date().toISOString(),
      elapsedSeconds: state.draft.elapsedSeconds,
      durationSeconds: state.draft.durationSeconds,
      timedOut: Boolean(isAutoTimeout),
      correctCount: correctCount,
      totalQuestions: test.totalQuestions,
      answers: Object.assign({}, state.draft.answers),
      flagged: Object.assign({}, state.draft.flagged),
      breakdown: test.passages.map(function (ps) {
        return breakdownMap[ps.id];
      })
    };

    saveAttemptToHistory(attempt);
    clearDraft(test.id);
    state.draft = null;
    state.lastAttempt = attempt;
    state.reviewFilter = 'all';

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
  function renderResultView(attempt) {
    var test = getTestById(attempt.testId);
    if (!test) return;

    state.lastAttempt = attempt;
    state.activeTestId = test.id;

    $('result-test-title').textContent = 'Kết quả: ' + test.code + ' – ' + test.title;
    $('result-timestamp').textContent = 'Nộp bài lúc ' + formatDateTime(attempt.submittedAt) + (attempt.timedOut ? ' (Tự động nộp khi hết giờ)' : '');
    $('res-correct-count').textContent = attempt.correctCount + '/' + attempt.totalQuestions;
    $('res-score-10').textContent = formatScore10(attempt.correctCount, attempt.totalQuestions);
    $('res-duration').textContent = formatDuration(attempt.elapsedSeconds);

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

      html += '  <div class="review-explanation"><strong>Lời giải:</strong> ' + escapeHtml(q.explanation) + '</div>';
      html += '</article>';
    }

    if (!shown) {
      html = '<div class="review-card"><p class="empty-state" style="padding:0;">Không có câu hỏi nào thuộc bộ lọc này.</p></div>';
    }

    container.innerHTML = html;
  }

  // =========================================================
  // ESSAY TAB (TỰ LUẬN HSCA THAM KHẢO)
  // =========================================================
  function countWords(text) {
    var trimmed = (text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).filter(Boolean).length;
  }

  function findEssayById(essayId) {
    for (var t = 0; t < TESTS.length; t++) {
      var list = TESTS[t].essays || [];
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === essayId) return list[i];
      }
    }
    return null;
  }

  function renderEssayView() {
    var container = $('essay-list');
    var allGroups = [];
    for (var t = 0; t < TESTS.length; t++) {
      if (TESTS[t].essays && TESTS[t].essays.length) {
        allGroups.push({ test: TESTS[t], essays: TESTS[t].essays });
      }
    }
    if (!allGroups.length) {
      container.innerHTML = '<p class="empty-state">Chưa có đề tự luận tham khảo.</p>';
      return;
    }

    var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
    var html = '';

    for (var gIdx = 0; gIdx < allGroups.length; gIdx++) {
      var group = allGroups[gIdx];
      html += '<section class="essay-test-group">';
      html += '  <h2 class="essay-group-heading">' + escapeHtml(group.test.code + ': ' + group.test.title) + '</h2>';

      for (var i = 0; i < group.essays.length; i++) {
        var essay = group.essays[i];
        var savedText = drafts[essay.id] || '';
        var wc = countWords(savedText);
        var rangeCls = getWordCountClass(wc, essay.targetRange);

        html += '<article class="essay-card" data-essay-id="' + escapeHtml(essay.id) + '">';
        html += '  <div class="essay-card-head">';
        html += '    <span class="passage-genre-tag">' + escapeHtml(essay.label + ' · ' + essay.typeLabel) + '</span>';
        html += '    <span class="passage-range-tag">Dung lượng mục tiêu: ' + essay.targetRange[0] + '–' + essay.targetRange[1] + ' chữ</span>';
        html += '  </div>';
        html += '  <p class="essay-prompt">' + escapeHtml(essay.prompt) + '</p>';

        html += '  <div class="essay-editor-bar">';
        html += '    <div class="word-counter-group">';
        html += '      <span class="word-count-badge ' + rangeCls + '" id="wc-badge-' + escapeHtml(essay.id) + '"><span id="wc-val-' + escapeHtml(essay.id) + '">' + wc + '</span> chữ</span>';
        html += '      <span class="questions-hint" id="cc-val-' + escapeHtml(essay.id) + '">' + savedText.length + ' ký tự</span>';
        html += '    </div>';
        html += '    <div class="test-actions">';
        html += '      <button type="button" class="btn btn-outline btn-xs" data-action="copy-essay" data-essay-id="' + escapeHtml(essay.id) + '">Sao chép bài viết</button>';
        html += '      <button type="button" class="btn btn-ghost btn-xs" data-action="clear-essay" data-essay-id="' + escapeHtml(essay.id) + '">Xóa nháp</button>';
        html += '    </div>';
        html += '  </div>';

        html += '  <textarea class="essay-textarea" id="essay-input-' + escapeHtml(essay.id) + '" data-essay-id="' + escapeHtml(essay.id) + '" placeholder="Nhập bài viết của bạn tại đây để đếm số từ trực tiếp...">' + escapeHtml(savedText) + '</textarea>';

        html += '  <details class="essay-details">';
        html += '    <summary>Gợi ý triển khai &amp; Bảng kiểm đánh giá (tham khảo)</summary>';
        html += '    <div class="essay-guide-cols">';
        html += '      <div><h3>Gợi ý triển khai</h3><ul>';
        for (var g = 0; g < essay.guidelines.length; g++) {
          html += '<li>' + escapeHtml(essay.guidelines[g]) + '</li>';
        }
        html += '      </ul></div>';
        html += '      <div><h3>Bảng kiểm đánh giá</h3><ul>';
        for (var r = 0; r < essay.rubric.length; r++) {
          html += '<li>' + escapeHtml(essay.rubric[r]) + '</li>';
        }
        html += '      </ul></div>';
        html += '    </div>';
        html += '  </details>';
        html += '</article>';
      }

      html += '</section>';
    }

    container.innerHTML = html;
  }

  function getWordCountClass(wc, range) {
    if (!wc || !range) return '';
    if (wc >= range[0] && wc <= range[1]) return 'is-in-range';
    if (wc > range[1]) return 'is-over-range';
    return '';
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
    var test = getTestById(testId);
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

    // Home interactions
    $('test-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      var testId = btn.getAttribute('data-test-id');

      if (action === 'pick-time') {
        state.selectedMinutesByTest[testId] = parseInt(btn.getAttribute('data-minutes'), 10);
        renderHome();
      } else if (action === 'start-test') {
        startNewTest(testId);
      } else if (action === 'resume-test') {
        resumeTest(testId);
      } else if (action === 'restart-test') {
        clearDraft(testId);
        startNewTest(testId);
      } else if (action === 'review-latest') {
        var latest = getLatestAttemptForTest(testId);
        if (latest) renderResultView(latest);
      }
    });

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
    $('btn-result-home').addEventListener('click', function () {
      renderHome();
      switchView('home');
    });

    $('btn-result-retry').addEventListener('click', function () {
      if (state.activeTestId) {
        clearDraft(state.activeTestId);
        startNewTest(state.activeTestId);
      }
    });

    $('review-filters').addEventListener('click', function (e) {
      var pill = e.target.closest('.filter-pill');
      if (!pill) return;
      state.reviewFilter = pill.getAttribute('data-filter');
      updateFilterButtons();
      var test = getTestById(state.lastAttempt.testId);
      if (test && state.lastAttempt) {
        renderReviewQuestions(test, state.lastAttempt);
      }
    });

    $('review-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action="view-passage-modal"]');
      if (!btn) return;
      openPassageModal(btn.getAttribute('data-test-id'), btn.getAttribute('data-passage-id'));
    });

    // Essay live word counter & auto-save
    $('essay-list').addEventListener('input', function (e) {
      var textarea = e.target.closest('.essay-textarea');
      if (!textarea) return;
      var essayId = textarea.getAttribute('data-essay-id');
      var text = textarea.value;
      var drafts = readJson(STORAGE_KEYS.essayDrafts, {});
      drafts[essayId] = text;
      writeJson(STORAGE_KEYS.essayDrafts, drafts);

      var wc = countWords(text);
      var essayObj = findEssayById(essayId);
      var wcVal = $('wc-val-' + essayId);
      var ccVal = $('cc-val-' + essayId);
      var badge = $('wc-badge-' + essayId);
      if (wcVal) wcVal.textContent = String(wc);
      if (ccVal) ccVal.textContent = text.length + ' ký tự';
      if (badge && essayObj) {
        badge.className = 'word-count-badge ' + getWordCountClass(wc, essayObj.targetRange);
      }
    });

    $('essay-list').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');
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
        sourceLabel: 'Hồ sơ chẩn đoán đầu vào (tham chiếu Test đầu vào H-SCA)',
        genres: [
          { category: 'Văn bản thông tin', correct: 5, total: 5, pct: 100 },
          { category: 'Văn bản nghị luận xã hội', correct: 5, total: 7, pct: 71.4 },
          { category: 'Văn bản nghệ thuật - Thơ', correct: 5, total: 8, pct: 62.5 }
        ]
      };
    }

    var map = {};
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
    startTestById: function (testId) {
      clearDraft(testId);
      startNewTest(testId);
    },
    getHistory: getHistory,
    getTests: function () {
      return TESTS;
    },
    getGenreStats: getGenreStats,
    switchView: switchView,
    refreshHome: renderHome,
    openLightbox: openLightbox,
    escapeHtml: escapeHtml
  };

  // =========================================================
  // INIT
  // =========================================================
  function init() {
    var savedTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(savedTheme);

    try {
      var savedFont = parseInt(localStorage.getItem(STORAGE_KEYS.fontSize), 10);
      applyFontSize(!isNaN(savedFont) ? savedFont : 18);
    } catch (e) {
      applyFontSize(18);
    }

    bindEvents();
    renderHome();
    switchView('home');
  }

  init();
})();