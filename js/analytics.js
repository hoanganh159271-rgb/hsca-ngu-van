(function () {
  'use strict';

  var ERROR_LOG_KEY = 'hsca_error_log_v1';
  var MODULES = Array.isArray(window.HSCA_READING_MODULES) ? window.HSCA_READING_MODULES : [];

  var ui = {
    errorFilter: 'active', // 'active' | 'resolved' | 'all'
    radarSearch: '',
    radarModuleFilter: 'all',
    quiz: null // { keys: [...], index: 0, picked: null, graded: false, resolvedNow: 0, roundCorrect: 0, done: false }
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

  function foldVi(str) {
    if (window.HSCA_STUDY && typeof window.HSCA_STUDY.foldVietnamese === 'function') {
      return window.HSCA_STUDY.foldVietnamese(str);
    }
    return String(str == null ? '' : str).toLowerCase();
  }

  function loadErrorLog() {
    try {
      var raw = localStorage.getItem(ERROR_LOG_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveErrorLog(logMap) {
    try {
      localStorage.setItem(ERROR_LOG_KEY, JSON.stringify(logMap));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function mapCategoryToModuleId(category, fallbackModId) {
    if (fallbackModId) return fallbackModId;
    var cat = (category || '').toLowerCase();
    if (cat.indexOf('thơ') !== -1) return 'cd1-tho';
    if (cat.indexOf('nghị luận') !== -1) return 'cd2-nghi-luan';
    if (cat.indexOf('thông tin') !== -1) return 'cd3-thong-tin';
    if (cat.indexOf('truyện') !== -1) return 'cd4-truyen';
    if (cat.indexOf('kí') !== -1) return 'cd5-ki';
    if (cat.indexOf('kịch') !== -1 || cat.indexOf('sân khấu') !== -1) return 'cd6-san-khau';
    if (cat.indexOf('tiếng việt') !== -1 || cat.indexOf('từ') !== -1) return 'cd7-tieng-viet-bptt';
    return 'cd8-tac-gia-de';
  }

  function extractPassageExcerptFromTestPassage(passage) {
    if (!passage || !Array.isArray(passage.blocks)) return '';
    var parts = [];
    for (var i = 0; i < passage.blocks.length; i++) {
      var b = passage.blocks[i];
      if (b.type === 'paragraph' && b.text) {
        parts.push(b.text);
      } else if (b.type === 'stanza' && Array.isArray(b.lines)) {
        parts.push(b.lines.join('\n'));
      }
      if (parts.join('\n\n').length > 900) break;
    }
    var joined = parts.join('\n\n');
    return joined.length > 900 ? joined.slice(0, 900) + '…' : joined;
  }

  function extractPassageExcerptFromStudyPassage(passage) {
    if (!passage || !Array.isArray(passage.paragraphs)) return '';
    var joined = passage.paragraphs.join('\n\n');
    return joined.length > 900 ? joined.slice(0, 900) + '…' : joined;
  }

  function upsertWrongEntry(logMap, item) {
    var prev = logMap[item.key];
    logMap[item.key] = {
      key: item.key,
      sourceType: item.sourceType,
      sourceLabel: item.sourceLabel,
      moduleId: item.moduleId,
      category: item.category,
      passageTitle: item.passageTitle || '',
      passageExcerpt: item.passageExcerpt || '',
      prompt: item.prompt,
      quote: item.quote || null,
      options: item.options,
      answer: item.answer,
      lastWrongPick: item.lastWrongPick || null,
      explanation: item.explanation || '',
      distractorNote: item.distractorNote || '',
      wrongCount: prev ? (prev.wrongCount || 1) + 1 : 1,
      consecutiveCorrect: 0,
      status: 'active',
      updatedAt: new Date().toISOString()
    };
  }

  function recordCorrectForKey(logMap, key) {
    var entry = logMap[key];
    if (!entry) return false;
    var nextStreak = (entry.consecutiveCorrect || 0) + 1;
    entry.consecutiveCorrect = nextStreak;
    entry.updatedAt = new Date().toISOString();
    if (nextStreak >= 2) {
      entry.status = 'resolved';
      return true;
    }
    return false;
  }

  function syncExamAttempt(test, attempt) {
    if (!test || !attempt || !Array.isArray(test.questions)) return;
    var logMap = loadErrorLog();
    var pMap = {};
    for (var p = 0; p < (test.passages || []).length; p++) {
      pMap[test.passages[p].id] = test.passages[p];
    }

    for (var i = 0; i < test.questions.length; i++) {
      var q = test.questions[i];
      var userAns = attempt.answers && attempt.answers[q.id] ? attempt.answers[q.id] : null;
      var key = 'exam:' + test.id + ':q' + q.id;
      var ps = pMap[q.passageId] || {};

      if (userAns !== q.answer) {
        upsertWrongEntry(logMap, {
          key: key,
          sourceType: 'exam',
          sourceLabel: test.code + ' · Câu ' + q.id + ' (' + (ps.category || 'Đọc hiểu') + ')',
          moduleId: mapCategoryToModuleId(ps.category, null),
          category: ps.category || 'Đọc hiểu tổng hợp',
          passageTitle: ps.title || ps.label || '',
          passageExcerpt: extractPassageExcerptFromTestPassage(ps),
          prompt: q.prompt,
          quote: q.quote || null,
          options: q.options,
          answer: q.answer,
          lastWrongPick: userAns,
          explanation: q.explanation || '',
          distractorNote: q.distractorNote || ''
        });
      } else if (logMap[key] && logMap[key].status === 'active') {
        recordCorrectForKey(logMap, key);
      }
    }
    saveErrorLog(logMap);
  }

  function syncPracticeResults(mod, ansMap) {
    if (!mod || !mod.practice || !Array.isArray(mod.practice.questions)) return;
    var logMap = loadErrorLog();
    var pMap = {};
    var passages = mod.practice.passages || [];
    for (var p = 0; p < passages.length; p++) {
      pMap[passages[p].id] = passages[p];
    }

    var questions = mod.practice.questions;
    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var picked = ansMap ? ansMap[q.id] : null;
      if (!picked) continue;
      var key = 'study:' + mod.id + ':q' + q.id;
      var ps = pMap[q.passageId] || passages[0] || {};

      if (picked !== q.answer) {
        upsertWrongEntry(logMap, {
          key: key,
          sourceType: 'study',
          sourceLabel: mod.code + ' · Câu ' + q.id,
          moduleId: mod.id,
          category: mod.genreKey || mod.title,
          passageTitle: ps.title || '',
          passageExcerpt: extractPassageExcerptFromStudyPassage(ps),
          prompt: q.prompt,
          quote: q.quote || null,
          options: q.options,
          answer: q.answer,
          lastWrongPick: picked,
          explanation: q.explanation || '',
          distractorNote: q.distractorNote || ''
        });
      } else if (logMap[key] && logMap[key].status === 'active') {
        recordCorrectForKey(logMap, key);
      }
    }
    saveErrorLog(logMap);
  }

  // =========================================================
  // COMBINED COMPETENCY DASHBOARD (EXAM + MINI-PRACTICE)
  // =========================================================
  function getCombinedCompetency() {
    var history = window.HSCA_APP ? window.HSCA_APP.getHistory() : [];
    var studyState = window.HSCA_STUDY ? window.HSCA_STUDY.loadStudyState() : { practiceAnswers: {} };
    var modulesList = window.HSCA_STUDY ? window.HSCA_STUDY.getModules() : MODULES;

    var catMap = {};
    var totalExamAttempts = history.length;
    var totalPracticeAnswered = 0;

    // 1. Aggregate Exam Room Attempts
    for (var h = 0; h < history.length; h++) {
      var rows = history[h].breakdown || [];
      for (var b = 0; b < rows.length; b++) {
        var r = rows[b];
        if (!catMap[r.category]) {
          catMap[r.category] = { category: r.category, correct: 0, total: 0 };
        }
        catMap[r.category].correct += r.correct || 0;
        catMap[r.category].total += r.total || 0;
      }
    }

    // 2. Aggregate Mini-Practice Answered Items
    var pAnswers = studyState.practiceAnswers || {};
    for (var m = 0; m < modulesList.length; m++) {
      var mod = modulesList[m];
      var ansMap = pAnswers[mod.id] || {};
      var qs = (mod.practice && mod.practice.questions) || [];
      var catName = mod.genreKey || mod.title;
      for (var q = 0; q < qs.length; q++) {
        var picked = ansMap[qs[q].id];
        if (!picked) continue;
        totalPracticeAnswered += 1;
        if (!catMap[catName]) {
          catMap[catName] = { category: catName, correct: 0, total: 0 };
        }
        catMap[catName].total += 1;
        if (picked === qs[q].answer) {
          catMap[catName].correct += 1;
        }
      }
    }

    // Default First-Visit Baseline
    if (totalExamAttempts === 0 && totalPracticeAnswered === 0) {
      return {
        isBaseline: true,
        sourceLabel: 'Hồ sơ chẩn đoán đầu vào mặc định (Thông tin 100% · Nghị luận 71,4% · Thơ 62,5%)',
        pinnedTitle: 'Cần học ngay: Thơ & Văn bản Nghị luận',
        pinnedDesc: 'Kết quả đầu vào cho thấy Đọc hiểu Thơ (62,5%) và Văn bản Nghị luận (71,4%) cần được ưu tiên khắc phục trước khi bước vào luyện đề full 90 phút.',
        pinnedModules: [
          { moduleId: 'cd1-tho', label: 'Học ngay CĐ1: Đọc hiểu Thơ (62,5%)' },
          { moduleId: 'cd2-nghi-luan', label: 'Học ngay CĐ2: Văn bản Nghị luận (71,4%)' }
        ],
        genres: [
          { category: 'Văn bản thông tin', correct: 5, total: 5, pct: 100 },
          { category: 'Văn bản nghị luận xã hội', correct: 5, total: 7, pct: 71.4 },
          { category: 'Văn bản nghệ thuật - Thơ', correct: 5, total: 8, pct: 62.5 }
        ]
      };
    }

    var genres = Object.keys(catMap).map(function (cat) {
      var item = catMap[cat];
      var pct = item.total ? Math.round((item.correct / item.total) * 1000) / 10 : 0;
      return { category: item.category, correct: item.correct, total: item.total, pct: pct };
    }).sort(function (a, b) {
      return a.pct - b.pct;
    });

    // Dynamic weak area recommendations
    var pinnedModules = [];
    for (var gi = 0; gi < genres.length; gi++) {
      if (genres[gi].pct < 80) {
        var modId = mapCategoryToModuleId(genres[gi].category, null);
        if (!pinnedModules.some(function (x) { return x.moduleId === modId; })) {
          pinnedModules.push({
            moduleId: modId,
            label: 'Cần củng cố: ' + genres[gi].category + ' (' + String(genres[gi].pct).replace('.', ',') + '%)'
          });
        }
      }
    }
    if (!pinnedModules.length) {
      pinnedModules.push(
        { moduleId: 'cd1-tho', label: 'Nâng điểm tối đa: CĐ1 Đọc hiểu Thơ' },
        { moduleId: 'cd7-tieng-viet-bptt', label: 'Luyện tốc độ: CĐ7 Tiếng Việt & BPTT' }
      );
    }

    var srcParts = [];
    if (totalExamAttempts > 0) srcParts.push(totalExamAttempts + ' lượt thi thử');
    if (totalPracticeAnswered > 0) srcParts.push(totalPracticeAnswered + ' câu Luyện nhanh chuyên đề');

    return {
      isBaseline: false,
      sourceLabel: 'Tổng hợp thực tế từ ' + srcParts.join(' + '),
      pinnedTitle: pinnedModules.length && genres[0] && genres[0].pct < 80
        ? 'Cần học ngay: ' + pinnedModules.slice(0, 2).map(function (p) { return p.label.replace('Cần củng cố: ', ''); }).join(' & ')
        : 'Phong độ Đọc hiểu đang rất ổn định (≥ 80%)',
      pinnedDesc: 'Hệ thống tự động tổng hợp điểm từ cả Phòng thi thử và Mini-Practice để đề xuất chuyên đề cần ưu tiên.',
      pinnedModules: pinnedModules.slice(0, 3),
      genres: genres
    };
  }

  // =========================================================
  // JSON EXPORT / IMPORT BACKUP (ALL hsca_* KEYS)
  // =========================================================
  function exportAllJson() {
    var payload = {
      app: 'hsca-ngu-van',
      version: 2,
      exportedAt: new Date().toISOString(),
      data: {}
    };
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('hsca_') === 0) {
          payload.data[k] = localStorage.getItem(k);
        }
      }
    } catch (e) {}

    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'hsca-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function importAllJson(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || typeof parsed.data !== 'object') {
          window.alert('Tệp JSON không đúng định dạng sao lưu của HSCA Ngữ văn.');
          return;
        }
        var keys = Object.keys(parsed.data);
        var restored = 0;
        for (var i = 0; i < keys.length; i++) {
          if (keys[i].indexOf('hsca_') === 0 && typeof parsed.data[keys[i]] === 'string') {
            localStorage.setItem(keys[i], parsed.data[keys[i]]);
            restored += 1;
          }
        }
        if (window.HSCA_APP) {
          if (window.HSCA_APP.refreshHome) window.HSCA_APP.refreshHome();
          if (window.HSCA_APP.refreshEssay) window.HSCA_APP.refreshEssay();
        }
        if (window.HSCA_STUDY && window.HSCA_STUDY.refreshStudyViews) {
          window.HSCA_STUDY.refreshStudyViews();
        }
        ui.quiz = null;
        renderAnalyticsView();
        window.alert('Đã khôi phục thành công ' + restored + ' mục dữ liệu học tập.');
      } catch (err) {
        window.alert('Không thể đọc tệp JSON này. Vui lòng kiểm tra lại tệp sao lưu.');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // =========================================================
  // RENDER ERROR LOG & RETRY QUIZ
  // =========================================================
  function getSortedErrorEntries(logMap) {
    return Object.keys(logMap).map(function (k) {
      return logMap[k];
    }).sort(function (a, b) {
      if (a.status !== b.status) return a.status === 'active' ? -1 : 1;
      return String(b.updatedAt || '').localeCompare(String(a.updatedAt || ''));
    });
  }

  function startErrorQuiz() {
    var logMap = loadErrorLog();
    var all = getSortedErrorEntries(logMap);
    var activeKeys = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i].status === 'active') activeKeys.push(all[i].key);
    }
    if (!activeKeys.length) return;
    ui.quiz = {
      keys: activeKeys,
      index: 0,
      picked: null,
      graded: false,
      isCorrectPick: false,
      justResolved: false,
      resolvedNow: 0,
      roundCorrect: 0,
      done: false
    };
    renderAnalyticsView();
  }

  function renderErrorQuizHtml(logMap) {
    var qz = ui.quiz;
    if (!qz) return '';

    if (qz.done) {
      var htmlDone = '<section class="error-quiz-shell">';
      htmlDone += '  <div class="error-quiz-head">';
      htmlDone += '    <div><h3 class="trap-title">Hoàn thành lượt ôn tập Sổ lỗi sai</h3><p class="module-source-line">Bạn làm đúng <strong>' + qz.roundCorrect + '/' + qz.keys.length + '</strong> câu trong phiên này · Có <strong>' + qz.resolvedNow + '</strong> câu đã đạt mốc 2 lần đúng liên tiếp và chuyển sang trạng thái Đã khắc phục.</p></div>';
      htmlDone += '    <button type="button" class="btn btn-primary btn-sm" data-action="close-error-quiz">Quay lại Sổ lỗi sai</button>';
      htmlDone += '  </div>';
      htmlDone += '</section>';
      return htmlDone;
    }

    var key = qz.keys[qz.index];
    var entry = logMap[key];
    if (!entry) {
      qz.done = true;
      return renderErrorQuizHtml(logMap);
    }

    var html = '<section class="error-quiz-shell" aria-label="Phiên luyện lại câu sai">';
    html += '  <div class="error-quiz-head">';
    html += '    <div>';
    html += '      <span class="module-code">Luyện lại câu sai · Câu ' + (qz.index + 1) + '/' + qz.keys.length + '</span>';
    html += '      <h3 class="trap-title">' + escapeHtml(entry.sourceLabel) + '</h3>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    html += '      <span class="error-streak-badge tabular">Chuỗi đúng liên tiếp: ' + (entry.consecutiveCorrect || 0) + '/2</span>';
    html += '      <button type="button" class="btn btn-ghost btn-xs" data-action="close-error-quiz">Thoát phiên ôn</button>';
    html += '    </div>';
    html += '  </div>';

    if (entry.passageExcerpt) {
      html += '  <details class="essay-outline-box" open style="margin-bottom: 14px;">';
      html += '    <summary>Ngữ liệu trích dẫn' + (entry.passageTitle ? ': ' + escapeHtml(entry.passageTitle) : '') + '</summary>';
      html += '    <div class="error-quiz-passage">' + escapeHtml(entry.passageExcerpt) + '</div>';
      html += '  </details>';
    }

    html += '  <p class="question-prompt">' + escapeHtml(entry.prompt) + '</p>';
    if (entry.quote && entry.quote.length) {
      html += '  <blockquote class="question-quote">';
      for (var ql = 0; ql < entry.quote.length; ql++) {
        html += escapeHtml(entry.quote[ql]) + (ql < entry.quote.length - 1 ? '<br>' : '');
      }
      html += '  </blockquote>';
    }

    html += '  <div class="error-quiz-options">';
    var opts = ['A', 'B', 'C', 'D'];
    for (var oi = 0; oi < opts.length; oi++) {
      var k = opts[oi];
      var cls = 'practice-opt-btn';
      if (qz.picked === k) cls += ' is-selected';
      if (qz.graded) {
        if (k === entry.answer) cls += ' is-right-ans';
        else if (qz.picked === k && k !== entry.answer) cls += ' is-wrong-ans';
      }
      html += '    <button type="button" class="' + cls + '" data-action="pick-error-quiz-opt" data-opt="' + k + '"' + (qz.graded ? ' disabled' : '') + '>';
      html += '      <span class="option-key">' + k + '</span><span>' + escapeHtml(entry.options[k]) + '</span>';
      html += '    </button>';
    }
    html += '  </div>';

    if (qz.graded) {
      html += '  <div class="error-quiz-feedback ' + (qz.isCorrectPick ? 'is-ok' : 'is-bad') + '">';
      if (qz.isCorrectPick) {
        if (qz.justResolved) {
          html += '<p><strong>Chính xác (2/2 lần liên tiếp)!</strong> Câu hỏi này đã được chuyển sang trạng thái <strong>Đã khắc phục</strong>.</p>';
        } else {
          html += '<p><strong>Chính xác (1/2)!</strong> Làm đúng thêm 1 lần nữa ở lượt sau để đánh dấu <strong>Đã khắc phục</strong>.</p>';
        }
      } else {
        html += '<p><strong>Chưa chính xác.</strong> Đáp án đúng là <strong>' + escapeHtml(entry.answer) + '</strong>. Chuỗi đúng liên tiếp đặt lại về 0/2.</p>';
      }
      if (entry.explanation) {
        html += '<p style="margin:6px 0 0;"><strong>Lời giải:</strong> ' + escapeHtml(entry.explanation) + '</p>';
      }
      if (entry.distractorNote) {
        html += '<p style="margin:6px 0 0;"><strong>Phân tích bẫy:</strong> ' + escapeHtml(entry.distractorNote) + '</p>';
      }
      html += '    <div style="margin-top: 12px;">';
      html += '      <button type="button" class="btn btn-primary btn-sm" data-action="next-error-quiz">' + (qz.index + 1 < qz.keys.length ? 'Câu tiếp theo' : 'Hoàn tất phiên ôn') + '</button>';
      html += '    </div>';
      html += '  </div>';
    }

    html += '</section>';
    return html;
  }

  function renderErrorLogSection() {
    var logMap = loadErrorLog();
    var entries = getSortedErrorEntries(logMap);
    var activeCount = 0;
    var resolvedCount = 0;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].status === 'resolved') resolvedCount += 1;
      else activeCount += 1;
    }

    var html = '<section class="error-log-section" aria-labelledby="error-log-heading">';
    html += '  <div class="error-log-head">';
    html += '    <div>';
    html += '      <h2 id="error-log-heading" class="widget-heading" style="margin:0 0 4px;">Sổ lỗi sai tự động</h2>';
    html += '      <p class="module-source-line">Tự động lưu mọi câu trả lời sai từ Phòng thi thử &amp; Luyện nhanh chuyên đề. Làm đúng <strong>2 lần liên tiếp</strong> để tự động chuyển sang Đã khắc phục.</p>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    html += '      <button type="button" class="btn btn-primary btn-sm" data-action="start-error-quiz"' + (activeCount === 0 ? ' disabled' : '') + '>Luyện lại toàn bộ câu sai (' + activeCount + ' câu)</button>';
    html += '    </div>';
    html += '  </div>';

    if (ui.quiz) {
      html += renderErrorQuizHtml(logMap);
    }

    html += '  <div class="study-filter-pills" style="margin: 16px 0;">';
    var eFilters = [
      { id: 'active', label: 'Chưa khắc phục (' + activeCount + ')' },
      { id: 'resolved', label: 'Đã khắc phục (' + resolvedCount + ')' },
      { id: 'all', label: 'Tất cả (' + entries.length + ')' }
    ];
    for (var ef = 0; ef < eFilters.length; ef++) {
      html += '    <button type="button" class="filter-pill' + (ui.errorFilter === eFilters[ef].id ? ' is-active' : '') + '" data-action="filter-error-log" data-filter="' + eFilters[ef].id + '">' + escapeHtml(eFilters[ef].label) + '</button>';
    }
    html += '  </div>';

    var filtered = entries.filter(function (item) {
      if (ui.errorFilter === 'active') return item.status !== 'resolved';
      if (ui.errorFilter === 'resolved') return item.status === 'resolved';
      return true;
    });

    if (!filtered.length) {
      if (!entries.length) {
        html += '<p class="empty-state">Chưa ghi nhận lỗi sai nào. Khi bạn làm bài ở Phòng thi thử hoặc Luyện nhanh chuyên đề, mọi câu trả lời sai sẽ tự động lưu tại đây để luyện lại.</p>';
      } else {
        html += '<p class="empty-state">Không có câu hỏi nào thuộc nhóm lọc này.</p>';
      }
      html += '</section>';
      return html;
    }

    html += '  <div class="error-log-list">';
    for (var ei = 0; ei < filtered.length; ei++) {
      var item = filtered[ei];
      var isResolved = item.status === 'resolved';
      html += '<article class="error-card">';
      html += '  <div class="error-card-head">';
      html += '    <div class="review-badges">';
      html += '      <span class="meta-chip">' + escapeHtml(item.sourceLabel) + '</span>';
      html += '      <span class="error-streak-badge tabular' + (isResolved ? ' is-resolved' : '') + '">' + (isResolved ? 'Đã khắc phục (2/2)' : 'Chuỗi đúng: ' + (item.consecutiveCorrect || 0) + '/2') + '</span>';
      html += '    </div>';
      html += '    <div class="test-actions">';
      html += '      <button type="button" class="btn btn-outline btn-xs" data-action="open-module" data-module-id="' + escapeHtml(item.moduleId) + '">Học chuyên đề</button>';
      html += '      <button type="button" class="btn btn-ghost btn-xs" data-action="remove-error-item" data-error-key="' + escapeHtml(item.key) + '">Xóa</button>';
      html += '    </div>';
      html += '  </div>';

      html += '  <p class="question-prompt">' + escapeHtml(item.prompt) + '</p>';
      if (item.passageExcerpt) {
        html += '  <details class="essay-outline-box" style="margin-bottom: 12px;">';
        html += '    <summary>Xem ngữ liệu đi kèm' + (item.passageTitle ? ': ' + escapeHtml(item.passageTitle) : '') + '</summary>';
        html += '    <div class="error-quiz-passage">' + escapeHtml(item.passageExcerpt) + '</div>';
        html += '  </details>';
      }

      html += '  <div class="error-answer-compare">';
      html += '    <span class="status-pill is-wrong">Bạn đã chọn: ' + (item.lastWrongPick ? escapeHtml(item.lastWrongPick + '. ' + (item.options[item.lastWrongPick] || '')) : 'Bỏ trống') + '</span>';
      html += '    <span class="status-pill is-correct">Đáp án đúng: ' + escapeHtml(item.answer + '. ' + (item.options[item.answer] || '')) + '</span>';
      html += '  </div>';

      if (item.explanation) {
        html += '  <p class="trap-row" style="margin-top:10px;"><span class="trap-label">Lời giải:</span> ' + escapeHtml(item.explanation) + '</p>';
      }
      if (item.distractorNote) {
        html += '  <p class="trap-row"><span class="trap-label">Phân tích bẫy:</span> ' + escapeHtml(item.distractorNote) + '</p>';
      }
      html += '</article>';
    }
    html += '  </div>';
    html += '</section>';
    return html;
  }

  function buildRadarTrapsHtml() {
    var modulesList = window.HSCA_STUDY ? window.HSCA_STUDY.getModules() : MODULES;
    var rQuery = (ui.radarSearch || '').trim();
    var trapCount = 0;
    var html = '<div class="trap-compare-list">';

    for (var mi = 0; mi < modulesList.length; mi++) {
      var modObj = modulesList[mi];
      if (ui.radarModuleFilter !== 'all' && modObj.id !== ui.radarModuleFilter) continue;
      for (var ti = 0; ti < (modObj.traps || []).length; ti++) {
        var trap = modObj.traps[ti];
        if (rQuery) {
          var hay = modObj.code + ' ' + modObj.title + ' ' + trap.title + ' ' + trap.symptom + ' ' + trap.whyWrong + ' ' + trap.fixRule + ' ' + trap.example;
          if (foldVi(hay).indexOf(foldVi(rQuery)) === -1) continue;
        }
        trapCount += 1;
        if (window.HSCA_STUDY && window.HSCA_STUDY.renderTrapCompareCard) {
          html += window.HSCA_STUDY.renderTrapCompareCard(trap, modObj, true);
        }
      }
    }
    html += '</div>';
    if (!trapCount) {
      html += '<p class="empty-state">Không có bẫy nào khớp với từ khóa đang tìm.</p>';
    }
    return html;
  }

  // =========================================================
  // RENDER MAIN TAB 4 VIEW (#view-radar)
  // =========================================================
  function renderAnalyticsView() {
    var root = $('radar-root');
    if (!root) return;

    var comp = getCombinedCompetency();
    var studyState = window.HSCA_STUDY ? window.HSCA_STUDY.loadStudyState() : { mastered: {}, practiceAnswers: {}, checklists: {} };
    var modulesList = window.HSCA_STUDY ? window.HSCA_STUDY.getModules() : MODULES;

    var html = '';
    html += '<section class="study-hero">';
    html += '  <h1 class="home-title">Bản đồ năng lực &amp; Sổ lỗi sai</h1>';
    html += '  <p class="home-lead">Tổng hợp kết quả thực tế từ Phòng thi thử và Mini-Practice, tự động lưu mọi câu trả lời sai vào Sổ lỗi sai và sao lưu dữ liệu học tập dạng JSON.</p>';
    html += '</section>';

    // Backup Bar
    html += '<section class="backup-bar" aria-label="Sao lưu và đồng bộ dữ liệu">';
    html += '  <div><strong>Sao lưu &amp; Đồng bộ dữ liệu (JSON)</strong><div class="module-source-line">Lưu hoặc khôi phục toàn bộ lịch sử thi thử, bài viết Tự luận, bảng kiểm rubric, tiến độ 8 chuyên đề và Sổ lỗi sai.</div></div>';
    html += '  <div class="backup-actions">';
    html += '    <button type="button" class="btn btn-primary btn-sm" data-action="export-json">Xuất dữ liệu (.json)</button>';
    html += '    <label class="btn btn-outline btn-sm" style="cursor:pointer;">Nhập dữ liệu (.json)<input type="file" accept=".json,application/json" id="study-import-file" hidden></label>';
    html += '  </div>';
    html += '</section>';

    // Pinned Priority Recommendation Banner
    html += '<section class="pinned-rec-banner" aria-labelledby="pinned-rec-title">';
    html += '  <div class="pinned-rec-head">';
    html += '    <div>';
    html += '      <h2 id="pinned-rec-title" class="recommend-title">' + escapeHtml(comp.pinnedTitle) + '</h2>';
    html += '      <p class="module-source-line" style="margin-top:4px;">' + escapeHtml(comp.pinnedDesc) + '</p>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="recommend-chips" style="margin-top:12px;">';
    for (var pm = 0; pm < comp.pinnedModules.length; pm++) {
      html += '    <button type="button" class="recommend-btn" data-action="open-module" data-module-id="' + escapeHtml(comp.pinnedModules[pm].moduleId) + '"><span>' + escapeHtml(comp.pinnedModules[pm].label) + '</span></button>';
    }
    html += '  </div>';
    html += '</section>';

    // 2-Column Competency Dashboard
    html += '<div class="radar-grid">';
    html += '<section class="radar-panel">';
    html += '  <h2 class="widget-heading">Năng lực Đọc hiểu tổng hợp</h2>';
    html += '  <p class="module-source-line" style="margin-bottom: 18px;">' + escapeHtml(comp.sourceLabel) + '</p>';
    for (var g = 0; g < comp.genres.length; g++) {
      var item = comp.genres[g];
      var gCls = item.pct >= 80 ? ' is-ok' : item.pct >= 70 ? '' : ' is-warn';
      html += '  <div class="genre-bar-item">';
      html += '    <div class="progress-row"><strong>' + escapeHtml(item.category) + '</strong><span class="tabular">' + item.correct + '/' + item.total + ' câu (' + String(item.pct).replace('.', ',') + '%)</span></div>';
      html += '    <div class="progress-track"><div class="progress-fill' + gCls + '" style="width:' + Math.min(100, item.pct) + '%;"></div></div>';
      html += '  </div>';
    }
    html += '</section>';

    html += '<section class="radar-panel">';
    html += '  <h2 class="widget-heading">Tiến độ tự học 8 Chuyên đề</h2>';
    for (var m = 0; m < modulesList.length; m++) {
      var mod = modulesList[m];
      var prog = window.HSCA_STUDY ? window.HSCA_STUDY.getModuleProgress(mod, studyState) : { pct: 0 };
      var mCls = prog.pct >= 80 ? ' is-ok' : prog.pct >= 30 ? '' : ' is-warn';
      html += '  <div class="genre-bar-item">';
      html += '    <div class="progress-row"><span><strong>' + escapeHtml(mod.code) + ':</strong> ' + escapeHtml(mod.title) + '</span><span class="tabular">' + prog.pct + '%</span></div>';
      html += '    <div class="progress-track"><div class="progress-fill' + mCls + '" style="width:' + prog.pct + '%;"></div></div>';
      html += '  </div>';
    }
    html += '</section>';
    html += '</div>';

    // Error Log + Quiz Runner
    html += renderErrorLogSection();

    // Global Searchable Trap Radar
    html += '<section class="radar-traps-section">';
    html += '  <div class="study-toolbar">';
    html += '    <h2 class="widget-heading" style="margin:0;">Radar Tổng hợp Bẫy kinh điển (8 Chuyên đề)</h2>';
    html += '    <input type="search" class="study-search-input" id="radar-search-input" value="' + escapeHtml(ui.radarSearch) + '" placeholder="Tìm bẫy (vd: câu hỏi tu từ, nói mỉa, biểu tượng, số liệu)..." aria-label="Tìm kiếm bẫy">';
    html += '  </div>';
    html += '  <div class="study-filter-pills" style="margin-bottom: 18px;">';
    html += '    <button type="button" class="filter-pill' + (ui.radarModuleFilter === 'all' ? ' is-active' : '') + '" data-action="radar-mod-filter" data-mod-id="all">Tất cả chuyên đề</button>';
    for (var rm = 0; rm < modulesList.length; rm++) {
      html += '    <button type="button" class="filter-pill' + (ui.radarModuleFilter === modulesList[rm].id ? ' is-active' : '') + '" data-action="radar-mod-filter" data-mod-id="' + escapeHtml(modulesList[rm].id) + '">' + escapeHtml(modulesList[rm].code) + '</button>';
    }
    html += '  </div>';
    html += '  <div id="radar-trap-grid-wrap">' + buildRadarTrapsHtml() + '</div>';
    html += '</section>';

    root.innerHTML = html;
  }

  // =========================================================
  // EVENTS BINDING
  // =========================================================
  function bindAnalyticsEvents() {
    var navRadar = $('nav-tab-radar');
    if (navRadar) {
      navRadar.addEventListener('click', function () {
        renderAnalyticsView();
        if (window.HSCA_APP) window.HSCA_APP.switchView('radar');
      });
    }

    window.addEventListener('hsca:attempt-saved', function () {
      if ($('view-radar') && !$('view-radar').hidden) renderAnalyticsView();
    });
    window.addEventListener('hsca:practice-graded', function () {
      if ($('view-radar') && !$('view-radar').hidden) renderAnalyticsView();
    });

    var root = $('radar-root');
    if (!root) return;

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-action');

      if (action === 'open-module') {
        if (window.HSCA_STUDY) window.HSCA_STUDY.openModule(btn.getAttribute('data-module-id'));
      } else if (action === 'radar-mod-filter') {
        ui.radarModuleFilter = btn.getAttribute('data-mod-id') || 'all';
        renderAnalyticsView();
      } else if (action === 'export-json') {
        exportAllJson();
      } else if (action === 'filter-error-log') {
        ui.errorFilter = btn.getAttribute('data-filter') || 'active';
        renderAnalyticsView();
      } else if (action === 'remove-error-item') {
        var rmKey = btn.getAttribute('data-error-key');
        var lm = loadErrorLog();
        delete lm[rmKey];
        saveErrorLog(lm);
        renderAnalyticsView();
      } else if (action === 'start-error-quiz') {
        startErrorQuiz();
      } else if (action === 'close-error-quiz') {
        ui.quiz = null;
        renderAnalyticsView();
      } else if (action === 'pick-error-quiz-opt') {
        if (!ui.quiz || ui.quiz.graded) return;
        var opt = btn.getAttribute('data-opt');
        var logMap = loadErrorLog();
        var curKey = ui.quiz.keys[ui.quiz.index];
        var entry = logMap[curKey];
        if (!entry) return;

        ui.quiz.picked = opt;
        ui.quiz.graded = true;
        ui.quiz.isCorrectPick = opt === entry.answer;
        if (ui.quiz.isCorrectPick) {
          ui.quiz.roundCorrect += 1;
          var didResolve = recordCorrectForKey(logMap, curKey);
          ui.quiz.justResolved = didResolve;
          if (didResolve) ui.quiz.resolvedNow += 1;
        } else {
          ui.quiz.justResolved = false;
          entry.consecutiveCorrect = 0;
          entry.lastWrongPick = opt;
          entry.status = 'active';
          entry.updatedAt = new Date().toISOString();
        }
        saveErrorLog(logMap);
        renderAnalyticsView();
      } else if (action === 'next-error-quiz') {
        if (!ui.quiz) return;
        if (ui.quiz.index + 1 < ui.quiz.keys.length) {
          ui.quiz.index += 1;
          ui.quiz.picked = null;
          ui.quiz.graded = false;
          ui.quiz.isCorrectPick = false;
          ui.quiz.justResolved = false;
        } else {
          ui.quiz.done = true;
        }
        renderAnalyticsView();
      }
    });

    root.addEventListener('input', function (e) {
      if (e.target && e.target.id === 'radar-search-input') {
        ui.radarSearch = e.target.value;
        var trapWrap = $('radar-trap-grid-wrap');
        if (trapWrap) {
          trapWrap.innerHTML = buildRadarTrapsHtml();
        }
      }
    });

    root.addEventListener('change', function (e) {
      if (e.target && e.target.id === 'study-import-file' && e.target.files && e.target.files[0]) {
        importAllJson(e.target.files[0]);
      }
    });
  }

  window.HSCA_ANALYTICS = {
    syncExamAttempt: syncExamAttempt,
    syncPracticeResults: syncPracticeResults,
    getErrorLog: loadErrorLog,
    getCombinedCompetency: getCombinedCompetency,
    renderAnalyticsView: renderAnalyticsView,
    exportAllJson: exportAllJson,
    importAllJson: importAllJson
  };

  bindAnalyticsEvents();
})();
