(function () {
  'use strict';

  var root = document.getElementById('study-home-root');
  var packs = window.HSCA_MICRO_PRACTICE || [];
  var letters = ['A', 'B', 'C', 'D'];
  var KEY = 'hsca_reading_packs_v1';
  var stored = readStore() || { sets: {}, seen: {} };
  var activeId = '';

  function escape(value) { return window.HSCA_APP.escapeHtml(value); }

  function currentPack() {
    return packs.find(function (pack) { return pack.id === activeId; });
  }

  function currentAnswers(id) {
    if (!stored.sets[id]) stored.sets[id] = { picks: {}, checked: {} };
    return stored.sets[id];
  }

  function isObject(value) { return value && typeof value === 'object' && !Array.isArray(value); }

  function validateStore(value) {
    if (!isObject(value) || !isObject(value.sets) || !isObject(value.seen)) return false;
    var known = packs.flatMap(function (pack) { return pack.questions.map(function (question) { return String(question.id); }); });
    if (!Object.entries(value.seen).every(function (entry) { return known.includes(entry[0]) && entry[1] === true; })) return false;
    return Object.entries(value.sets).every(function (entry) {
      var pack = packs.find(function (item) { return item.id === entry[0]; });
      var state = entry[1];
      if (!pack || !isObject(state) || !isObject(state.picks) || !isObject(state.checked)) return false;
      var ids = pack.questions.map(function (question) { return String(question.id); });
      return Object.entries(state.picks).every(function (pick) { return ids.includes(pick[0]) && letters.includes(pick[1]); }) &&
        Object.entries(state.checked).every(function (answer) { return ids.includes(answer[0]) && answer[1] === true && letters.includes(state.picks[answer[0]]); });
    });
  }

  function readStore() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY) || 'null');
      return validateStore(data) ? data : null;
    } catch (error) { return null; }
  }

  function saveStore() {
    try { localStorage.setItem(KEY, JSON.stringify(stored)); } catch (error) {}
  }

  function questionHtml(question, number, state) {
    var chosen = state.picks[question.id];
    var checked = Boolean(state.checked[question.id]);
    var html = '<article class="baseline-error-card reading-pack-question" data-micro-question="' + escape(question.id) + '"><h4>Câu ' + number + '</h4><p>' + escape(question.prompt) + '</p><div class="reading-pack-options" role="group" aria-label="Phương án câu ' + number + '">';
    letters.forEach(function (letter) {
      var selected = chosen === letter;
      var result = checked && selected ? (letter === question.answer ? ' is-correct' : ' is-wrong') : '';
      html += '<button type="button" class="btn btn-outline reading-pack-option' + result + '" data-micro-action="pick" data-option="' + letter + '" aria-pressed="' + selected + '"' +
        (checked ? ' disabled' : '') + '><strong>' + letter + '.</strong> ' + escape(question.options[letter]) + '</button>';
    });
    html += '</div>';
    if (!checked) return html + '<button type="button" class="btn btn-primary btn-sm" data-micro-action="grade"' + (chosen ? '' : ' disabled') + '>Kiểm tra câu ' + number + '</button></article>';
    html += '<div class="reading-pack-feedback" role="status"><p><strong>' + (chosen === question.answer ? 'Đúng.' : 'Chưa đúng.') + '</strong></p><details><summary>Xem lời giải</summary><p>Đáp án ' + question.answer + '. ' + escape(question.explanation) + '</p>' +
      '<p><strong>Căn cứ:</strong> ' + escape(question.evidence) + '</p><details><summary>Vì sao các phương án khác sai?</summary><ul>' +
      letters.filter(function (letter) { return letter !== question.answer; }).map(function (letter) {
        return '<li><strong>' + letter + '.</strong> ' + escape(question.distractors[letter]) + '</li>';
      }) .join('') + '</ul></details></details></div>';
    if (window.HSCA_GEMINI) html += window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(question,currentPack(),chosen,{number:String(number)}));
    return html + '</article>';
  }

  function buildContent() {
    var pack = currentPack();
    var html = '<div class="filter-pills" role="group" aria-label="Chọn bộ Đọc hiểu">';
    html += packs.map(function (item) {
      return '<button type="button" class="filter-pill' + (item.id === activeId ? ' is-active' : '') + '" data-micro-action="open" data-pack-id="' + escape(item.id) +
        '" aria-pressed="' + (item.id === activeId) + '">' + escape(item.title) + '</button>';
    }).join('') + '</div>';
    if (!pack) return html + '<p class="questions-hint">Chọn một bộ để làm 5 câu. Sau khi trả lời, bạn có thể xem căn cứ và các phương án nhiễu.</p>';
    var state = currentAnswers(pack.id);
    var done = Object.keys(state.checked).length;
    var score = pack.questions.filter(function (question) { return state.checked[question.id] && state.picks[question.id] === question.answer; }).length;
    html += '<div class="reading-pack-header"><h3>' + escape(pack.title) + '</h3><p class="module-source-line">' + escape(pack.source) + '</p>' +
      '<div class="test-actions"><span class="questions-hint" role="status">Đã kiểm tra ' + done + '/' + pack.questions.length + ' · Đúng ' + score + '</span>' +
      '<button type="button" class="btn btn-outline btn-xs" data-micro-action="reset"' + (done || Object.keys(state.picks).length ? '' : ' disabled') + '>Làm lại bộ này</button></div></div>';
    html += '<div class="reading-pack-layout"><div class="reading-pack-passage"><h4>Ngữ liệu</h4><div class="passage-body">' +
      pack.passage.map(function (line) { return '<p>' + escape(line) + '</p>'; }).join('') + '</div></div><div class="reading-pack-questions">';
    return html + pack.questions.map(function (question, index) { return questionHtml(question, index + 1, state); }).join('') + '</div></div>';
  }

  function render() {
    if (!packs.length) return '';
    stored = readStore() || stored;
    return '<section class="section-block reading-packs" aria-labelledby="reading-packs-heading"><h2 class="section-title" id="reading-packs-heading">Luyện 6 bộ Đọc hiểu ngắn</h2>' +
      '<div data-micro-root>' + buildContent() + '</div><details class="essay-outline-box reading-pack-sources"><summary>Nguồn đọc thêm có bài tập</summary>' +
      '<div class="essay-outline-body"><ul class="essay-outline-steps">' +
      '<li><a href="https://vi.wikisource.org/wiki/Truy%E1%BB%87n_Ki%E1%BB%81u" target="_blank" rel="noopener noreferrer">Truyện Kiều · Wikisource</a>. Chọn sáu dòng liên tiếp rồi tìm một hình ảnh mà nghĩa thay đổi khi đọc cùng dòng trước và sau.</li>' +
      '<li><a href="https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS?locations=VN" target="_blank" rel="noopener noreferrer">Tỉ lệ dân số đô thị Việt Nam · World Bank</a>. Chọn hai năm, tính chênh lệch theo điểm phần trăm và nêu một điều biểu đồ chưa cho biết.</li>' +
      '<li><a href="https://tuyensinh.hnue.edu.vn/tin-tuc/de-thi-tham-khao-spt-2026-576" target="_blank" rel="noopener noreferrer">Đề tham khảo SPT 2026 · ĐH Sư phạm Hà Nội</a>. Luyện thêm Đọc hiểu từ đề SPT và đối chiếu đáp án của kỳ thi này.</li>' +
      '</ul></div></details></section>';
  }

  function logResult(pack, question, choice) {
    if (!window.HSCA_ANALYTICS) return;
    var poetry = pack.genre === 'poetry';
    var modelQuestion = Object.assign({}, question, {
      passageId: pack.id,
      quote: [question.evidence],
      distractorNote: letters.filter(function (letter) { return letter !== question.answer; }).map(function (letter) {
        return letter + ': ' + question.distractors[letter];
      }).join(' · ')
    });
    window.HSCA_ANALYTICS.syncPracticeResults({
      id: poetry ? 'cd1-tho' : 'cd2-nghi-luan', practiceLogId: 'micro-' + pack.id, code: pack.title, genreKey: poetry ? 'Thơ / Văn nghệ' : 'Nghị luận',
      practice: { questions: [modelQuestion], passages: [{ id: pack.id, title: pack.title, paragraphs: pack.passage }] }
    }, { [question.id]: choice });
  }

  root.addEventListener('click', function (event) {
    var button = event.target.closest('button[data-micro-action]');
    if (!button) return;
    var action = button.dataset.microAction;
    var panel = root.querySelector('[data-micro-root]');
    if (action === 'open') {
      activeId = button.dataset.packId;
      panel.innerHTML = buildContent();
      panel.querySelector('button.is-active').focus();
      return;
    }
    var pack = currentPack();
    if (!pack) return;
    var state = currentAnswers(pack.id);
    if (action === 'reset') {
      delete stored.sets[pack.id];
      saveStore();
      panel.innerHTML = buildContent();
      panel.querySelector('button.is-active').focus();
      return;
    }
    var card = button.closest('[data-micro-question]');
    var qIndex = pack.questions.findIndex(function (item) { return String(item.id) === card.dataset.microQuestion; });
    var question = pack.questions[qIndex];
    if (!question || state.checked[question.id]) return;
    if (action === 'pick') {
      state.picks[question.id] = button.dataset.option;
      saveStore();
      card.querySelectorAll('[data-micro-action="pick"]').forEach(function (item) {
        item.setAttribute('aria-pressed', String(item === button));
      });
      card.querySelector('[data-micro-action="grade"]').disabled = false;
    } else if (action === 'grade' && state.picks[question.id]) {
      state.checked[question.id] = true;
      stored.seen[question.id] = true;
      saveStore();
      logResult(pack, question, state.picks[question.id]);
      panel.innerHTML = buildContent();
      var feedback = panel.querySelectorAll('.reading-pack-question')[qIndex].querySelector('.reading-pack-feedback');
      feedback.tabIndex = -1;
      feedback.focus({ preventScroll: true });
    }
  });

  window.HSCA_READING_PACKS = {
    render: render, validateStore: validateStore,
    results: function () { return (readStore() || stored).sets; },
    hasSeenQuestion: function (id) { return Boolean((readStore() || stored).seen[id]); }
  };
})();
