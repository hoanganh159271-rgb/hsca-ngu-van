(function () {
  'use strict';

  var KEY = 'hsca_essay_revisions_v1';
  var MAX_DRAFT_LENGTH = 16000;
  var studio = document.getElementById('essay-list');
  var number = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 });

  function plainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function shortText(value, max) {
    return typeof value === 'string' && value.length <= max;
  }

  function validGrade(grade) {
    if (!plainObject(grade) || ![2, 4].includes(grade.maxScore) || !Number.isFinite(grade.total) ||
        grade.total < 0 || grade.total > grade.maxScore || !shortText(grade.summary, 2000) ||
        (grade.excerpt !== undefined && !shortText(grade.excerpt, 500)) ||
        !Array.isArray(grade.steps) || grade.steps.length !== 2 || !grade.steps.every(function (step) { return shortText(step, 1000); }) ||
        !Array.isArray(grade.criteria) || grade.criteria.length !== (grade.maxScore === 2 ? 5 : 6)) return false;
    return grade.criteria.every(function (item) {
      return plainObject(item) && shortText(item.label, 120) && shortText(item.feedback, 1500) &&
        Number.isFinite(item.score) && Number.isFinite(item.maxScore) && item.maxScore > 0 &&
        item.maxScore <= grade.maxScore && item.score >= 0 && item.score <= item.maxScore;
    });
  }

  function validSnapshot(entry) {
    return plainObject(entry) && shortText(entry.text, MAX_DRAFT_LENGTH) && Boolean(entry.text.trim()) &&
      shortText(entry.savedAt, 40) && Number.isFinite(Date.parse(entry.savedAt)) &&
      (entry.grade === undefined || validGrade(entry.grade));
  }

  function validateStore(value) {
    return plainObject(value) && Object.entries(value).every(function (pair) {
      var id = pair[0], record = pair[1];
      return /^[A-Za-z0-9][A-Za-z0-9_-]{0,140}$/.test(id) && plainObject(record) &&
        Object.entries(record).every(function (field) {
          return ['base', 'revised', 'latest'].includes(field[0]) && validSnapshot(field[1]);
        });
    });
  }

  function readStore() {
    try {
      var stored = JSON.parse(localStorage.getItem(KEY) || '{}');
      return validateStore(stored) ? stored : {};
    } catch (error) { return {}; }
  }

  function recordFor(store, id) {
    return Object.prototype.hasOwnProperty.call(store, id) ? store[id] : {};
  }

  function matchingGrade(record, text) {
    var match = [record.latest, record.revised, record.base].find(function (entry) {
      return entry && entry.grade && entry.text.trim() === text.trim();
    });
    return match ? match.grade : null;
  }

  function escape(value) {
    return window.HSCA_APP.escapeHtml(value);
  }

  function scoreText(grade) {
    return grade ? number.format(grade.total) + ' / ' + number.format(grade.maxScore) + ' điểm' : 'Chưa chấm';
  }

  function snapshotHtml(entry, title) {
    var html = '<section class="revision-version"><h4>' + title + '</h4>';
    if (!entry) return html + '<p class="questions-hint">Chưa lưu.</p></section>';
    html += '<p class="questions-hint"><time datetime="' + escape(entry.savedAt) + '">' + escape(new Date(entry.savedAt).toLocaleString('vi-VN')) + '</time> · Gemini: ' + scoreText(entry.grade) + '</p>';
    html += '<p class="revision-text">' + escape(entry.text) + '</p>';
    if (entry.grade) {
      if (entry.grade.excerpt) html += '<blockquote>' + escape(entry.grade.excerpt) + '</blockquote>';
      html += '<p>' + escape(entry.grade.summary) + '</p><ol class="essay-outline-steps">' +
        entry.grade.steps.map(function (step) { return '<li>' + escape(step) + '</li>'; }).join('') + '</ol>';
    }
    return html + '</section>';
  }

  function compareHtml(record) {
    if (!record.base) return '<p class="questions-hint">Lưu bản đầu, sửa trực tiếp trong ô viết, rồi lưu bản sửa để xem cạnh nhau.</p>';
    var html = '<div class="revision-grid">' + snapshotHtml(record.base, 'Bản đầu') + snapshotHtml(record.revised, 'Bản sửa') + '</div>';
    var before = record.base.grade, after = record.revised && record.revised.grade;
    if (!before || !after) return html;
    var changed = after.criteria.map(function (item) {
      var old = before.criteria.find(function (criterion) { return criterion.label === item.label; });
      if (!old) return '';
      var difference = item.score - old.score;
      return '<tr><th scope="row">' + escape(item.label) + '</th><td>' + number.format(old.score) + '</td><td>' + number.format(item.score) + '</td><td>' +
        (difference > 0 ? '+' : '') + number.format(difference) + '</td></tr>';
    }).join('');
    return html + '<h4>Thay đổi theo bảng tiêu chí</h4><div class="table-wrap"><table class="breakdown-table"><thead><tr>' +
      '<th scope="col">Tiêu chí</th><th scope="col">Bản đầu</th><th scope="col">Bản sửa</th><th scope="col">Chênh lệch</th></tr></thead><tbody>' + changed + '</tbody></table></div>';
  }

  function panel(id) {
    var saved = recordFor(readStore(), id);
    var submittedBase = id.indexOf('submitted-') === 0 && Boolean(saved.base);
    return '<details class="essay-outline-box essay-revisions"><summary>So sánh bản đầu và bản sửa</summary>' +
      '<div class="essay-outline-body"><div class="test-actions">' +
      (submittedBase ? '<span class="questions-hint">Bản đầu là bài đã nộp.</span>' : '<button type="button" class="btn btn-outline btn-sm" data-revision-save="base">Lưu làm bản đầu</button>') +
      '<button type="button" class="btn btn-outline btn-sm" data-revision-save="revised">Lưu làm bản sửa</button></div>' +
      '<p class="essay-coach-status questions-hint" role="status"></p><div data-revision-comparison>' + compareHtml(saved) + '</div></div></details>';
  }

  function renderComparison(card, record) {
    var target = card.querySelector('[data-revision-comparison]');
    if (target) target.innerHTML = compareHtml(record);
  }

  studio.addEventListener('click', function (event) {
    var button = event.target.closest('[data-revision-save]');
    if (!button) return;
    var card = button.closest('.essay-card');
    var editor = card.querySelector('.essay-textarea');
    var status = button.closest('.essay-revisions').querySelector('[role="status"]');
    var text = editor.value.trim(), slot = button.dataset.revisionSave;
    if (!text || text.length > MAX_DRAFT_LENGTH) {
      status.textContent = text ? 'Bản nháp dài hơn 16.000 ký tự.' : 'Bạn cần viết bài trước khi lưu.';
      return;
    }
    var store = readStore(), id = card.dataset.promptId, record = recordFor(store, id);
    if (slot === 'revised' && !record.base) {
      status.textContent = 'Hãy lưu bản đầu trước.';
      return;
    }
    if (text === (slot === 'revised' ? record.base.text : record.revised?.text)) {
      status.textContent = 'Hai bản đang giống nhau. Hãy sửa nội dung trước khi lưu.';
      return;
    }
    if (record[slot] && record[slot].text !== text && !window.confirm('Thay phiên bản đã lưu bằng bản nháp hiện tại?')) return;
    var grade = matchingGrade(record, text);
    record[slot] = { text: text, savedAt: new Date().toISOString() };
    if (grade) record[slot].grade = grade;
    store[id] = record;
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      renderComparison(card, record);
      status.textContent = slot === 'base' ? 'Đã lưu bản đầu.' : 'Đã lưu bản sửa.';
    } catch (error) { status.textContent = 'Trình duyệt không lưu được phiên bản này.'; }
  });

  function recordGrade(card, text, grade) {
    return recordSubmittedGrade(card.dataset.promptId,text,grade,card);
  }
  function recordSubmittedGrade(id, text, grade, card) {
    if (!validGrade(grade) || !shortText(text, MAX_DRAFT_LENGTH) || !text.trim()) return false;
    var store = readStore(), record = recordFor(store, id);
    record.latest = { text: text, savedAt: new Date().toISOString(), grade: grade };
    ['base', 'revised'].forEach(function (name) {
      if (record[name] && record[name].text.trim() === text.trim()) record[name].grade = grade;
    });
    store[id] = record;
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
      if (card) renderComparison(card, record);
      return true;
    } catch (error) { return false; }
  }

  function seedSubmitted(id, text, savedAt) {
    if (!shortText(text, MAX_DRAFT_LENGTH) || !text.trim() || !Number.isFinite(Date.parse(savedAt))) return;
    var store = readStore(), record = recordFor(store, id);
    if (record.base) return;
    var grade = matchingGrade(record, text);
    record.base = { text: text, savedAt: savedAt };
    if (grade) record.base.grade = grade;
    store[id] = record;
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (error) {}
  }

  function renderExamples() {
    var examples = window.HSCA_WRITE_REVISION_EXAMPLES || [];
    var html = '<section class="section-block revision-library" aria-label="Bài mẫu trước và sau khi sửa"><p class="questions-hint">Đọc bản đầu, thử sửa một đoạn rồi đối chiếu bản sửa và chú giải.</p>';
    return html + examples.map(function (example) {
      var rubrics = window.HSCA_ESSAY_RUBRICS;
      var criteria = (example.length === 200 ? rubrics.cau1 : rubrics.cau2).items;
      function paragraphs(values) { return (values || []).map(function (paragraph) { return '<p>' + escape(paragraph) + '</p>'; }).join(''); }
      var notes = example.annotations.map(function (note) {
        var criterion = criteria.find(function (item) { return item.id === note.criterionId; });
        return '<li><strong>' + escape(criterion ? criterion.label : note.criterionId) + '</strong><br><span class="questions-hint">Trước:</span> ' + escape(note.before) +
          '<br><span class="questions-hint">Sau:</span> ' + escape(note.after) + '<br>' + escape(note.explanation) + '</li>';
      }).join('');
      return '<article class="sample-card"><h3 class="outline-card-title">' + escape(example.title) + '</h3>' +
        '<p class="module-source-line">' + escape(example.type) + ' · Khoảng ' + example.length + ' chữ · Tự biên soạn</p>' +
        '<p class="sample-prompt-box">' + escape(example.prompt) + '</p>' +
        (example.reference?.length ? '<details class="essay-outline-box"><summary>Đọc ngữ liệu</summary><div class="essay-outline-body">' + paragraphs(example.reference) + '</div></details>' : '') +
        '<details class="essay-outline-box"><summary>Đọc bản đầu</summary><div class="essay-outline-body sample-essay-body">' + paragraphs(example.before) + '</div></details>' +
        '<p><strong>Thử sửa:</strong> ' + escape(example.exercise) + '</p>' +
        '<details class="essay-outline-box"><summary>Xem bản sửa và chú giải</summary><div class="essay-outline-body sample-essay-body">' + paragraphs(example.after) +
        '<h4>Vì sao sửa như vậy?</h4><ul class="essay-outline-steps">' + notes + '</ul></div></details></article>';
    }).join('') + '</section>';
  }

  window.HSCA_ESSAY_REVISIONS = {
    validateStore: validateStore, panel: panel, recordSubmittedGrade: recordSubmittedGrade, recordGrade: recordGrade, renderExamples: renderExamples, seedSubmitted: seedSubmitted,
    getGrade: function (id, text) { return matchingGrade(recordFor(readStore(), id), text); }
  };
})();
