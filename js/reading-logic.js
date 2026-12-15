(function () {
  'use strict';
  const { cases, extra, passages, references } = window.HSCA_READING_LOGIC;
  const all = cases.concat(extra);
  const { escape: esc, links } = window.HSCA_TUTOR;
  const root = document.getElementById('reading-logic-root');
  const key = 'hsca_reading_logic_v1';
  const letters = ['A', 'B', 'C', 'D'];
  const modes = {
    'chua-de': { title: 'Chữa 4 câu', list: cases },
    'lam-lai': { title: 'Làm lại 4 câu', list: cases },
    'luyen-them': { title: 'Luyện thêm 11 câu', list: extra }
  };
  let mode, current, answers = {}, saveFailed = false, revealed = false;
  const isObject = value => value && typeof value === 'object' && !Array.isArray(value);
  const url = (name, id) => '#' + name + '-' + id;
  const isReview = () => mode === 'chua-de';
  const graded = q => answers[q.id]?.checked;
  const checked = list => list.filter(graded);
  const activeList = () => modes[mode].list;
  const logKey = id => 'study:song-thuong:q' + id;

  function validate(value) {
    return isObject(value) && Object.entries(value).every(([id, item]) =>
      all.some(q => String(q.id) === id) && isObject(item) &&
      letters.includes(item.first) && letters.includes(item.pick) && typeof item.checked === 'boolean' &&
      typeof item.note === 'string' && item.note.length <= 240);
  }

  function read() {
    if (saveFailed) return answers;
    try {
      const data = JSON.parse(localStorage.getItem(key) || '{}');
      return validate(data) ? data : {};
    } catch (_) { return answers; }
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(answers)); saveFailed = false; }
    catch (_) { saveFailed = true; }
    const alert = root.querySelector('[data-lc-warning]');
    if (alert) alert.hidden = !saveFailed;
  }

  function addScores(addPick) {
    const data = read();
    for (const q of all) {
      const item = data[q.id];
      if (item?.checked) addPick(passages[q.passageId].category, q, item.pick);
    }
  }

  function log(q, picked) {
    const ps = passages[q.passageId];
    const entry = {
      ...q, explanation: [q.explanation, q.limit].filter(Boolean).join(' '),
      distractorNote: Object.entries(q.distractors).map(([k, reason]) => k + '. ' + reason).join(' ')
    };
    window.HSCA_ANALYTICS.syncPracticeResults({
      id: ps.moduleId, practiceLogId: 'song-thuong', genreKey: ps.category,
      code: (q.comparison ? 'Chữa đề · ' : 'Luyện thêm · ') + ps.title,
      practice: { questions: [entry], passages: [ps] }
    }, { [q.id]: picked });
  }

  // Only an explicit request adds sample mistakes. Never overwrite a real attempt or a review streak.
  function addExampleErrors(button) {
    const previous = window.HSCA_ANALYTICS.getErrorLog();
    const missing = cases.filter(q => !previous[logKey(q.id)] && !graded(q));
    if (missing.length) {
      if (!window.confirm('Thêm ' + missing.length + ' câu mẫu chưa chốt vào Sổ lỗi sai với phương án dễ nhầm trong bài chữa? Điểm luyện và lỗi đã có vẫn giữ nguyên.')) return;
      missing.forEach(q => log(q, q.comparison));
    }
    const updated = window.HSCA_ANALYTICS.getErrorLog();
    const count = missing.filter(q => updated[logKey(q.id)]).length;
    button.textContent = count !== missing.length ? 'Chưa lưu đủ, thử lại' :
      count ? 'Đã thêm ' + count + ' câu' : 'Không còn câu cần thêm';
    button.disabled = count === missing.length;
  }

  function entry(id = 12, moduleIndex) {
    const q = cases.find(q => q.id === id);
    const single = q.passageId === 'tho';
    return '<div class="sc-launch"><a class="logic-entry" href="' + url('chua-de', q.id) + '">' +
      '<span class="logic-emblem" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M5 4h13l-3-3m3 3-3 3M19 20H6l3 3m-3-3 3-3M5 12l4 4 9-8"/></svg></span>' +
      '<span><strong>Khi nào nên đổi đáp án?</strong><small>' +
      (single ? 'Chiều sông Thương · Chủ thể trữ tình, từ lặp và hình ảnh thơ' :
        'Thần tượng lệch lạc &amp; Chiều sông Thương · Câu 12, 13, 14, 18') +
      '</small></span><b>' + (single ? 'Chữa câu ' + q.id : 'Xem bài chữa') + ' →</b></a>' +
      window.HSCA_SCOPE.entry(moduleIndex) + '</div>';
  }

  function changeSummary(questions, first, final) {
    if (!first || !final) return '';
    const items = questions.filter(q => letters.includes(first[q.id]) && letters.includes(final[q.id]));
    if (!items.length) return '';
    const changes = items.filter(q => first[q.id] !== final[q.id]);
    const gains = changes.filter(q => final[q.id] === q.answer).length;
    const losses = changes.filter(q => first[q.id] === q.answer).length;
    const label = changes.length ? gains + ' sai → đúng · ' + losses + ' đúng → sai · ' +
      (changes.length - gains - losses) + ' sai → sai' : 'Đều giữ đáp án đầu';
    return '<details class="logic-changes"><summary>So lần đầu với lúc chốt <span>' + label + '</span></summary>' +
      '<p>Đối chiếu ' + items.length + ' câu có đủ hai lựa chọn. Câu quay lại đáp án đầu được tính là giữ.</p>' +
      (changes.length ? '<ul>' + changes.map(q => {
        const a = first[q.id], b = final[q.id];
        const result = a === q.answer ? 'Đúng → Sai' : b === q.answer ? 'Sai → Đúng' : 'Sai → Sai';
        return '<li><strong>Câu ' + esc(q.id) + '</strong> · ' + a + ' → ' + b + ' · ' + result + '</li>';
      }).join('') + '</ul>' : '') +
      '<p>Trước khi đổi, thử điền “Mình bỏ … vì chữ … và chọn … vì …”. Nếu chỉ có một liên tưởng mới, hãy đọc lại phạm vi câu hỏi.</p></details>';
  }

  function roundSummary() {
    const list = checked(activeList());
    const first = {}, final = {};
    list.forEach(q => { first[q.id] = answers[q.id].first; final[q.id] = answers[q.id].pick; });
    return changeSummary(list, first, final);
  }

  function passageText(show) {
    const ps = passages[current.passageId];
    return ps.paragraphs.map((paragraph, i) => {
      let html = esc(paragraph);
      if (show) {
        current.evidence.forEach((phrase, n) => {
          html = html.replace(esc(phrase), match => '<mark data-lc-mark="' + n + '">' + match + '</mark>');
        });
      }
      return '<p><span aria-hidden="true">' + (i + 1).toString().padStart(2, '0') + '</span>' + html + '</p>';
    }).join('');
  }

  function reader(show) {
    const ps = passages[current.passageId];
    return '<aside class="logic-reader" aria-label="Ngữ liệu ' + esc(ps.title) + '">' +
      '<header><div><h2>' + esc(ps.title) + '</h2><small>' + esc(ps.credit) + '</small></div>' +
      '<button class="btn btn-sm btn-outline" type="button" data-lc="evidence"' + (show ? '' : ' hidden') + '>Căn cứ 1/' + current.evidence.length + ' ↓</button></header>' +
      '<div class="logic-text" tabindex="0" aria-label="Đọc đoạn trích">' + passageText(show) +
      '<div class="bank-links">' + links([ps.source]) + '</div></div></aside>';
  }

  function pointAt(index, bringIntoView) {
    const box = root.querySelector('.logic-text');
    const hit = box.querySelector('[data-lc-mark="' + index + '"]');
    if (!hit) return;
    box.querySelectorAll('mark').forEach(el => el.classList.toggle('at-mark', el === hit));
    box.scrollTop += hit.getBoundingClientRect().top - box.getBoundingClientRect().top - Math.min(75, box.clientHeight / 4);
    const next = root.querySelector('[data-lc="evidence"]');
    next.dataset.index = index;
    next.textContent = 'Căn cứ ' + (index + 1) + '/' + current.evidence.length + ' ↓';
    next.setAttribute('aria-label', 'Đang xem căn cứ ' + (index + 1) + '. Chuyển đến căn cứ tiếp theo');
    if (bringIntoView) root.querySelector('.logic-reader').scrollIntoView({block:'nearest'});
  }

  function explanation(q, item) {
    const pick = item?.pick || q.comparison;
    const alt = pick === q.answer ? q.comparison : pick;
    const remaining = letters.filter(k => k !== q.answer && k !== alt);
    const pair = (k, label, cls, detail) =>
      '<section class="logic-option ' + cls + '"><div><b>' + k + '</b><span><small>' + label + '</small>' +
      '<strong>' + esc(q.options[k]) + '</strong></span></div><p>' + esc(detail) + '</p></section>';
    const first = item && item.first !== item.pick ? '<p class="logic-trace">Ban đầu <strong>' + item.first +
      '</strong> → Chốt <strong>' + item.pick + '</strong>' +
      (item.first === q.answer ? ' · Đổi từ đúng sang sai' : pick === q.answer ? ' · Sửa đúng' : ' · Cả hai lựa chọn đều sai') + '</p>' : '';
    const note = item?.note.trim() ? '<p class="logic-note"><b>Căn cứ bạn ghi</b> · ' + esc(item.note) + '</p>' : '';
    return (window.HSCA_GEMINI && !item ? window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(q,passages[q.passageId],q.comparison)) : '') +
      first + note +
      (alt ? pair(alt, item && pick !== q.answer ? 'Bạn chọn' : 'Phương án dễ nhầm', 'logic-trap',
        alt === q.comparison ? q.why : q.distractors[alt]) : '') +
      (q.pivot ? '<div class="logic-pivot"><b>Thử hỏi lại</b> ' + esc(q.pivot) + '</div>' : '') +
      pair(q.answer, (q.comparison ? 'Đáp án theo đề' : 'Đáp án bài luyện') +
        (item && pick === q.answer ? ' · Bạn chọn' : ''), 'logic-key', q.explanation) +
      (q.limit ? '<p class="logic-limit"><strong>' + (q.id === 13 ? 'Điểm còn tranh luận' : 'Đọc kĩ hơn') + '</strong> · ' + esc(q.limit) + '</p>' : '') +
      (q.id === 18 ? '<p class="logic-pivot"><b>Thử đổi câu hỏi</b>Nếu chỉ hỏi trăng giống múi bưởi ở nét nào, hãy dừng ở dáng cong. Đề hỏi cảm nhận nên cần xem vầng trăng ấy hiện ra trong cảnh nào. <a class="logic-link" href="#luyen-pham-vi-5">Khi nào có thể chọn vị ngọt? Thử câu 5 →</a></p>' : '') +
      ([12,13,14,18].includes(q.id)&&window.HSCA_TIMELINE?window.HSCA_TIMELINE.smallBtn('Q'+q.id,'Xem mốc giảng cùng kĩ năng'):'') +
      '<details class="logic-more"><summary>Đối chiếu các phương án còn lại</summary>' +
      remaining.map(k => '<p><strong>' + k + '. ' + esc(q.options[k]) + '</strong> ' + esc(q.distractors[k]) + '</p>').join('') +
      (item && item.first !== q.answer && item.first !== pick ? '<p>Lựa chọn đầu của bạn là ' + item.first + '.</p>' : '') +
      '</details>' +
      (q.check ? '<details class="logic-more logic-check"><summary>Tự kiểm tra · ' + esc(q.check[0]) +
        '</summary><p>' + esc(q.check[1]) + '</p></details>' : '');
  }
  function choicePanel(item) {
    if (!item) return '<p class="logic-hint">Chọn một phương án. Bạn có thể đổi trước khi chốt.</p>';
    if (item.checked) {
      const right = item.pick === current.answer;
      return '<div class="logic-feedback"><strong tabindex="-1" role="status" class="guide-feedback ' + (right ? 'good' : 'bad') + '">' +
        (right ? 'Đúng' : 'Chưa đúng') + (current.comparison ? ' theo đề' : '') + '</strong>' +
        '<button type="button" data-lc="show" aria-expanded="false" aria-controls="logic-solution" class="btn btn-outline btn-sm">Xem lời giải và căn cứ</button></div>' +
        (window.HSCA_GEMINI ? window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(current,passages[current.passageId],item.pick,
          {first:item.first,reason:item.note})) : '') +
        '<div id="logic-solution" hidden></div>';
    }
    const changed = item.first !== item.pick;
    return '<div class="logic-decision"><b>' + (changed ? 'Định đổi ' + item.first + ' → ' + item.pick : 'Lần đầu chọn ' + item.first) + '</b>' +
      '<label for="logic-note">' + (changed ? 'Chi tiết nào khiến ' + item.first + ' kém thuyết phục hơn ' + item.pick + '?' :
        'Từ nào trong bài giúp bạn chọn ' + item.pick + '?') + '</label>' +
      '<input id="logic-note" type="text" maxlength="240" placeholder="Ghi ngắn căn cứ (tùy chọn)" value="' + esc(item.note) + '">' +
      '<div>' + (changed ? '<button type="button" data-lc="keep" class="btn btn-outline">Giữ ' + item.first + '</button>' : '') +
      '<button type="button" data-lc="grade" class="btn btn-primary">Chốt ' + item.pick + '</button></div></div>';
  }

  function practice(q, item) {
    return '<div class="guide-options" role="group" aria-labelledby="logic-prompt">' +
      letters.map(k => '<button class="guide-option" type="button" data-lc="pick" data-letter="' + k +
        '" aria-pressed="' + (k === item?.pick) + '"' + (item?.checked ? ' disabled' : '') + '><b>' + k + '</b><span>' +
        esc(q.options[k]) + '</span></button>').join('') + '</div><div data-lc-decision>' + choicePanel(item) + '</div>';
  }

  function modeLink(name, label) {
    const list = modes[name].list;
    const target = list.includes(current) ? current : list.find(q => !graded(q)) || list[0];
    return '<a href="' + url(name, target.id) + '"' + (mode === name ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }

  function nav() {
    return '<nav class="logic-nav' + (isReview() ? ' logic-cases' : '') + '" aria-label="Chọn câu">' +
      activeList().map(q => {
        const status = isReview() ? '' : graded(q) ? (answers[q.id].pick === q.answer ? 'good' : 'bad') : '';
        return '<a href="' + url(mode, q.id) + '" class="guide-number" data-state="' + status + '"' +
          (q === current ? ' aria-current="step"' : '') + ' aria-label="Câu ' + q.id +
          (status ? status === 'good' ? ', đúng' : ', sai' : '') + '">' +
          (isReview() ? '<b>Câu ' + q.id + '</b><span>' + esc(q.skill) + '</span>' : q.id) + '</a>';
      }).join('') + '</nav>';
  }

  function controls() {
    const list = activeList(), i = list.indexOf(current);
    const next = list[i + 1] || (!isReview() && list.find(q => !graded(q) && q !== current));
    const prev = list[i - 1];
    const link = (q, back) => '<a class="btn btn-sm ' + (back ? 'btn-outline' : 'btn-primary') + '" href="' +
      url(mode, q.id) + '">' + (back ? '← ' : '') + 'Câu ' + q.id + (back ? '' : ' →') + '</a>';
    return '<div class="guide-controls">' + (prev ? link(prev, true) : '') +
      (isReview() ? '<a class="logic-link" href="' + url('lam-lai', current.id) + '">Tự làm câu này</a>' : '') +
      (next ? link(next, false) : isReview() ? '<a class="btn btn-sm btn-primary" href="#lam-lai-12">Làm lại 4 câu →</a>' : '') +
      '</div>';
  }

  function draw() {
    const q = current;
    const list = activeList();
    const done = checked(list);
    const score = done.filter(q => answers[q.id].pick === q.answer).length;
    const subtitle = isReview() ? 'Trước khi đổi, tìm chi tiết làm đáp án cũ yếu đi và chi tiết ủng hộ đáp án mới.' :
      mode === 'lam-lai' ? 'Chọn lần đầu, đọc lại rồi chốt. Chỉ đáp án chốt được chấm theo đề.' :
      '11 câu do trang biên soạn lại trên cùng hai ngữ liệu. Số câu dùng để đối chiếu với đề luyện.';
    revealed = isReview();
    root.innerHTML = '<div class="logic-header"><div><span class="bank-tag">ĐỌC HIỂU &nbsp; / &nbsp; NGHỊ LUẬN XÃ HỘI &amp; THƠ</span>' +
      '<h1>Khi nào nên đổi đáp án?</h1></div><nav class="logic-modes" aria-label="Cách học">' +
      Object.entries(modes).map(([name, data]) => modeLink(name, data.title)).join('') + '</nav></div>' +
      '<div class="logic-intro"><p>' + subtitle + '</p>' +
      '<a class="logic-link" href="#pham-vi-doc">Đọc đến đâu là đủ? · Tra 44 dạng →</a>' +
      '<details class="logic-method"><summary>Cách so hai đáp án</summary><ol>' +
      '<li><b>Đề hỏi gì?</b> Khoanh đúng phạm vi. Nếu đề hỏi hai dòng thơ, dùng cả bài để kiểm tra cách hiểu hai dòng đó.</li>' +
      '<li><b>Chữ nào làm căn cứ?</b> Gạch chân phần khó chứng minh nhất ở mỗi đáp án. Một phương án chỉ đúng một nửa vẫn có thể là bẫy.</li>' +
      '<li><b>Thử tìm một trường hợp khác.</b> Nếu câu chữ vẫn đúng mà suy luận của mình có thể sai, hãy hạ mức tin vào suy luận ấy.</li>' +
      '<li><b>Có lí do để đổi chưa?</b> Chọn phương án giải thích được nhiều chi tiết liên quan hơn, cần ít giả định hơn. Hãy đổi khi phát hiện mình đọc sót chữ, nhầm phạm vi hoặc tìm thấy bằng chứng mạnh hơn.</li>' +
      '</ol></details></div>' +
      '<p role="alert" data-lc-warning' + (saveFailed ? '' : ' hidden') + '>Trình duyệt chưa lưu được tiến độ. Đừng tải lại trang khi đang làm.</p>' +
      '<div class="logic-toolbar">' + nav() +
      (isReview() ? '' : '<span role="status">Đã chốt ' + done.length + '/' + list.length + ' · Đúng ' + score + '</span>') + '</div>' +
      '<div class="logic-layout">' + reader(isReview()) + '<article class="logic-card">' +
      '<span class="bank-tag">Câu ' + q.id + ' &nbsp;·&nbsp; ' + passages[q.passageId].genre + ' &nbsp;·&nbsp; ' +
      (q.level === 'NB' ? 'Nhận biết' : 'Thông hiểu') + '</span>' +
      '<h2 id="logic-prompt" tabindex="-1">' + esc(q.prompt) + '</h2>' +
      (isReview() ? explanation(q) : practice(q, answers[q.id])) +
      controls() + '</article></div><div class="logic-foot">' +
      (isReview() ? '<button class="btn btn-outline btn-sm" type="button" data-lc="seed">Thêm 4 câu mẫu vào Sổ lỗi sai</button>' :
        roundSummary() + (list.some(q => answers[q.id]) ?
        '<button type="button" class="btn btn-outline btn-sm" data-lc="reset">Làm mới lượt này</button>' : '')) +
      '<details class="logic-sources"><summary>Ngữ liệu và đáp án</summary>' +
      '<p>Hai đoạn trích giữ cách viết và dấu lược của bản đề. Câu 12, 13, 14 và 18 dùng phương án và đáp án trong ảnh bài làm. Phần phân tích và 11 câu luyện thêm do trang biên soạn. Đây là tài liệu luyện tập, chưa có xác nhận là đề chính thức của HCMUE.</p>' +
      '<div class="bank-links">' + links([passages.nl.source, passages.tho.source, ...references]) + '</div></details></div>';
    if (revealed) pointAt(0);
  }

  const match = hash => /^#(chua-de|lam-lai|luyen-them)-(\d+)$/.exec(hash || '');
  function openLink() {
    if (window.HSCA_SCOPE.openLink()) { current = null; return true; }
    const params = match(window.location?.hash);
    if (!params) return false;
    const question = modes[params[1]].list.find(item => String(item.id) === params[2]);
    if (!question) return false;
    current = question;
    mode = params[1];
    answers = read();
    window.HSCA_APP.switchView('logic');
    draw();
    root.querySelector('#logic-prompt')?.focus({preventScroll:true});
    if (isReview() && document.fonts?.status === 'loading') {
      document.fonts.ready.then(() => {
        if (current === question && revealed && !document.getElementById('view-logic').hidden) {
          pointAt(Number(root.querySelector('[data-lc="evidence"]').dataset.index), false);
        }
      });
    }
    return true;
  }

  function updatePick(letter) {
    if (!letters.includes(letter)) return;
    const item = answers[current.id] ||= { first: letter, pick: letter, note: '', checked: false };
    item.pick = letter;
    save();
    root.querySelectorAll('[data-lc="pick"]').forEach(el => el.setAttribute('aria-pressed', el.dataset.letter === letter));
    root.querySelector('[data-lc-decision]').innerHTML = choicePanel(item);
    root.querySelector('[data-letter="' + letter + '"]').focus({preventScroll:true});
  }

  root.addEventListener('input', event => {
    if (event.target.id !== 'logic-note' || isReview() || graded(current)) return;
    answers[current.id].note = event.target.value.slice(0, 240);
    save();
  });

  root.addEventListener('click', event => {
    const button = event.target.closest('button[data-lc]');
    if (!button || !current) return;
    const action = button.dataset.lc, item = answers[current.id];
    if (action === 'evidence' && revealed) {
      pointAt((Number(button.dataset.index) + 1) % current.evidence.length, true);
    } else if (action === 'seed' && isReview()) {
      addExampleErrors(button);
    } else if (isReview()) return;
    else if (action === 'reset') {
      if (!window.confirm('Xóa lựa chọn và ghi chú của lượt ' + modes[mode].title.toLowerCase() +
        '? Sổ lỗi sai và các bài khác vẫn được giữ.')) return;
      activeList().forEach(q => delete answers[q.id]);
      save();
      const target = url(mode, activeList()[0].id);
      if (window.location.hash === target) openLink();
      else window.location.hash = target;
    } else if (action === 'show' && item?.checked) {
      revealed = !revealed;
      const box = root.querySelector('#logic-solution');
      box.innerHTML = revealed ? explanation(current, item) : '';
      box.hidden = !revealed;
      button.textContent = revealed ? 'Ẩn lời giải' : 'Xem lời giải và căn cứ';
      button.setAttribute('aria-expanded', revealed);
      const text = root.querySelector('.logic-text');
      text.innerHTML = passageText(revealed);
      root.querySelector('[data-lc="evidence"]').hidden = !revealed;
      if (revealed) {
        pointAt(0);
        button.scrollIntoView({block:'start'});
      }
    } else if (!item?.checked && action === 'pick') {
      updatePick(button.dataset.letter);
    } else if (item && !item.checked && action === 'keep') {
      updatePick(item.first);
    } else if (item && !item.checked && action === 'grade') {
      item.checked = true;
      save();
      log(current, item.pick);
      const y = root.querySelector('.logic-text').scrollTop;
      draw();
      root.querySelector('.logic-text').scrollTop = y;
      const feedback = root.querySelector('.guide-feedback');
      feedback.focus({preventScroll:true});
      root.querySelector('.logic-feedback').scrollIntoView({block:'nearest'});
    }
  });

  window.HSCA_LOGIC = { entry, validate, openLink, changeSummary, addScores, isLink: hash => !!match(hash) || window.HSCA_SCOPE.isLink(hash) };
})();
