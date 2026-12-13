(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const tests = window.HSCA_TESTS;
  const tutor = window.HSCA_TUTOR;
  const esc = tutor.escape;
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').trim();
  const labels = {
    'Đề 01': ['Minh họa H-SCA 2025', 'Đề minh họa của HCMUE. Hình được dựng lại, đáp án và lời giải trên web dùng để tham khảo.'],
    'Đề 02': ['AI và rác vũ trụ', 'Mở rộng từ SPT 2025. Thêm 10 câu và một truyện để luyện theo cấu trúc 20 câu.'],
    'Đề 03': ['Ôn tổng hợp', 'Dùng lại ngữ liệu từ Đề 01 và 02 cho buổi B30. Phù hợp để ôn lại lỗi cũ.'],
    'Đề 04': ['Đèn ở trạm cuối', 'Luyện kết nối hình ảnh thơ với chuyển biến cảm xúc.'],
    'Đề 05': ['Sợi dây chuông màu xanh', 'Luyện sự dịch chuyển điểm nhìn. Phần viết đảo thứ tự nghị luận xã hội và văn học.'],
    'Đề 06': ['Đường gấu áo', 'Đọc sơ đồ nguyệt thực, nhận ra cách phản biện và theo dõi một hình ảnh thơ qua nhiều khổ.'],
    'Đề 07': ['Chiếc ghế ngoài khuôn hình', 'Phân biệt tiêu chí phân loại, giới hạn suy luận và điểm nhìn của người kể chuyện.'],
    'Đề 08': ['Trước phút mở màn', 'Đọc biểu đồ, kiểm tra lập luận và phân tích xung đột qua lời thoại, hành động, đạo cụ.']
  };
  const href = id => 'https://drive.google.com/file/d/' + id + '/view';
  const papers = [
    ['HCMUE · Minh họa H-SCA 2025', 'Đọc hiểu 20 câu, viết đoạn 200–250 chữ và bài khoảng 600 chữ trong tổng thời gian 90 phút. Lời giải Đề 01 do trang biên soạn.',
      [['PDF gốc', tests[0].sourceUrl]], 'hcmue'],
    ['HNUE · SPT 2025 · Mã 123', 'Luyện lại 10 câu trắc nghiệm theo thứ tự gốc. Mỗi câu đúng được 0,3 điểm ở phần này. Hình và lời giải trên web được biên soạn lại. Xem tệp của trường để đối chiếu đầy đủ cả phần viết.',
      [['Đề và đáp án', href('1TAfAovZ1mFnitCWA2EBGfBww7i4uTvm5')], ['Trang công bố', 'https://nvsp.hnue.edu.vn/Tin-n%E1%BB%95i-b%E1%BA%ADt/p/300']], 'spt'],
    ['HNUE · Tham khảo SPT 2026', 'Mở mục số 1 trên trang của trường, vào thư mục chung rồi chọn Ngữ văn. Đây là tài liệu tham khảo được trường dẫn cho năm 2026.',
      [['Trang đề và đáp án', 'https://tuyensinh.hnue.edu.vn/tin-tuc/de-thi-tham-khao-spt-2026-576']]],
    ['HNUE · ĐGNL 2024', 'Khi luyện, gạch chân từ giới hạn phạm vi trong từng câu hỏi. Sau đó dò từng câu với tệp đáp án.',
      [['Đề chính thức', href('1OUXQOnOdqUg-67-6HqRpDTMyjVjn4k0W')], ['Đáp án', href('16hKyd3jSH6CoUhYG5dD4z4VbFzmRoBlf')], ['Trang công bố', 'https://www.hnue.edu.vn/tin-tuc/de-thi-va-dap-an-cac-bai-thi-danh-gia-nang-luc-cua-truong-dai-hoc-su-pham-ha-noi-nam-2024']]],
    ['HNUE · ĐGNL 2023 · Mã 140', 'Trước khi dò đáp án, ghi lại một căn cứ cho mỗi lựa chọn còn phân vân. So sánh căn cứ với văn bản.',
      [['Đề chính thức', href('136F8_x-C9Ytj8CobJCsz86iPiiXHKWdH')], ['Đáp án', href('1FKXXh19u0nsMaFuLRUUZb8J5GpbwXSuh')], ['Trang công bố', 'https://hnue.edu.vn/tin-tuc/9278?page=1']]],
    ['HNUE · ĐGNL 2022', 'Thử lập dàn ý phần viết trong 5 phút, rồi so với các ý trong hướng dẫn chấm của năm đó.',
      [['Đề chính thức', href('1wTzgTUgLpX-eMDdBhYe8g18DXgx1-AMJ')], ['Đáp án', href('1MeLb1IJHfttSgX6tuf0c68boGaKppw1P')], ['Trang công bố', 'https://hnue.edu.vn/tin-tuc/9035/de-thi-va-dap-an-cac-bai-thi-danh-gia-nang-luc-cua-truong-dai-hoc-su-pham-ha-noi-nam-2022.html']]]
  ];
  const filters = ['Tất cả', 'Mới', 'Chưa thi', 'Đang làm', 'Thơ', 'Truyện', 'Kịch'];
  let selected = '', filter = 'Tất cả', schools = false, context;

  function sources() {
    return '<p class="bank-help">H-SCA là kỳ thi của ĐH Sư phạm TP.HCM (HCMUE). Các đề của ĐH Sư phạm Hà Nội (HNUE) dùng để luyện thêm. Cấu trúc và cách chấm từng kỳ có thể khác nhau. Tệp gốc mở ở thẻ mới và cần mạng.</p><div class="paper-list">' +
      papers.map(([title, note, links, action]) => '<article class="paper"><h3>' + title + '</h3><p>' + note +
        '</p><div class="test-actions">' + (action ? '<button class="btn btn-sm btn-primary" data-paper="' + action + '">' +
          (action === 'hcmue' ? 'Mở Đề 01' : 'Luyện 10 câu SPT') + '</button>' : '') + tutor.links(links) + '</div></article>').join('') + '</div>';
  }

  function choose(id) {
    filter = 'Tất cả';
    schools = false;
    $('exam-query').value = '';
    selected = id;
  }

  function settings(test, state, draft) {
    const id = test.id;
    const mode = state.selectedModeByTest[id] || draft?.mode || test.defaultMode || 'reading';
    const savedMinutes = draft?.mode === 'reading' ? draft.durationSeconds / 60 : undefined;
    const mins = state.selectedMinutesByTest[id] ?? (test.timeOptions.includes(savedMinutes) ? savedMinutes : test.defaultMinutes);
    return { mode, mins };
  }

  function show(test, draft, latest, savedPicks) {
    const id = test.id;
    const { mode, mins } = settings(test, context.state, draft);
    const headings = labels[test.code];
    const action = (key, label, cls, attr = '') => '<button type="button" data-test-id="' + esc(id) + '" data-action="' + key +
      '" class="' + cls + '" ' + attr + '>' + label + '</button>';
    const title = test.code + ' · ' + headings[0];
    const reads = test.passages.map(ps => {
      const group = tutor.category(ps);
      const count = tutor.progress(id, ps.id, savedPicks);
      const length = ps.questionRange[1] - ps.questionRange[0] + 1;
      const name = ps.title || (group === 'Thông tin' ? 'Xâm nhập mặn ở đồng bằng sông Cửu Long' : 'Kĩ năng của thế kỉ mới');
      return '<button type="button" class="study-passage-link" data-tutor="' + esc(ps.id) + '"><span><b>' + group +
        '</b> <small>· Câu ' + ps.questionRange.join('–') + '</small><span class="passage-name">' + esc(name) +
        '</span></span><span>' + (count ? (count === length ? 'Xem lại' : 'Tiếp tục') + ' ' + count + '/' + length : 'Học từng câu') + ' ›</span></button>';
    }).join('');
    const reference = test.sourceUrl ? [['PDF gốc HCMUE', test.sourceUrl]] :
      test === tests[1] ? [['Đối chiếu SPT 2025', papers[1][2][0][1]]] : test.passages.flatMap(p => p.references || []);
    const firstType = /xã hội/i.test(test.essays[0].typeLabel) ? 'Đoạn xã hội · Bài văn học' : 'Đoạn văn học · Bài xã hội';
    return '<article class="test-card bank-detail" id="selected-exam" data-test-id="' + esc(id) + '">' +
      '<div class="bank-title"><div><span class="bank-tag">' + (test === tests[0] ? 'Minh họa' : test === tests[1] ? 'Chuyển thể' : 'Mô phỏng') +
      '</span><h3>' + esc(title) + '</h3></div><span class="bank-type">' + firstType + '</span></div>' +
      '<p class="bank-help">' + esc(headings[1]) + '</p>' +
      (draft && (draft.mode !== mode || (mode === 'reading' && draft.durationSeconds !== mins * 60)) ?
        '<p class="bank-help">Tiếp tục sẽ giữ chế độ và thời gian của bản nháp. Chọn “Làm lại từ đầu” nếu muốn áp dụng thiết lập mới.</p>' : '') +
      (latest ? '<div class="last-read"><span>Đọc hiểu gần nhất <b>' + latest.correctCount + '/' + latest.totalQuestions +
        '</b> · ' + context.formatDuration(latest.elapsedSeconds) + '</span>' + action('review-latest','Xem lại bài làm','btn btn-sm btn-ghost') + '</div>' : '') +
      '<div class="bank-modes" role="group" aria-label="Chế độ thi">' + ['reading','full90'].map(m =>
        action('pick-mode', m === 'reading' ? '<b>Luyện nhanh Đọc hiểu</b><small>20 câu trắc nghiệm</small>' :
        '<b>Thi thử 90 phút</b><small>20 câu + 2 câu tự luận</small>', 'bank-mode', 'aria-pressed="' + (m === mode) + '" data-mode="' + m + '"')).join('') + '</div>' +
      '<div class="bank-setup">' + (mode === 'full90' ? '<div class="bank-pacing" aria-label="Phân bổ gợi ý"><span>0–25′ Đọc hiểu</span><span>25–45′ Đoạn văn</span><span>45–85′ Bài văn</span><span>85–90′ Soát bài</span></div>' :
        '<div class="time-selector" role="group" aria-label="Thời gian đọc hiểu">' + test.timeOptions.map(m =>
          action('pick-time', m ? m + ' phút' : 'Không giới hạn', 'time-pill' + (mins === m ? ' is-active' : ''),
            'aria-pressed="' + (mins === m) + '" data-minutes="' + m + '"')).join('') + '</div>') +
      '<div class="test-actions">' + (draft ? action('resume-test', 'Tiếp tục ' + (draft.mode === 'full90' ? 'thi 90 phút' : 'đọc hiểu') +
        ' · ' + Object.keys(draft.answers || {}).length + '/20', 'btn btn-primary') + action('restart-test','Làm lại từ đầu','btn btn-outline') :
        action('start-test',mode === 'full90' ? 'Bắt đầu thi 90 phút' : 'Bắt đầu làm bài', 'btn btn-primary')) + '</div></div>' +
      '<div class="guided-list"><h4>Luyện riêng từng ngữ liệu</h4><p class="bank-help">Có gợi ý và giải thích. Tiến độ lưu riêng với bài thi.</p>' + reads + '</div>' +
      '<div class="bank-links">' + action('practice-writing','Luyện 2 câu viết','btn btn-outline btn-sm') +
        tutor.links(reference) + '</div></article>';
  }

  function render(ctx) {
    context = ctx || context;
    const { getDraft, getHistory } = context;
    const drafts = new Map(tests.map(t => [t.id, getDraft(t.id)]));
    const history = getHistory();
    const latest = t => history.find(item => item.testId === t.id);
    const fresh = t => t.passages.some(p => p.references?.length);
    const query = fold($('exam-query').value);
    const savedPicks = tutor.read();
    const chipScroll = $('exam-chips').scrollLeft || 0;
    const visible = tests.filter(test => {
      const names = test.passages.map(p => [p.title, tutor.category(p), p.source].join(' '));
      const haystack = fold([test.code, ...labels[test.code], test.title, ...names, ...test.questions.map(q => q.skill || '')].join(' '));
      if (!query.split(/\s+/).every(part => haystack.includes(part))) return false;
      if (filter === 'Chưa thi') return !latest(test) && !drafts.get(test.id);
      if (filter === 'Đang làm') return !!drafts.get(test.id);
      if (filter === 'Mới') return fresh(test);
      return filter === 'Tất cả' || test.passages.some(p => tutor.category(p) === filter);
    });
    $('local-exams').textContent = 'Làm trên web · ' + tests.length;
    $('school-exams').textContent = 'Đề do trường công bố · ' + papers.length;
    $('local-exams').setAttribute('aria-pressed', String(!schools));
    $('school-exams').setAttribute('aria-pressed', String(schools));
    $('bank-search').hidden = $('test-list').hidden = schools;
    $('official-papers').hidden = !schools;
    const matchesLesson = query.split(/\s+/).every(word =>
      'chua de doc hieu logic doi dap an nghi luan xa hoi nlxh than tuong lech lac tho chieu song thuong huu thinh cau 12 13 14 18 pham vi doc suy luan can cu bang chung dan chung doc den dau la du trang non mui buoi 44 dang luyen 56'.includes(word));
    const showLesson = !schools && matchesLesson && ['Tất cả', 'Thơ', 'Mới'].includes(filter);
    const requested = query.match(/\b(12|13|14|18)\b/);
    const poetry = filter === 'Thơ' || /\b(tho|chieu|song|thuong|huu|thinh)\b/.test(query);
    $('logic-entry-home').innerHTML = showLesson ? window.HSCA_LOGIC.entry(requested ? Number(requested[1]) : poetry ? 13 : 12) : '';
    if (schools) { $('official-papers').innerHTML = sources(); return; }
    $('exam-chips').innerHTML = filters.map(f =>
      '<button type="button" class="filter-pill' + (filter === f ? ' is-active' : '') + '" aria-pressed="' + (filter === f) + '" data-bank-filter="' + f + '">' + f + '</button>').join('');
    $('exam-chips').scrollLeft = chipScroll;
    const current = visible.find(t => t.id === selected) || visible.find(t => drafts.get(t.id)) ||
      visible.find(t => fresh(t) && !latest(t)) || visible[0];
    const legacy = getDraft('spt-2025-legacy-10') ? '<button type="button" class="btn btn-outline" data-action="resume-test" data-test-id="spt-2025-legacy-10">Tiếp tục Đề 02 bản cũ (10 câu)</button>' : '';
    if (!current) {
      $('test-list').innerHTML = '<div class="bank-empty">' + (showLesson ? 'Bài chữa này gồm hai ngữ liệu đọc hiểu. ' : 'Không có đề khớp. ') +
        '<button class="btn btn-outline btn-sm" data-reset-bank>Xem tất cả đề</button></div>' + legacy;
      return;
    }
    selected = current.id;
    $('test-list').innerHTML = '<div class="bank-body"><div role="group" class="bank-menu" aria-label="Chọn đề">' + visible.map(t => {
      const status = drafts.get(t.id) ? 'Đang làm' : latest(t) ? latest(t).correctCount + '/20' : fresh(t) ? 'Mới' : '';
      return '<button class="bank-item" type="button" data-choose="' + esc(t.id) + '" aria-pressed="' + (t === current) + '">' +
        '<span>' + t.code + ' · ' + tutor.category(t.passages[2]) + (status ? '<em>' + status + '</em>' : '') + '</span><strong>' +
        esc(labels[t.code][0]) + '</strong></button>';
    }).join('') + '</div>' + show(current, drafts.get(selected), latest(current), savedPicks) + '</div>' + legacy;
    alignMenu();
  }

  // Đưa thẻ đang chọn vào khung nhìn khi danh sách cuộn ngang.
  function alignMenu() {
    const menu = $('test-list').querySelector('.bank-menu');
    if (!menu || menu.scrollWidth <= menu.clientWidth) return;
    const item = menu.querySelector('[aria-pressed="true"]');
    if (item) menu.scrollLeft = item.offsetLeft - menu.firstElementChild.offsetLeft;
  }

  function startWriting(test, state) {
    state.writingAttempt = state.customPracticePrompt = null;
    state.essaySubtab = 'studio';
    state.essayScenario = /xã hội/i.test(test.essays[0].typeLabel) ? 'scenarioB' : 'scenarioA';
    test.essays.forEach((essay, i) => {
      state.selectedPromptBySlot[state.essayScenario + '_c' + (i+1)] = essay.id;
    });
  }

  $('local-exams').addEventListener('click', () => { schools = false; render(); });
  $('school-exams').addEventListener('click', () => { schools = true; render(); });
  $('exam-query').addEventListener('input', () => render());
  $('exam-chips').addEventListener('click', e => {
    const el = e.target.closest('[data-bank-filter]');
    if (!el) return;
    filter = el.dataset.bankFilter;
    render();
    $('exam-chips').querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  });
  $('official-papers').addEventListener('click', e => {
    const el = e.target.closest('[data-paper]');
    if (!el) return;
    if (el.dataset.paper === 'hcmue') window.HSCA_APP.prepareTest(tests[0].id, 'full90');
    else tutor.open(tests[1], 'spt');
  });
  $('test-list').addEventListener('click', e => {
    const el = e.target.closest('[data-choose], [data-tutor], [data-reset-bank]');
    if (!el) return;
    if (el.hasAttribute('data-tutor')) return tutor.open(tests.find(t => t.id === selected), el.dataset.tutor);
    if (el.hasAttribute('data-reset-bank')) choose('');
    else selected = el.dataset.choose;
    render();
    const menu = $('test-list').querySelector('.bank-menu');
    if (menu) {
      menu.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    }
  });
  function openLink() {
    const hash = window.location?.hash;
    const match = tests.find(t => hash === '#de-' + t.code.split(' ').pop());
    if (match) choose(match.id);
    else if (hash === '#de-goc') schools = true;
    else return;
    if (context) {
      render();
      window.HSCA_APP.switchView('home');
      $('test-list-heading').scrollIntoView({ block:'start' });
    }
  }
  window.HSCA_BANK = { render, settings, choose, startWriting, alignMenu, openLink };
})();
