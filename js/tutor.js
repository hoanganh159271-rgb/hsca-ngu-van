(function () {
  'use strict';
  const root = document.getElementById('tutor-root');
  const key = 'hsca_guided_v1';
  const tests = window.HSCA_TESTS;
  const modules = window.HSCA_READING_MODULES;
  const escape = text => String(text ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const links = refs => refs.map(([label, url]) => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(label) + ' ↗</a>').join('');
  const categories = ['Thơ','Nghị luận','Thông tin','Truyện','Kí','Kịch'];
  function category(ps) {
    return categories.find(c => ps.category.toLowerCase().includes(c.toLowerCase())) || 'Văn học';
  }
  const method = [
    ['Tìm mạch cảm xúc', 'Gạch dưới từ chỉ thời gian và từ lặp. Chia bài theo những lúc giọng thơ đổi. Với mỗi phần, ghi một cảm xúc và một chi tiết làm căn cứ.',
      '“Mẹ thả gấu áo” → “con gập tay áo”.', 'Hai bàn tay cùng sửa áo nhưng người chăm sóc đã đổi vai. Cặp động từ ngược chiều giúp thấy sự trưởng thành của người con.', 'Kể lại việc may áo sẽ bỏ qua điều gì?', 'Màu vải và hai động tác đối ứng gợi cả kí ức tuổi nhỏ và sự biết ơn khi người con trở về.'],
    ['Phân biệt luận đề và mục đích', 'Ghi mỗi đoạn bằng một động từ như nêu, giải thích, bác bỏ. Ghép các ý để tìm điều tác giả bảo vệ. Sau đó hỏi người viết muốn người đọc thay đổi điều gì.',
      'Một bài nêu chuyện bỏ phiếu chọn ghế đá rồi bàn về các nhóm dễ bị bỏ sót.', 'Luận đề là cần xét đủ góc nhìn khi biểu quyết. Mục đích là thuyết phục người đọc tìm hiểu nhóm ít lên tiếng trước khi quyết định.', 'Có nên chọn “hướng dẫn đặt ghế” làm mục đích?', 'Đặt ghế chỉ là tình huống dẫn vào vấn đề. Thử bỏ ví dụ đó, phần bàn về cách ra quyết định vẫn còn nguyên.'],
    ['Đọc đúng đơn vị và phạm vi', 'Tìm tên biểu đồ, đơn vị, mốc thời gian và mẫu số. Tách số đã đo khỏi kết luận phải suy ra. Kiểm tra các từ “mọi”, “luôn”, “chắc chắn”.',
      'Hai khay cùng nhận 10 lít nước. Một khay thu 5 lít, khay kia thu 8 lít.', 'Tỉ lệ tương ứng là 50% và 80%. Hiệu là 30 điểm phần trăm. Mức tăng tương đối so với khay thứ nhất là 3/5 = 60%.', 'Có thể khẳng định 2 lít còn lại ở khay thứ hai đã thấm hết?', 'Chưa đủ dữ liệu. Nước còn có thể đọng lại hoặc chưa chảy tới chỗ thu.'],
    ['Tách người kể khỏi điểm nhìn', 'Tìm người xưng tên hoặc đại từ kể chuyện. Xét người đọc được biết cảm giác của ai, ở thời điểm nào. Tìm một chi tiết được hiểu khác đi về cuối truyện.',
      '“Lan dừng trước cửa. Sao hôm nay con ngõ dài đến thế?”', 'Người kể gọi nhân vật bằng tên ở ngôi thứ ba. Câu hỏi đưa cảm nhận chủ quan của Lan vào lời kể, gợi điểm nhìn bên trong.', 'Đổi thành “Lan đi hết con ngõ dài một trăm mét” thì điều gì mất đi?', 'Số đo cho biết độ dài nhưng không còn cho thấy con ngõ bỗng dài ra trong cảm nhận của Lan.'],
    ['Đọc sự việc và cái tôi trong kí', 'Chia hai cột. Một cột ghi những gì người viết quan sát hoặc thuật lại. Cột kia ghi liên tưởng, thái độ, lựa chọn từ ngữ. Xem mạch kể hay mạch cảm xúc giữ vai trò chính.',
      '“Bến mở lúc năm giờ. Tôi nghe tuổi nhỏ trở mình trong tiếng máy đò.”', 'Giờ mở bến là dữ kiện có thể kiểm tra. “Tuổi nhỏ trở mình” là cách người viết diễn tả kí ức thức dậy.', 'Chỉ cần có đại từ “tôi” là đủ kết luận đây là kí trữ tình?', 'Chưa đủ. Cần xem cả văn bản được tổ chức theo diễn biến sự việc hay theo liên tưởng và cảm xúc.'],
    ['Đọc kịch qua mục tiêu và hành động', 'Ghi điều từng nhân vật muốn. Khoanh hành động làm đối phương đổi ý. Đọc chỉ dẫn sân khấu cùng với lời nói để thấy điều nhân vật chưa nói ra.',
      'Mai muốn mở màn đúng giờ. An muốn người ở hàng ghế đầu theo dõi được lời thoại. An tắt tiếng đoạn phim.', 'Hành động tạo một phép thử khiến Mai nhận ra khó khăn của khán giả. Xung đột tiến triển ngay cả khi nhân vật im lặng.', 'Dòng trong ngoặc “Mai lật úp tấm biển” là lời thoại gì?', 'Đây là chỉ dẫn về hành động biểu diễn. Diễn viên thể hiện bằng động tác, không cần đọc thành lời.'],
    ['Gọi tên tu từ từ quan hệ nghĩa', 'Thử khôi phục cách nói thông thường. Nếu hai đối tượng có nét tương đồng, xét ẩn dụ. Nếu gọi bằng một bộ phận hay dấu hiệu gần gũi, xét hoán dụ. Cuối cùng lí giải hiệu quả trong câu.',
      '“Những bàn tay cùng dựng lại mái trường.”', 'Bàn tay là bộ phận được dùng để chỉ những người lao động. Hoán dụ này làm nổi bật công sức trực tiếp và sự chung tay.', '“Giọng nói ấm” chuyển cảm giác theo hướng nào?', 'Từ cảm giác nhiệt thuộc xúc giác sang âm thanh thuộc thính giác, qua đó gợi sự gần gũi.'],
    ['Từ văn bản đến phong cách', 'Chọn một đặc điểm có thể kiểm tra như cách kể, kiểu hình ảnh hoặc nhịp câu. Đặt hai đoạn cạnh nhau, chỉ ra điểm lặp lại và nét khác biệt rồi giới hạn kết luận theo ngữ liệu.',
      'Hai đoạn cùng tả một bến sông. Đoạn thứ nhất dồn nhiều động từ ngắn, đoạn thứ hai liên tiếp dùng câu hỏi hồi tưởng.', 'Cùng đề tài nhưng nhịp câu tạo hai cách cảm nhận khác nhau. Một bên nhấn chuyển động, một bên để kí ức lấn vào hiện tại.', 'Có thể chỉ dựa vào hình ảnh bến sông để xác định chắc chắn tác giả?', 'Chưa thể. Một đề tài có thể gặp ở nhiều tác giả. Cần thêm dữ kiện về ngôn ngữ, giọng điệu và xuất xứ.']
  ];
  const skills = {
    'Điều kiện': 'Tìm các điều kiện phải giữ nguyên. Kiểm tra xem có thể đảo chiều mệnh đề hay không.',
    'Đọc sơ đồ': 'Đọc chú thích và đơn vị. Chỉ kết luận trong phạm vi hình thể hiện. Phân biệt đại lượng đo được và đại lượng phải tính.',
    'Phạm vi kết luận': 'Thử tìm một trường hợp ngoại lệ cho các từ “đều”, “chắc chắn” và “duy nhất”.',
    'Phép liên kết': 'Thử thay đại từ bằng cụm từ đứng trước nó, hoặc nối hai câu bằng một quan hệ từ. Đọc lại xem ý còn khớp không.',
    'Phản biện': 'Tách lời người phản đối khỏi lời tác giả. Tìm chỗ tác giả đồng ý một phần và chỗ tác giả giới hạn điều vừa thừa nhận.',
    'Nhan đề': 'Đối chiếu từ khóa nhan đề với cả phần mở và phần kết.',
    'Chi tiết nghệ thuật': 'Đặt chi tiết cạnh hành động ngay trước và sau. Thử bỏ nó đi để xem điều gì khó nhận ra hơn.',
    'Vai trò dẫn chứng': 'Tạm bỏ ví dụ. Đọc hai câu gần nó nhất và xem nhận định nào mất đi sức thuyết phục.',
    'Cấu tứ': 'Tìm một cặp chi tiết tương ứng ở đầu và cuối. Gọi tên điều giữ nguyên và điều đã đổi.',
    'Hàm ý': 'Xem câu này đáp lại lời hoặc cử chỉ nào. Thử diễn đạt điều người nói để người nghe tự hiểu.',
    'Vận dụng': 'Viết nguyên tắc thành một động từ và một điều kiện. Kiểm tra từng phương án xem đã thỏa cả hai chưa.',
    'Ngôn ngữ thơ': 'Thử viết lại bằng lời thường rồi so sánh xem cách kết hợp từ nào tạo liên tưởng mới.',
    'Thể thơ': 'Đếm số tiếng ở vài dòng đầu và cuối, kiểm tra chu kì lặp của số tiếng, cách gieo vần và ngắt nhịp.',
    'Nhịp điệu': 'Đọc thành tiếng hai lần, lần sau bỏ chỗ ngắt khác thường. Cảm giác nào thay đổi?',
    'Nghĩa trong ngữ cảnh': 'Đọc thêm một câu đứng trước và một câu đứng sau. Thay nghĩa dự đoán vào rồi thử xem văn bản còn hợp lí không.'
  };
  function miniLesson(id) {
    const item = method[modules.findIndex(m => m.id === id)];
    if (!item) return '';
    return '<section class="walkthrough"><h3>' + item[0] + '</h3><p>' + item[1] + '</p><blockquote>' + item[2] +
      '</blockquote><details><summary>Xem cách phân tích</summary><p>' + item[3] + '</p></details><details><summary>Tự kiểm tra · ' +
      item[4] + '</summary><p>' + item[5] + '</p></details></section>';
  }
  const valid = v => v && typeof v === 'object' && !Array.isArray(v);
  function validate(data) {
    return !!valid(data) && Object.entries(data).every(([id, picks]) => {
      const test = tests.find(t => t.id === id);
      return test && valid(picks) && Object.entries(picks).every(([num, choice]) =>
        test.questions.some(q => String(q.id) === num) && ['A','B','C','D'].includes(choice));
    });
  }
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      if (validate(data)) return data;
    } catch (_) {}
    return {};
  }
  let test, section, index, list, records;
  const sptQuestions = t => t.questions.filter(q => q.id <= 5 || (q.id >= 8 && q.id <= 12));
  const picks = () => records[test.id];
  function progress(id, ps, data = read()) {
    const saved = data[id] || {};
    return tests.find(t => t.id === id).questions.filter(q => ps === q.passageId && saved[q.id]).length;
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(records)); }
    catch (_) { window.alert('Không thể lưu tiến độ luyện riêng. Hãy kiểm tra dung lượng trình duyệt.'); }
  }
  function hint(ps, q) {
    const m = method[categories.indexOf(category(ps))] || method[7];
    return skills[q.skill] || m[1];
  }
  function explanation(q, ps, choice) {
    const lines = (q.evidence || []).map(n => {
      const block = ps.blocks[n-1];
      if (block.type === 'figure') return '<p>Đối chiếu hình và chú thích trong ngữ liệu.</p>';
      const prior = ps.blocks.slice(0,n).filter(b => b.type === block.type).length;
      const poem = block.type === 'stanza';
      return '<p><b>' + (poem ? 'Khổ ' : 'Đoạn ') + prior + '</b> · ' + escape(poem ? block.lines.join(' / ') : block.text) + '</p>';
    }).join('');
    const notes = q.distractors ? Object.entries(q.distractors).sort(([a],[b]) => Number(b === choice) - Number(a === choice))
      .map(([k, reason]) => '<li><b>' + k + (k === choice ? ' · Bạn chọn' : '') + '</b> — ' + escape(reason) + '</li>').join('') : '';
    return '<details class="guide-answer"><summary>Xem lời giải và cách loại trừ</summary>' +
      '<p><b>Đáp án ' + q.answer + '</b> · ' + escape(q.explanation) + '</p>' +
      (lines ? '<details class="evidence"><summary>Đọc lại căn cứ trong bài</summary>' + lines + '</details>' : '') +
      (notes ? '<ul>' + notes + '</ul>' : '<p>' + escape(q.distractorNote) + '</p>') + '</details>';
  }
  function open(t, psId, focusId) {
    test = t; section = psId; records = read();
    if (!records[test.id]) records[test.id] = {};
    list = psId === 'spt' ? sptQuestions(test) : test.questions.filter(q => q.passageId === psId);
    index = Math.max(0, list.findIndex(q => focusId ? q.id === focusId : !picks()[q.id]));
    window.HSCA_APP.switchView('tutor');
    draw();
  }
  function draw(keepPosition) {
    const q = list[index], ps = test.passages.find(p => p.id === q.passageId), choice = picks()[q.id];
    const done = list.filter(item => picks()[item.id]).length;
    const total = list.filter(item => picks()[item.id] === item.answer).length;
    const isSpt = section === 'spt';
    const label = isSpt ? 'SPT 2025 · Mã 123' : test.code + ' · ' + category(ps);
    const number = n => isSpt ? n+1 : list[n].id;
    const cur = root.querySelector('.guide-passage');
    const top = keepPosition && cur ? cur.scrollTop : 0;
    const btn = (key, title, cls, extra='') => '<button type="button" class="' + cls + '" data-guide="' + key + '" ' + extra + '>' + title + '</button>';
    const button = 'btn btn-outline btn-sm';
    const full = done === list.length;
    const target = index + 1 < list.length ? index + 1 : list.findIndex(x => !picks()[x.id]);
    const intro = isSpt ? '<p class="bank-help">Bản luyện theo 10 câu gốc. Kết quả dùng chung với câu 1–5 và 8–12 trong phần luyện riêng Đề 02. Hình được dựng lại.</p>' : '';
    root.innerHTML = '<div class="tutor-bar">' + btn('back','‹ Kho đề',button) + '<h1>' + label + '</h1>' +
      '<span role="status">Đã làm ' + done + '/' + list.length + ' · Đúng ' + total +
      (isSpt && full ? ' · ' + (total * 0.3).toFixed(1).replace('.',',') + '/3 điểm' : '') + '</span></div>' + intro +
      '<div class="guide-grid"><article class="guide-passage"><h2>' + escape(ps.title || category(ps)) + '</h2>' +
      '<div class="passage-body">' + window.HSCA_APP.passageHtml(ps, []) + '</div><p class="module-source-line">' + escape(ps.source) +
      '</p><div class="bank-links">' + links(ps.references || []) + '</div></article>' +
      '<div class="guide-panel"><div class="guide-nav" aria-label="Câu hỏi">' +
      list.map((item, i) => btn(i, number(i), 'guide-number', 'aria-label="Câu ' + number(i) +
        (picks()[item.id] ? (picks()[item.id] === item.answer ? ', đúng' : ', sai') : '') + '" aria-pressed="' + (i === index) +
        '" data-state="' + (!picks()[item.id] ? 'empty' : picks()[item.id] === item.answer ? 'good' : 'bad') + '"')).join('') +
      '</div><div class="guide-focus" tabindex="-1"><b class="guide-name">Câu ' + number(index) + (q.skill ? ' · ' + escape(q.skill) : '') +
      '</b><h2>' + escape(q.prompt) + '</h2>' + (q.quote ? '<blockquote>' + escape(q.quote.join('\n')) + '</blockquote>' : '') +
      '<details class="guide-hint"><summary>Gợi ý cách tìm</summary><p>' + hint(ps, q) + '</p></details>' +
      '<div class="guide-options">' + Object.entries(q.options).map(([k,text]) =>
        btn(k, '<b>' + k + '</b><span>' + escape(text) + '</span>', 'guide-option' +
          (k === choice ? (choice === q.answer ? ' good' : ' bad') : ''), choice ? 'disabled' : '')).join('') + '</div>' +
      (choice ? '<p role="status" class="guide-feedback ' + (choice === q.answer ? 'good">Đúng' : 'bad">Chưa đúng') +
        ' · Bạn chọn ' + choice + '</p>' + explanation(q, ps, choice) +
        (window.HSCA_GEMINI ? window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(q,ps,choice)) : '') : '') + '</div>' +
      '<div class="guide-controls">' + btn('module','Ôn ' + category(ps),button) +
      (target >= 0 ? btn(target, index === list.length-1 ? 'Câu còn trống' : 'Câu tiếp →','btn btn-sm btn-primary') : btn('back','Về kho đề','btn btn-sm btn-primary')) +
      '</div>' + (full ? '<div class="guide-end">Đã hoàn thành · Đúng ' + total + '/' + list.length +
        '. ' + (total < done ? btn('wrong','Xem câu sai','btn btn-ghost btn-sm') : '') + btn('reset','Luyện lại','btn btn-outline btn-sm') + '</div>' : '') + '</div></div>';
    const left = root.querySelector('.guide-passage');
    if (left) left.scrollTop = top;
  }
  root.addEventListener('click', e => {
    const zoom = e.target.closest('[data-action="open-lightbox"]');
    if (zoom) { window.HSCA_APP.openLightbox(zoom.dataset.src, zoom.dataset.alt, zoom.dataset.caption); return; }
    const el = e.target.closest('button[data-guide]');
    if (!el) return;
    const value = el.getAttribute('data-guide'), q = list[index];
    if (value === 'back') {
      window.HSCA_APP.refreshHome(); window.HSCA_APP.switchView('home');
      document.getElementById('test-list-heading')?.scrollIntoView({ block:'start' });
      return;
    }
    if (value === 'module') {
      const group = category(test.passages.find(p => p.id === q.passageId));
      window.HSCA_STUDY.openModule(modules[categories.indexOf(group)]?.id || 'cd8-tac-gia-de','theory');
      return;
    }
    if (/^[ABCD]$/.test(value)) {
      if (picks()[q.id]) return;
      picks()[q.id] = value;
      save();
      // Sync only this question. An unvisited question is not a wrong answer.
      window.HSCA_ANALYTICS.syncExamAttempt({ ...test, questions:[q] }, { answers:{ [q.id]:value }, guided:true });
      draw(true);
      const summary = root.querySelector('.guide-answer summary');
      summary?.focus({ preventScroll:true });
      summary?.scrollIntoView({ block:'nearest' });
      return;
    }
    if (value === 'reset') {
      list.forEach(item => delete picks()[item.id]); save(); index = 0;
    } else if (value === 'wrong') {
      const wrong = list.findIndex((item,i) => i > index && picks()[item.id] !== item.answer);
      index = wrong < 0 ? list.findIndex(item => picks()[item.id] !== item.answer) : wrong;
    } else index = Number(value);
    const same = q.passageId === list[index].passageId;
    draw(same);
    if (same) {
      root.querySelector('.guide-focus')?.focus({ preventScroll:true });
      root.querySelector('.guide-panel')?.scrollIntoView({block:'nearest'});
    } else window.scrollTo({top:0});
  });
  window.HSCA_TUTOR = { open, category, links, escape, progress, explanation, miniLesson, validate, read, sptQuestions };
})();
