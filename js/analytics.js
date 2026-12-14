(function () {
  'use strict';

  var ERROR_LOG_KEY = 'hsca_error_log_v1';
  var MODULES = Array.isArray(window.HSCA_READING_MODULES) ? window.HSCA_READING_MODULES : [];
  var REVIEW_INTERVALS = [1, 3, 7];
  var REVIEW_LIMIT = 5;

  var ui = {
    baselineFilter: 'all', // 'all' | 'nl2' | 'nl3'
    errorFilter: 'active', // 'active' | 'resolved' | 'all'
    radarSearch: '',
    radarModuleFilter: 'all',
    quiz: null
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
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
      // Cập nhật phần giải thích đã hiệu đính khi ôn một lỗi chuyên đề đã lưu.
      // Giữ nguyên lựa chọn, số lần sai và lịch ôn. Lịch sử thi vẫn dùng dữ liệu theo phiên bản.
      MODULES.forEach(function (mod) {
        (mod.practice?.questions || []).forEach(function (q) {
          var entry = parsed['study:' + mod.id + ':q' + q.id];
          if (!entry || entry.answer !== q.answer) return;
          var ps = mod.practice.passages.find(p => p.id === q.passageId);
          Object.assign(entry, { prompt:q.prompt, options:q.options, explanation:q.explanation,
            distractorNote:q.distractorNote, passageTitle:ps?.title || '',
            passageExcerpt:extractPassageExcerptFromStudyPassage(ps), passageFigure:ps?.figure || null });
        });
      });
      return parsed;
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

    }
    var joined = parts.join('\n\n');
    return joined;
  }

  function extractPassageExcerptFromStudyPassage(passage) {
    if (!passage || !Array.isArray(passage.paragraphs)) return '';
    var joined = passage.paragraphs.join('\n\n');
    return joined;
  }

  function reviewDate(days) {
    var date = new Date();
    date.setDate(date.getDate() + days);
    return String(date.getFullYear()) + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  }

  function validReviewState(review) {
    if (!validObject(review) || !Number.isInteger(review.stage) || review.stage < 0 || review.stage > REVIEW_INTERVALS.length + 1 ||
        !Array.isArray(review.seenTransfers) || !review.seenTransfers.every(function (id) { return typeof id === 'string'; })) return false;
    if (review.stage > REVIEW_INTERVALS.length) return review.due === null;
    if (typeof review.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(review.due)) return false;
    var date = new Date(review.due + 'T00:00:00Z');
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === review.due;
  }

  function getReviewState(entry) {
    if (validReviewState(entry.review)) return entry.review;
    return entry.status === 'active' ? { stage: 0, due: reviewDate(0), seenTransfers: [] } : null;
  }

  function resetReview(previous, due) {
    return { stage: 0, due: due, seenTransfers: previous ? previous.seenTransfers : [] };
  }

  function restartReviewAfterWrong(entry) {
    var previous = entry ? getReviewState(entry) : null;
    var today = reviewDate(0);
    // Regular practice can reset an interval without making a delayed card due again the same day.
    var due = previous && previous.due > today ? reviewDate(1) : today;
    return resetReview(previous, due);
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
      passageFigure: item.passageFigure || null,
      prompt: item.prompt,
      quote: item.quote || null,
      options: item.options,
      answer: item.answer,
      baselineId: item.baselineId || (prev && prev.baselineId) || null,
      lastWrongPick: item.lastWrongPick || null,
      explanation: item.explanation || '',
      distractorNote: item.distractorNote || '',
      wrongCount: prev ? (prev.wrongCount || 1) + 1 : 1,
      consecutiveCorrect: 0,
      status: 'active',
      review: restartReviewAfterWrong(prev),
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
      if (test.diagramVersion === 1 && q.id === 9 && logMap[key]?.answer === 'A') key += ':old-figure';
      if (test.diagramVersion === 2 && q.id === 9 && logMap[key] && logMap[key].answer === 'C') {
        // Không tính việc đổi hình là một lần sửa đúng hoặc sai trên hình cũ.
        var archivedKey = key + ':old-figure';
        logMap[archivedKey] = { ...logMap[key], key: archivedKey, sourceLabel: logMap[key].sourceLabel + ' · Hình cũ' };
        delete logMap[key];
      }

      if (userAns !== q.answer) {
        upsertWrongEntry(logMap, {
          key: key,
          sourceType: 'exam',
          sourceLabel: (attempt.guided ? 'Luyện riêng · ' : '') + test.code + ' · Câu ' + q.id + ' (' + (ps.category || 'Đọc hiểu') + ')',
          moduleId: mapCategoryToModuleId(ps.category, null),
          category: ps.category || 'Đọc hiểu tổng hợp',
          passageTitle: ps.title || ps.label || '',
          passageExcerpt: extractPassageExcerptFromTestPassage(ps),
          passageFigure: (ps.blocks || []).find(function (b) { return b.type === 'figure'; }) || null,
          prompt: q.prompt,
          quote: q.quote || null,
          options: q.options,
          answer: q.answer,
          baselineId: q.baselineId,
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
      var key = 'study:' + (mod.practiceLogId || mod.id) + ':q' + q.id;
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
          passageFigure: ps.figure || null,
          prompt: q.prompt,
          quote: q.quote || null,
          options: q.options,
          answer: q.answer,
          baselineId: q.baselineId,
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

    var catMap = Object.create(null);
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

    // Latest checked answers only. Unanswered items do not enter a practice denominator.
    var guided = window.HSCA_TUTOR ? window.HSCA_TUTOR.read() : {};
    var guidedCount = 0;
    function addPick(category, q, choice) {
      if (!choice) return;
      var item = catMap[category] || (catMap[category] = { category: category, correct: 0, total: 0 });
      item.total++;
      if (choice === q.answer) item.correct++;
      guidedCount++;
    }
    (window.HSCA_TESTS || []).forEach(function (test) {
      if (!guided[test.id]) return;
      test.questions.forEach(function (q) {
        var ps = test.passages.find(p => p.id === q.passageId);
        addPick(ps.category, q, guided[test.id][q.id]);
      });
    });
    var packs = window.HSCA_READING_PACKS?.results?.() || {};
    (window.HSCA_MICRO_PRACTICE || []).forEach(function (pack) {
      var answers = packs[pack.id];
      if (!answers) return;
      var cat = pack.genre === 'poetry' ? 'Văn bản nghệ thuật - Thơ' : 'Văn bản nghị luận xã hội';
      pack.questions.forEach(q => { if (answers.checked[q.id]) addPick(cat, q, answers.picks[q.id]); });
    });

    window.HSCA_LOGIC?.addScores(addPick);
    window.HSCA_SCOPE?.addScores(addPick);
    if (totalExamAttempts === 0 && totalPracticeAnswered === 0 && !guidedCount) {
      return {
        isBaseline: true,
        sourceLabel: 'Chưa có bài làm. Các thanh sẽ cập nhật khi bạn trả lời câu luyện tập hoặc nộp bài.',
        pinnedTitle: 'Bắt đầu từ một ngữ liệu',
        pinnedDesc: 'Thử một đoạn thơ hoặc một văn bản nghị luận. Sau khi làm bài, bạn sẽ thấy phần nào cần ôn thêm.',
        pinnedModules: [
          { moduleId: 'cd1-tho', label: 'Đọc hiểu Thơ' },
          { moduleId: 'cd2-nghi-luan', label: 'Văn bản Nghị luận' }
        ],
        genres: ['Thông tin', 'Nghị luận', 'Thơ / Văn nghệ'].map(category => ({category, correct:0, total:0, pct:0}))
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
        var matching = modulesList.find(m => m.genreKey === genres[gi].category);
        var modId = mapCategoryToModuleId(genres[gi].category, matching && matching.id);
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
    if (guidedCount) srcParts.push(guidedCount + ' câu luyện riêng và bộ ngắn');
    if (totalPracticeAnswered > 0) srcParts.push(totalPracticeAnswered + ' câu Luyện nhanh chuyên đề');

    return {
      isBaseline: false,
      sourceLabel: 'Tổng hợp thực tế từ ' + srcParts.join(' + '),
      pinnedTitle: pinnedModules.length && genres[0] && genres[0].pct < 80
        ? 'Cần học ngay: ' + pinnedModules.slice(0, 2).map(function (p) { return p.label.replace('Cần củng cố: ', ''); }).join(' & ')
        : 'Bạn đạt từ 80% ở các phần đã làm',
      pinnedDesc: 'Hệ thống tự động tổng hợp điểm từ cả Phòng thi thử và Mini-Practice để đề xuất chuyên đề cần ưu tiên.',
      pinnedModules: pinnedModules.slice(0, 3),
      genres: ['Thông tin', 'Nghị luận', 'Thơ / Văn nghệ', 'Tiếng Việt & tổng hợp'].map(function (name) {
        var group = genres.filter(function (g) {
          var folded = foldVi(g.category);
          var bucket = folded.includes('thong tin') ? 'Thông tin' : folded.includes('nghi luan') ? 'Nghị luận' :
            /tieng viet|tong hop|tac gia/.test(folded) ? 'Tiếng Việt & tổng hợp' : 'Thơ / Văn nghệ';
          return name === bucket;
        });
        var correct = group.reduce(function (sum, g) { return sum + g.correct; }, 0);
        var total = group.reduce(function (sum, g) { return sum + g.total; }, 0);
        return { category: name, correct: correct, total: total, pct: total ? Math.round(correct / total * 1000) / 10 : 0 };
      }).filter(item => item.total || item.category !== 'Tiếng Việt & tổng hợp')
    };
  }

  // =========================================================
  // JSON EXPORT / IMPORT BACKUP (ALL hsca_* KEYS)
  // =========================================================
  function buildBackup() {
    var payload = { app: 'hsca-ngu-van', version: 3, exportedAt: new Date().toISOString(), data: {} };
    for (var i = 0; i < localStorage.length; i++) {
      var key = localStorage.key(i);
      if (key && key.indexOf('hsca_') === 0) payload.data[key] = localStorage.getItem(key);
    }
    return payload;
  }

  function validObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
  function objectValuesMatch(value, predicate) { return validObject(value) && Object.values(value).every(predicate); }
  function validHighlight(value) { return validObject(value) && Number.isFinite(value.start) && Number.isFinite(value.end) && value.start >= 0 && value.end > value.start && (Number.isFinite(value.pIdx) || Number.isFinite(value.blockIdx)); }
  function validAnswers(value) { return objectValuesMatch(value, function (v) { return typeof v === 'string' && /^[ABCD]$/.test(v); }); }
  function validateBackupValue(key, raw) {
    if (key === 'hsca_theme') return raw === 'light' || raw === 'dark';
    if (key === 'hsca_font_size') return /^\d+$/.test(raw) && Number(raw) >= 15 && Number(raw) <= 22;
    var value;
    try { value = JSON.parse(raw); } catch (e) { return false; }
    if (key === 'hsca_data_version_v1') return value === 2;
    if (key === 'hsca_history_v1') return Array.isArray(value) && value.every(function (a) {
      return validObject(a) && typeof a.testId === 'string' && typeof a.attemptId === 'string' &&
        Number.isFinite(a.correctCount) && Number.isFinite(a.totalQuestions) && a.totalQuestions > 0 &&
        a.correctCount >= 0 && a.correctCount <= a.totalQuestions && validAnswers(a.answers) &&
        (a.firstAnswers === undefined || validAnswers(a.firstAnswers)) &&
        (value.length === 0 || window.HSCA_APP.getTests().concat(window.HSCA_LEGACY_TESTS || []).some(function (t) { return t.id === a.testId; })) &&
        Array.isArray(a.breakdown) && a.breakdown.every(function (b) { return validObject(b) && typeof b.category === 'string' && Number.isFinite(b.correct) && Number.isFinite(b.total); });
    });
    if (!validObject(value)) return false;
    if (key === 'hsca_lesson_hub_v1') return Boolean(window.HSCA_LEARN?.validate(value));
    if (key === 'hsca_reading_logic_v1') return Boolean(window.HSCA_LOGIC?.validate(value));
    if (key.startsWith('hsca_class_work_v1_')) return Boolean(window.HSCA_CLASS_WORK?.validate(key,value));
    if (key === 'hsca_scope_v1') return Boolean(window.HSCA_SCOPE?.validate(value));
    if (key.indexOf('hsca_draft_v1_') === 0 && value.firstAnswers !== undefined && !validAnswers(value.firstAnswers)) return false;
    if (key === 'hsca_essay_drafts_v1') return Object.values(value).every(function (v) { return typeof v === 'string'; });
    if (key === 'hsca_essay_rubric_v1') return Object.values(value).every(function (v) { return validObject(v) && Object.values(v).every(function (b) { return typeof b === 'boolean'; }); });
    if (key === 'hsca_essay_scores_v1') return Object.values(value).every(function (v) { return validObject(v) && typeof v.text === 'string' && Number.isFinite(v.score) && Number.isFinite(v.maxScore) && v.score >= 0 && v.score <= v.maxScore; });
    if (key === 'hsca_essay_revisions_v1') return Boolean(window.HSCA_ESSAY_REVISIONS && window.HSCA_ESSAY_REVISIONS.validateStore(value));
    if (key === 'hsca_guided_v1') return Boolean(window.HSCA_TUTOR && window.HSCA_TUTOR.validate(value));
    if (key === 'hsca_reading_packs_v1') return Boolean(window.HSCA_READING_PACKS && window.HSCA_READING_PACKS.validateStore(value));
    if (key === 'hsca_study_plan_v1') return Object.entries(value).every(function (pair) {
      return /^B(?:0\d|[12]\d|3[01])$/.test(pair[0]) && validObject(pair[1]) && typeof pair[1].completed === 'boolean' && typeof pair[1].note === 'string';
    });
    if (key === ERROR_LOG_KEY) return Object.values(value).every(function (v) {
      return validObject(v) && typeof v.key === 'string' && typeof v.prompt === 'string' && validObject(v.options) &&
        ['A', 'B', 'C', 'D'].every(function (k) { return typeof v.options[k] === 'string'; }) && /^[ABCD]$/.test(v.answer) &&
        ['active', 'resolved'].includes(v.status) && Number.isFinite(v.consecutiveCorrect) &&
        (v.review === undefined || validReviewState(v.review));
    });
    if (key === 'hsca_study_v1') {
      var booleans = function (v) { return typeof v === 'boolean'; };
      return (value.mastered === undefined || objectValuesMatch(value.mastered, booleans)) &&
        (value.checklists === undefined || objectValuesMatch(value.checklists, booleans)) &&
        (value.urls === undefined || objectValuesMatch(value.urls, function (v) { return typeof v === 'string'; })) &&
        (value.practiceAnswers === undefined || objectValuesMatch(value.practiceAnswers, validAnswers)) &&
        (value.highlights === undefined || objectValuesMatch(value.highlights, function (v) { return Array.isArray(v) && v.every(validHighlight); }));
    }
    if (key.indexOf('hsca_draft_v1_') === 0) return typeof value.testId === 'string' && validAnswers(value.answers) && objectValuesMatch(value.highlights, function (v) { return Array.isArray(v) && v.every(validHighlight); }) && Number.isFinite(value.elapsedSeconds) && value.elapsedSeconds >= 0 && Number.isFinite(value.durationSeconds) && value.durationSeconds >= 0 && (value.essays === undefined || objectValuesMatch(value.essays, function (v) { return typeof v === 'string'; }));
    return false;
  }

  function restoreBackup(payload) {
    if (!validObject(payload) || payload.app !== 'hsca-ngu-van' || ![2, 3].includes(payload.version) || !validObject(payload.data)) throw new Error('Tệp không phải sao lưu HSCA Ngữ văn phiên bản hỗ trợ.');
    var entries = Object.entries(payload.data);
    if (!entries.length) throw new Error('Tệp sao lưu không chứa dữ liệu.');
    entries.forEach(function (pair) {
      if (typeof pair[1] !== 'string' || !validateBackupValue(pair[0], pair[1])) throw new Error('Dữ liệu không hợp lệ ở mục ' + pair[0] + '. Chưa thay đổi dữ liệu hiện có.');
    });
    // Validate the complete file first. Roll back all touched keys if a write fails.
    var before = entries.map(function (pair) { return [pair[0], localStorage.getItem(pair[0])]; });
    try { entries.forEach(function (pair) { localStorage.setItem(pair[0], pair[1]); }); }
    catch (e) {
      before.forEach(function (pair) { if (pair[1] === null) localStorage.removeItem(pair[0]); else localStorage.setItem(pair[0], pair[1]); });
      throw new Error('Không đủ dung lượng để khôi phục. Dữ liệu trước khi nhập đã được giữ lại.');
    }
    if (payload.version === 2 && payload.data[ERROR_LOG_KEY] && !payload.data.hsca_data_version_v1) localStorage.removeItem('hsca_data_version_v1');
    if (window.HSCA_APP && window.HSCA_APP.migrateLegacyData) window.HSCA_APP.migrateLegacyData();
    return entries.length;
  }

  function exportAllJson() {
    try {
      var blob = new Blob([JSON.stringify(buildBackup(), null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'hsca-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } catch (e) { window.alert('Chưa xuất được dữ liệu: ' + e.message); }
  }

  function importAllJson(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { window.alert('Tệp sao lưu quá lớn (tối đa 10 MB).'); return; }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var restored = restoreBackup(JSON.parse(String(reader.result || '{}')));
        if (window.HSCA_APP) {
          window.HSCA_APP.refreshHome(); window.HSCA_APP.refreshEssay();
          var theme = localStorage.getItem('hsca_theme');
          if (window.HSCA_APP.applyTheme && theme) window.HSCA_APP.applyTheme(theme);
        }
        if (window.HSCA_STUDY) window.HSCA_STUDY.refreshStudyViews();
        if (window.HSCA_PLAN) window.HSCA_PLAN.render();
        ui.quiz = null; renderAnalyticsView();
        window.alert('Đã khôi phục ' + restored + ' mục dữ liệu học tập.');
      } catch (e) { window.alert('Không thể nhập sao lưu: ' + e.message); }
      var input = $('study-import-file'); if (input) input.value = '';
    };
    reader.onerror = function () { window.alert('Không đọc được tệp sao lưu. Vui lòng chọn lại tệp.'); };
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

  function getScheduledReviews(logMap) {
    return Object.keys(logMap).map(function (key) {
      var entry = logMap[key];
      var review = entry && getReviewState(entry);
      return review && review.due ? { key: key, due: review.due, wrongCount: entry.wrongCount || 0 } : null;
    }).filter(Boolean).sort(function (a, b) {
      return a.due.localeCompare(b.due) || b.wrongCount - a.wrongCount;
    });
  }

  function findUnseenTransfer(entry, selected) {
    var baseline = window.HSCA_BASELINE_ERRORS;
    var baselineId = entry.baselineId;
    if (!baselineId && typeof entry.key === 'string' && baseline && baseline.meta) {
      var keyPrefix = 'exam:' + baseline.meta.testId + ':q';
      if (entry.key.indexOf(keyPrefix) === 0) baselineId = Number(entry.key.slice(keyPrefix.length));
    }
    if (!baselineId) return null;
    var materials = window.HSCA_MICRO_PRACTICE || [];
    var packs = window.HSCA_READING_PACKS;
    for (var m = 0; m < materials.length; m++) {
      var material = materials[m];
      var question = material.questions.find(function (item) {
        return item.baselineId === baselineId && selected.indexOf(item.id) < 0 &&
          (!packs || typeof packs.hasSeenQuestion !== 'function' || !packs.hasSeenQuestion(item.id));
      });
      if (question) return {
        id: question.id,
        sourceLabel: material.title,
        passageExcerpt: material.passage.join('\n\n'),
        prompt: question.prompt,
        options: question.options,
        answer: question.answer,
        explanation: question.explanation,
        distractorNote: Object.keys(question.distractors).map(function (option) {
          return option + '. ' + question.distractors[option];
        }).join(' '),
        evidence: question.evidence
      };
    }
    return null;
  }

  function startErrorQuiz(customKeys, scheduled) {
    var logMap = loadErrorLog();
    var targetKeys = [];
    if (Array.isArray(customKeys) && customKeys.length) {
      for (var ck = 0; ck < customKeys.length; ck++) {
        if (logMap[customKeys[ck]]) targetKeys.push(customKeys[ck]);
      }
    } else {
      var all = getSortedErrorEntries(logMap);
      for (var i = 0; i < all.length; i++) {
        if (all[i].status === 'active') targetKeys.push(all[i].key);
      }
    }
    if (!targetKeys.length) return;
    var items = [];
    var selected = scheduled ? Object.keys(logMap).flatMap(function (key) {
      var entry = logMap[key];
      var seen = entry && validReviewState(entry.review) ? entry.review.seenTransfers.slice() : [];
      if (key.indexOf('study:micro-') === 0) seen.push(key.split(':q')[1]);
      return seen;
    }) : [];
    targetKeys.forEach(function (key) {
      var transfer = scheduled ? findUnseenTransfer(logMap[key], selected) : null;
      items.push({ key: key, hasTransfer: Boolean(transfer) });
      if (transfer) {
        selected.push(transfer.id);
        items.push({ key: key, transfer: transfer });
      }
    });
    ui.quiz = {
      items: items,
      scheduled: Boolean(scheduled),
      index: 0,
      picked: null,
      graded: false,
      isCorrectPick: false,
      justResolved: false,
      resolvedNow: 0,
      roundCorrect: 0,
      reviewMessage: '',
      pairPassed: false,
      done: false
    };
    renderAnalyticsView();
  }

  function findBaselinePassage(testId, passageId) {
    var tests = window.HSCA_APP && window.HSCA_APP.getTests ? window.HSCA_APP.getTests() : [];
    for (var t = 0; t < tests.length; t++) {
      if (tests[t].id !== testId) continue;
      var passages = tests[t].passages || [];
      for (var p = 0; p < passages.length; p++) {
        if (passages[p].id === passageId) return passages[p];
      }
    }
    return null;
  }

  function seedBaselineErrorsToLog(forceReset) {
    var baseline = window.HSCA_BASELINE_ERRORS;
    if (!baseline || !Array.isArray(baseline.items)) return [];
    var logMap = loadErrorLog();
    var meta = baseline.meta || {};
    var testId = meta.testId || 'hsca-2025-minh-hoa';
    var keys = [];

    for (var i = 0; i < baseline.items.length; i++) {
      var item = baseline.items[i];
      var key = 'exam:' + testId + ':q' + item.questionId;
      keys.push(key);

      var ps = findBaselinePassage(testId, item.passageId);
      var existing = logMap[key];
      if (!existing || forceReset) {
        logMap[key] = {
          key: key,
          sourceType: 'exam',
          sourceLabel: 'Test đầu vào (' + (meta.date || '03/12/2026') + ') · Câu ' + item.questionId + ' (' + item.category + ')',
          moduleId: item.moduleId,
          category: item.category,
          passageTitle: (ps && (ps.title || ps.label)) || item.passageLabel || '',
          passageExcerpt: extractPassageExcerptFromTestPassage(ps),
          prompt: item.prompt,
          quote: item.quote || null,
          baselineId: item.questionId,
          options: item.options,
          answer: item.correctAnswer,
          lastWrongPick: item.userPicked,
          explanation: item.detailedExplanation || '',
          distractorNote: item.trapName + ': ' + item.trapAnalysis,
          wrongCount: existing ? (existing.wrongCount || 1) : 1,
          consecutiveCorrect: 0,
          status: 'active',
          review: restartReviewAfterWrong(existing),
          updatedAt: new Date().toISOString()
        };
      }
    }
    saveErrorLog(logMap);
    return keys;
  }

  function renderBaselineErrorsSection() {
    var baseline = window.HSCA_BASELINE_ERRORS;
    if (!baseline || !Array.isArray(baseline.items) || !baseline.items.length) return '';

    var meta = baseline.meta || {};
    var items = baseline.items;
    var logMap = loadErrorLog();
    var testId = meta.testId || 'hsca-2025-minh-hoa';

    var seededCount = 0;
    var resolvedBaselineCount = 0;
    for (var c = 0; c < items.length; c++) {
      var k = 'exam:' + testId + ':q' + items[c].questionId;
      if (logMap[k]) {
        seededCount += 1;
        if (logMap[k].status === 'resolved') resolvedBaselineCount += 1;
      }
    }
    var allSeeded = seededCount === items.length;

    var nl2Count = items.filter(function (x) { return x.passageId === 'nl2'; }).length;
    var nl3Count = items.filter(function (x) { return x.passageId === 'nl3'; }).length;
    var filtered = items.filter(function (x) {
      if (ui.baselineFilter === 'all') return true;
      return x.passageId === ui.baselineFilter;
    });

    var html = '<section id="baseline-errors-section" class="baseline-errors-section" aria-labelledby="baseline-errors-heading">';
    html += '  <div class="error-log-head">';
    html += '    <div>';
    html += '      <h2 id="baseline-errors-heading" class="widget-heading" style="margin:0 0 6px;">Bài mẫu · Phân tích 5 câu sai của Đề 01 (' + escapeHtml(meta.scoreText || '15/20') + ' · ' + escapeHtml(meta.duration || '23:32') + ')</h2>';
    html += '      <p class="module-source-line">' + escapeHtml(meta.summary || '') + (resolvedBaselineCount > 0 ? ' · Đã khắc phục trong Sổ lỗi sai: ' + resolvedBaselineCount + '/5 câu.' : '') + '</p>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    html += '      <button type="button" class="btn btn-outline btn-sm" data-action="seed-baseline-errors">' + (allSeeded ? 'Đã nạp đủ 5 câu vào Sổ lỗi sai' : 'Nạp 5 câu vào Sổ lỗi sai') + '</button>';
    html += '      <button type="button" class="btn btn-primary btn-sm" data-action="quiz-baseline-errors">Luyện lại ngay 5 câu này</button>';
    html += '    </div>';
    html += '  </div>';

    html += '  <div class="study-filter-pills" style="margin: 16px 0;">';
    var bFilters = [
      { id: 'all', label: 'Tất cả (' + items.length + ')' },
      { id: 'nl2', label: 'VB Nghị luận (' + nl2Count + ')' },
      { id: 'nl3', label: 'Thơ nghệ thuật (' + nl3Count + ')' }
    ];
    for (var bf = 0; bf < bFilters.length; bf++) {
      html += '    <button type="button" class="filter-pill' + (ui.baselineFilter === bFilters[bf].id ? ' is-active' : '') + '" data-action="filter-baseline-errors" data-filter="' + bFilters[bf].id + '">' + escapeHtml(bFilters[bf].label) + '</button>';
    }
    html += '  </div>';

    html += '  <div class="baseline-error-list">';
    for (var i = 0; i < filtered.length; i++) {
      var item = filtered[i];
      html += '<article class="baseline-error-card">';
      html += '  <div class="error-card-head">';
      html += '    <div class="review-badges">';
      html += '      <span class="meta-chip is-accent">Câu ' + item.questionId + ' · ' + escapeHtml(item.category) + '</span>';
      html += '      <span class="meta-chip is-warn">' + escapeHtml(item.trapName) + '</span>';
      html += '    </div>';
      html += '    <div class="test-actions">';
      html += '      <button type="button" class="btn btn-outline btn-xs" data-action="view-baseline-passage" data-test-id="' + escapeHtml(testId) + '" data-passage-id="' + escapeHtml(item.passageId) + '">Xem ngữ liệu gốc</button>';
      html += '      <button type="button" class="btn btn-outline btn-xs" data-action="open-module" data-module-id="' + escapeHtml(item.moduleId) + '">Học ' + escapeHtml(item.moduleCode) + '</button>';
      html += '    </div>';
      html += '  </div>';

      html += '  <p class="question-prompt">' + escapeHtml(item.prompt) + '</p>';
      if (item.quote && item.quote.length) {
        html += '  <blockquote class="question-quote">';
        for (var ql = 0; ql < item.quote.length; ql++) {
          html += escapeHtml(item.quote[ql]) + (ql < item.quote.length - 1 ? '<br>' : '');
        }
        html += '  </blockquote>';
      }

      html += '  <div class="baseline-options-grid">';
      var optKeys = ['A', 'B', 'C', 'D'];
      for (var oi = 0; oi < optKeys.length; oi++) {
        var ok = optKeys[oi];
        var isPicked = ok === item.userPicked;
        var isCorrect = ok === item.correctAnswer;
        var oCls = 'baseline-opt-row';
        if (isPicked) oCls += ' is-picked-wrong';
        if (isCorrect) oCls += ' is-correct-ans';
        html += '    <div class="' + oCls + '">';
        html += '      <span class="option-key">' + ok + '</span>';
        html += '      <span class="baseline-opt-text">' + escapeHtml(item.options[ok] || '') + '</span>';
        if (isPicked) html += '<span class="baseline-opt-tag is-wrong">Bạn đã chọn</span>';
        if (isCorrect) html += '<span class="baseline-opt-tag is-correct">Đáp án đúng</span>';
        html += '    </div>';
      }
      html += '  </div>';

      html += '  <div class="baseline-analysis-grid">';
      html += '    <div class="baseline-analysis-cell">';
      html += '      <h3>Bản chất bẫy &amp; vì sao chọn nhầm</h3>';
      html += '      <p>' + escapeHtml(item.trapAnalysis) + '</p>';
      html += '    </div>';
      html += '    <div class="baseline-analysis-cell">';
      html += '      <h3>Giải thích đáp án đúng (' + escapeHtml(item.correctAnswer) + ')</h3>';
      html += '      <p>' + escapeHtml(item.detailedExplanation) + '</p>';
      html += '    </div>';
      html += '    <div class="baseline-analysis-cell">';
      html += '      <h3>Công thức / Giải pháp khắc phục</h3>';
      html += '      <p>' + escapeHtml(item.fixStrategy) + '</p>';
      html += '    </div>';
      html += '    <div class="baseline-analysis-cell">';
      html += '      <h3>Hành động khóa lỗ hổng</h3>';
      html += '      <p>' + escapeHtml(item.actionStep) + '</p>';
      html += '    </div>';
      html += '  </div>';
      html += '</article>';
    }
    html += '  </div>';
    html += '</section>';
    return html;
  }

  function renderErrorQuizHtml(logMap) {
    var qz = ui.quiz;
    if (!qz) return '';

    if (qz.done) {
      var htmlDone = '<section class="error-quiz-shell">';
      htmlDone += '  <div class="error-quiz-head">';
      htmlDone += '    <div><h3 class="trap-title">' + (qz.scheduled ? 'Hoàn thành lượt ôn hôm nay' : 'Hoàn thành lượt ôn tập Sổ lỗi sai') + '</h3><p class="module-source-line">Bạn làm đúng <strong>' + qz.roundCorrect + '/' + qz.items.length + '</strong> câu trong phiên này.';
      if (!qz.scheduled) htmlDone += ' Có <strong>' + qz.resolvedNow + '</strong> câu đã đạt 2 lần đúng liên tiếp.';
      htmlDone += '</p></div>';
      htmlDone += '    <button type="button" class="btn btn-primary btn-sm" data-action="close-error-quiz">' + (qz.scheduled ? 'Kết thúc lượt ôn' : 'Quay lại Sổ lỗi sai') + '</button>';
      htmlDone += '  </div>';
      htmlDone += '</section>';
      return htmlDone;
    }

    var item = qz.items[qz.index];
    var entry = logMap[item.key] && (item.transfer || logMap[item.key]);
    if (!entry) {
      qz.done = true;
      return renderErrorQuizHtml(logMap);
    }

    var html = '<section class="error-quiz-shell" aria-label="Phiên luyện lại câu sai">';
    html += '  <div class="error-quiz-head">';
    html += '    <div>';
    html += '      <span class="module-code">' + (item.transfer ? 'Cùng kỹ năng, ngữ liệu mới' : qz.scheduled ? 'Ôn hôm nay' : 'Luyện lại câu sai') + ' · Câu ' + (qz.index + 1) + '/' + qz.items.length + '</span>';
    html += '      <h3 class="trap-title">' + escapeHtml(entry.sourceLabel) + '</h3>';
    html += '    </div>';
    html += '    <div class="test-actions">';
    if (!qz.scheduled) html += '      <span class="error-streak-badge tabular">Chuỗi đúng liên tiếp: ' + (entry.consecutiveCorrect || 0) + '/2</span>';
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
    if (entry.passageFigure && entry.passageFigure.src) {
      html += '<figure class="error-passage-figure"><img src="' + escapeHtml(entry.passageFigure.src) + '" alt="' + escapeHtml(entry.passageFigure.alt || 'Minh họa ngữ liệu') + '"><figcaption>' + escapeHtml(entry.passageFigure.caption || '') + '</figcaption></figure>';
    }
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
      if (qz.scheduled) {
        html += qz.isCorrectPick ? '<p><strong>Chính xác.</strong></p>' : '<p><strong>Chưa chính xác.</strong> Đáp án đúng là <strong>' + escapeHtml(entry.answer) + '</strong>.</p>';
        if (qz.reviewMessage) html += '<p>' + escapeHtml(qz.reviewMessage) + '</p>';
      } else if (qz.isCorrectPick) {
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
      if (entry.evidence) {
        html += '<p style="margin:6px 0 0;"><strong>Căn cứ trong đoạn:</strong> ' + escapeHtml(entry.evidence) + '</p>';
      }
      if (entry.distractorNote) {
        html += '<p style="margin:6px 0 0;"><strong>Phân tích bẫy:</strong> ' + escapeHtml(entry.distractorNote) + '</p>';
      }
      html += '    <div style="margin-top: 12px;">';
      html += '      <button type="button" class="btn btn-primary btn-sm" data-action="next-error-quiz">' + (qz.index + 1 < qz.items.length ? 'Câu tiếp theo' : 'Hoàn tất phiên ôn') + '</button>';
      html += '    </div>';
      html += '  </div>';
    }

    html += '</section>';
    return html;
  }

  function displayReviewDate(date) {
    return date.split('-').reverse().join('/');
  }

  function recordScheduledReview(entry, passed, transferId) {
    var review = entry.review;
    var today = reviewDate(0);
    if (transferId && review.seenTransfers.indexOf(transferId) < 0) review.seenTransfers.push(transferId);
    if (!review.due || review.due > today) return '';

    if (!passed) {
      entry.review = resetReview(review, reviewDate(1));
      return 'Lượt kế tiếp từ ' + displayReviewDate(entry.review.due) + '.';
    }
    var days = REVIEW_INTERVALS[review.stage];
    review.stage += 1;
    review.due = days ? reviewDate(days) : null;
    return review.due ? 'Lượt kế tiếp từ ' + displayReviewDate(review.due) + '.' : 'Đã hoàn thành các mốc ôn của kỹ năng này.';
  }

  function renderTodayReview() {
    var logMap = loadErrorLog();
    var scheduled = getScheduledReviews(logMap);
    var today = reviewDate(0);
    var dueCount = scheduled.filter(function (item) { return item.due <= today; }).length;
    var baseline = window.HSCA_BASELINE_ERRORS;
    var hasBaseline = baseline && Array.isArray(baseline.items) && baseline.items.some(function (item) {
      return !logMap['exam:' + ((baseline.meta || {}).testId || 'hsca-2025-minh-hoa') + ':q' + item.questionId];
    });
    var html = '<section class="pinned-rec-banner" id="today-review" aria-labelledby="today-review-title">';
    html += '<div class="pinned-rec-head"><div><h2 id="today-review-title" class="recommend-title">Ôn hôm nay</h2>';
    if (dueCount) {
      html += '<p class="module-source-line" style="margin-top:4px;">' + dueCount + ' câu trong Sổ lỗi sai đến hạn. Mỗi lượt ôn tối đa ' + REVIEW_LIMIT + ' câu trong sổ, có thể kèm câu cùng kỹ năng trên ngữ liệu mới.</p>';
    } else if (scheduled.length) {
      html += '<p class="module-source-line" style="margin-top:4px;">Hôm nay không còn câu đến hạn. Lượt kế tiếp từ ' + displayReviewDate(scheduled[0].due) + '.</p>';
    } else {
      html += '<p class="module-source-line" style="margin-top:4px;">Câu sai từ bài thi và Luyện nhanh sẽ xuất hiện ở đây. Mỗi câu được hẹn ôn lại sau 1, 3 rồi 7 ngày nếu trả lời đúng.</p>';
    }
    html += '</div></div>';
    if (ui.quiz && ui.quiz.scheduled) {
      html += renderErrorQuizHtml(logMap);
    } else if (dueCount || hasBaseline) {
      html += '<div class="recommend-chips" style="margin-top:12px;">';
      if (dueCount) html += '<button type="button" class="btn btn-primary btn-sm" data-action="start-today-review">Bắt đầu ôn hôm nay</button>';
      else html += '<button type="button" class="btn btn-outline btn-sm" data-action="seed-baseline-errors">Nạp câu sai từ bài đầu vào</button>';
      html += '</div>';
    }
    return html + '</section>';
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

    if (ui.quiz && !ui.quiz.scheduled) {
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

    html += renderTodayReview();
    if(window.HSCA_LEARN)html+='<div data-lv-report>'+window.HSCA_LEARN.report()+'</div>';
    if (window.HSCA_LOGIC) html += window.HSCA_LOGIC.entry();

    // Backup Bar
    html += '<section class="backup-bar" aria-label="Sao lưu và đồng bộ dữ liệu">';
    html += '  <div><strong>Sao lưu &amp; Đồng bộ dữ liệu (JSON)</strong><div class="module-source-line">Lưu hoặc khôi phục toàn bộ lịch sử thi thử, bài viết Tự luận, bảng kiểm rubric, bản nháp phòng thi, tiến độ 8 chuyên đề, lộ trình 10 tuần và Sổ lỗi sai.</div></div>';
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
      html += '    <div class="progress-row"><strong>' + escapeHtml(item.category) + '</strong><span class="tabular">' + (item.total ? item.correct + '/' + item.total + ' câu (' + String(item.pct).replace('.', ',') + '%)' : 'Chưa có dữ liệu') + '</span></div>';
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

    // Deep analysis of the 5 baseline diagnostic errors
    html += renderBaselineErrorsSection();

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
      } else if (action === 'filter-baseline-errors') {
        ui.baselineFilter = btn.getAttribute('data-filter') || 'all';
        renderAnalyticsView();
      } else if (action === 'seed-baseline-errors') {
        seedBaselineErrorsToLog(false);
        renderAnalyticsView();
      } else if (action === 'quiz-baseline-errors') {
        var bKeys = seedBaselineErrorsToLog(false);
        startErrorQuiz(bKeys);
        var elQuizHost = $('error-log-heading');
        if (elQuizHost && elQuizHost.scrollIntoView) {
          elQuizHost.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else if (action === 'view-baseline-passage') {
        if (window.HSCA_APP && window.HSCA_APP.openPassageModal) {
          window.HSCA_APP.openPassageModal(
            btn.getAttribute('data-test-id') || 'hsca-2025-minh-hoa',
            btn.getAttribute('data-passage-id') || 'nl2'
          );
        }
      } else if (action === 'start-today-review') {
        var today = reviewDate(0);
        var dueKeys = getScheduledReviews(loadErrorLog()).filter(function (item) {
          return item.due <= today;
        }).slice(0, REVIEW_LIMIT).map(function (item) { return item.key; });
        if (dueKeys.length) startErrorQuiz(dueKeys, true);
      } else if (action === 'start-error-quiz') {
        startErrorQuiz();
      } else if (action === 'close-error-quiz') {
        ui.quiz = null;
        renderAnalyticsView();
      } else if (action === 'pick-error-quiz-opt') {
        if (!ui.quiz || ui.quiz.graded) return;
        var opt = btn.getAttribute('data-opt');
        if (!/^[ABCD]$/.test(opt)) return;
        var logMap = loadErrorLog();
        var current = ui.quiz.items[ui.quiz.index];
        var curKey = current.key;
        var entry = logMap[curKey];
        if (!entry) return;
        if (ui.quiz.scheduled) {
          entry.review = getReviewState(entry);
          if (!entry.review) return;
        }

        ui.quiz.picked = opt;
        ui.quiz.graded = true;
        ui.quiz.isCorrectPick = opt === (current.transfer || entry).answer;
        if (ui.quiz.isCorrectPick) ui.quiz.roundCorrect += 1;
        if (current.transfer) {
          ui.quiz.reviewMessage = recordScheduledReview(entry, ui.quiz.pairPassed && ui.quiz.isCorrectPick, current.transfer.id);
        } else if (ui.quiz.isCorrectPick) {
          var didResolve = recordCorrectForKey(logMap, curKey);
          ui.quiz.justResolved = didResolve;
          if (didResolve) ui.quiz.resolvedNow += 1;
        } else {
          ui.quiz.justResolved = false;
          entry.consecutiveCorrect = 0;
          entry.lastWrongPick = opt;
          entry.status = 'active';
          entry.updatedAt = new Date().toISOString();
          if (!ui.quiz.scheduled) entry.review = restartReviewAfterWrong(entry);
        }
        if (ui.quiz.scheduled && !current.transfer) {
          ui.quiz.pairPassed = ui.quiz.isCorrectPick;
          ui.quiz.reviewMessage = current.hasTransfer && ui.quiz.isCorrectPick ?
            'Làm tiếp câu cùng kỹ năng để cập nhật lịch ôn.' :
            recordScheduledReview(entry, ui.quiz.isCorrectPick);
        }
        saveErrorLog(logMap);
        renderAnalyticsView();
      } else if (action === 'next-error-quiz') {
        if (!ui.quiz || !ui.quiz.graded) return;
        if (ui.quiz.index + 1 < ui.quiz.items.length) {
          ui.quiz.index += 1;
          ui.quiz.picked = null;
          ui.quiz.graded = false;
          ui.quiz.isCorrectPick = false;
          ui.quiz.justResolved = false;
          ui.quiz.reviewMessage = '';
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
    buildBackup: buildBackup,
    restoreBackup: restoreBackup,
    openBaselineErrors: function () {
      ui.baselineFilter = 'all';
      renderAnalyticsView();
      if (window.HSCA_APP) window.HSCA_APP.switchView('radar');
      setTimeout(function () {
        var el = $('baseline-errors-section');
        if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    },
    openTodayReview: function () {
      renderAnalyticsView();
      if (window.HSCA_APP) window.HSCA_APP.switchView('radar');
      var section = document.getElementById('today-review');
      if (section && section.scrollIntoView) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    exportAllJson: exportAllJson,
    importAllJson: importAllJson
  };

  bindAnalyticsEvents();
})();
