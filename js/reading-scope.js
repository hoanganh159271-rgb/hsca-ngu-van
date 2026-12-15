(function () {
  'use strict';
  const { areas, forms, genres, sets, passages, questions } = window.HSCA_SCOPE_DATA;
  const { escape: esc } = window.HSCA_TUTOR;
  const modules = window.HSCA_READING_MODULES;
  const root = document.getElementById('reading-logic-root');
  const KEY = 'hsca_scope_v1';
  const letters = ['A','B','C','D'];
  const keys = ['p','n','i','t','k','d','v','g'];
  const areaKeys = Object.keys(areas);
  const byId = id => questions.find(q => String(q.id) === String(id));
  const group = q => Math.floor((q.id - 1) / 8);
  const practiceUrl = q => '#luyen-pham-vi-' + q.id;
  const formUrl = code => '#pham-vi-doc-' + code;
  const isObject = x => x && typeof x === 'object' && !Array.isArray(x);
  const fold = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
  let data = { pending:{}, done:{} }, saveFailed = false, q = null, step = 0, show = false;
  let filters = { genre:'', area:'', term:'', type:'' };
  function validate(value) {
    return isObject(value) && ['pending','done'].every(k => isObject(value[k]) &&
      Object.entries(value[k]).every(([id, v]) => {
        if (!byId(id) || !isObject(v) || !areaKeys.includes(v.area)) return false;
        if (v.proof !== null && ![0,1,2].includes(v.proof)) return false;
        if (typeof v.note !== 'string' || v.note.length > 240) return false;
        if (!v.pick) return k === 'pending' && v.pick === '' && v.first === '';
        return v.proof !== null && letters.includes(v.first) && letters.includes(v.pick);
      }));
  }
  function read() {
    if (saveFailed) return data;
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
      return validate(saved) ? saved : { pending:{}, done:{} };
    } catch (_) { return data; }
  }
  function save() {
    try { localStorage.setItem(KEY,JSON.stringify(data)); saveFailed = false; }
    catch (_) { saveFailed = true; }
    const alert = root.querySelector('[data-sc-warning]');
    if (alert) alert.hidden = !saveFailed;
  }
  const result = (item, answer) => [
    item.area === answer.area, item.proof === answer.proof, item.pick === answer.answer
  ];
  const complete = item => data.done[item.id] && result(data.done[item.id],item).every(Boolean);
  const pending = item => !!data.pending[item.id];
  const missed = item => data.done[item.id] && !complete(item);
  const nextTask = list => list.find(pending) || list.find(item => !data.done[item.id]) || list.find(missed) || list[0];
  const quote = group => group.map(part => '“' + esc(part) + '”').join(' · ');
  function addScores(addPick) {
    const saved = read();
    for (const item of questions) {
      const v = saved.done[item.id];
      if (v) addPick(modules[forms[item.type].module].genreKey,item,v.pick);
    }
  }
  function log(item, pick) {
    const mod = modules[forms[item.type].module], ps = passages[item.passageId];
    const question = {
      ...item, explanation: item.route + ' ' + item.explanation,
      distractorNote: Object.entries(item.distractors).map(([k,v]) => k + '. ' + v).join(' ')
    };
    window.HSCA_ANALYTICS.syncPracticeResults({
      id:mod.id, genreKey:mod.genreKey, practiceLogId:'scope', code:'Phạm vi đọc · ' + ps.title,
      practice:{questions:[question],passages:[ps]}
    },{[item.id]:pick});
  }

  function entry(index) {
    const target = Number.isInteger(index) ? formUrl(keys[index]) : '#pham-vi-doc';
    const label = Number.isInteger(index) ? 'Tra dạng ' + genres[index].toLowerCase() : 'Bảng tra 44 dạng';
    const subset = Number.isInteger(index) ? questions.filter(x => forms[x.type].module === index) : questions;
    const start = practiceUrl(subset[0]);
    return `<div class="sc-entry"><a href="${target}"><span class="sc-emblem" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h15M4 10h7M4 15h5M4 20h7"/><circle cx="16" cy="14" r="4"/><path d="m19 17 3 3"/></svg>
      </span><span><strong>Đọc đến đâu là đủ?</strong><small>${esc(label)} · Chọn phạm vi và tìm căn cứ</small></span></a>
      <a href="${start}" class="sc-start">Luyện ${subset.length} câu →</a></div>`;
  }
  function formHint(n) {
    const f = forms['p'+n];
    return `<a class="sc-form-link" href="${formUrl(f.code)}">${areas[f.area][0]} · Xem cách đọc →</a>`;
  }
  function header(where) {
    const main = where === 'guide';
    const target = practiceUrl(where === 'drill' ? q : nextTask(questions));
    return `<div class="sc-top"><div>
      <span class="bank-tag">ĐỌC HIỂU &nbsp; / &nbsp; SUY LUẬN TỪ VĂN BẢN</span>
      <h1 tabindex="-1">${main ? 'Đọc đến đâu là đủ?' : where === 'drill' ? 'Luyện chọn căn cứ' : 'Bạn vướng ở bước nào?'}</h1>
      </div><nav class="sc-tabs" aria-label="Học và luyện phạm vi đọc">
      ${[['guide','#pham-vi-doc','Tra 44 dạng'],['drill',target,'Luyện 56 câu'],['stats','#loi-pham-vi','Tiến độ']].map(([id,url,label]) =>
        `<a href="${url}" ${where === id ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav></div>
      <p data-sc-warning role="alert" ${saveFailed ? '' : 'hidden'}>Trình duyệt không lưu được tiến độ. Hãy giữ trang này mở.</p>`;
  }

  // Cùng một ngữ liệu, ba lệnh hỏi. Phần màu vàng thay đổi theo yêu cầu.
  const example = [
    ['Nét chung','“Trăng non múi bưởi” gợi hình dáng nào?', 'L',
      'Vật được tả là trăng. Múi bưởi cho ta đường cong của phần trăng sáng. Có thể nhìn thấy nét chung ấy dù chưa đọc câu sau.',
      'Múi bưởi có thể chua hoặc ngọt. Để chuyển sang vị giác, hãy tìm dấu hiệu như “nếm”, “tan trên đầu lưỡi”.'],
    ['Cảm nhận','Hình ảnh ấy góp phần tạo cảm giác gì cho cảnh chiều?', 'K',
      'Múi bưởi tự nó chưa nói lên sự êm ả. Nét trăng mảnh, nắng còn trải và dáng con nghé đợi bên cầu cùng làm nên ấn tượng dịu, tĩnh.',
      'Ở câu 18, “êm ả” tả cảnh chiều. Đáp án D giải thích được cả dáng trăng lẫn cảnh xung quanh. Để chọn A, ta còn cần dấu hiệu nối “múi bưởi” với vị ngọt của ngày mùa.'],
    ['Chủ đề','Đoạn trích thể hiện tình cảm gì với sông quê?', 'W',
      'Nét trăng chỉ là một chi tiết. Cần nối bước chân dùng dằng với “quê mình”, tiếng “ôi” và việc sông bồi đắp mùa màng.',
      'Khổ cuối cho thấy cảnh thanh bình. Cả đoạn còn có niềm yêu mến và tự hào về sức sống của quê hương.']
  ];
  const badge = k => `<span class="sc-badge sc-area-${k}">${areas[k][0]}</span>`;
  function demo(n) {
    const [,prompt,area,why,limit] = example[n];
    const lines = passages.tho.paragraphs[5].split('\n');
    const excerpt = n === 2 ?
      'dùng dằng hoa quan họ<br>…<br><mark>đất quê mình thịnh vượng</mark><br>…<br><mark>ôi con sông màu biếc</mark><br>dâng cho mùa sắp gặt<br>…<br>cả chiều thu sang sông.' :
      lines.map((line,i) => i === 1 || n === 1 ? '<mark>' + esc(line) + '</mark>' : esc(line)).join('<br>');
    return `<div class="sc-example-text"><small>Hữu Thỉnh · Chiều sông Thương</small><blockquote>${excerpt}</blockquote>
       <a href="#chua-de-18">Đối chiếu câu 18 →</a></div>
       <div class="sc-example-body"><div class="sc-line">${badge(area)}<a href="#luyen-pham-vi-${n+1}">Thử câu này →</a></div>
       <h3>${prompt}</h3><p>${why}</p><p class="sc-note">${limit}</p></div>`;
  }
  function guideRows() {
    const tokens = fold(filters.term).split(/\s+/);
    const visible = Object.values(forms).filter(f =>
      (!filters.type || filters.type === f.code) && (!filters.genre || f.module === Number(filters.genre)) &&
      (!filters.area || f.area === filters.area) && tokens.every(s => fold([f.name,f.cue,f.read,f.trap,genres[f.module],areas[f.area][0]].join(' ')).includes(s)));
    const label = `<div class="sc-line sc-count"><span role="status">${visible.length} / 44 dạng</span><button type="button" data-sc="clear" class="btn btn-ghost btn-sm">Xem tất cả</button></div>`;
    if (!visible.length) return label + '<p class="sc-blank">Thử một từ ngắn hơn như “hình ảnh”, “tác dụng” hoặc bỏ bớt bộ lọc.</p>';
    return label + `<div class="sc-table-wrap"><table class="sc-table"><thead><tr><th>Dạng và cách hỏi</th><th>Phạm vi thường cần</th><th>Đọc thế nào? Cẩn thận ở đâu?</th><th>Thực hành</th></tr></thead><tbody>` +
      visible.map(f => {
        const tasks = questions.filter(item => item.type === f.code);
        const label = genres[f.module] + ' · ' + Number(f.code.slice(1));
        return `<tr><th scope="row"><small>${label}</small>${esc(f.name)}<span>${esc(f.cue)}</span></th>
        <td>${badge(f.area)}</td><td>${esc(f.read)}<p><b>Dễ nhầm</b> · ${esc(f.trap)}</p></td>
        <td><div class="sc-examples">${tasks.map(item => `<a href="${practiceUrl(item)}">Câu ${item.id} ↗</a>`).join('')}</div></td></tr>`;
      }).join('') + '</tbody></table></div>';
  }
  function guide(code) {
    const specific = forms[code];
    filters = { type:specific?.code || '', term:'', area:'', genre:code ? String(keys.indexOf(code[0])) : '' };
    const options = (list, v) => list.map(([key,title]) => `<option value="${key}" ${String(key) === v ? 'selected' : ''}>${title}</option>`).join('');
    root.innerHTML = header('guide') +
      `<p class="sc-lead">Khoanh yêu cầu và phần đề giới hạn. Bắt đầu từ chi tiết được hỏi, đọc rộng thêm khi còn thiếu căn cứ.</p>
      <details class="sc-demo" ${code ? '' : 'open'}><summary>Một hình ảnh, ba cách hỏi <span>“Trăng non múi bưởi”</span></summary>
      <div class="sc-lenses" role="group" aria-label="Đổi yêu cầu của đề">${example.map(([name],i) =>
        `<button data-sc="lens" data-i="${i}" type="button" aria-pressed="${i===1}">${i+1}. ${name}</button>`).join('')}</div>
      <div class="sc-example" aria-live="polite">${demo(1)}</div></details>
      <section class="sc-index" aria-label="Bảng tra phạm vi"><div class="sc-line"><h2>Tra phạm vi theo dạng câu</h2>
      <a class="btn btn-primary btn-sm" href="${practiceUrl(nextTask(questions))}">${Object.keys(data.done).length ? 'Tiếp tục luyện' : 'Bắt đầu luyện'} →</a></div>
      <p>Đây là gợi ý chọn căn cứ, không phải quy định chấm thi. Ưu tiên lời đề. “Toàn ngữ liệu” chỉ phần đề cho, kể cả khi tác phẩm đã được trích lược.</p>
      <details class="logic-method sc-guide"><summary>Phân biệt bốn phạm vi và biết khi nào nên dừng</summary>
      <ol>${areaKeys.map(k => `<li>${badge(k)} ${areas[k][1]}</li>`).join('')}</ol>
      <p>Ví dụ, đề trích một dòng để hỏi tác dụng. Dòng đó là đối tượng cần giải thích. Các câu kề bên giúp kiểm tra lời giải thích. Chỉ mở ra cả bài nếu câu hỏi đòi bao quát hoặc có chi tiết ở xa khiến bạn phải hiểu lại.</p>
      <p><b>Trước khi đổi</b> · Thử nói “Mình bỏ phương án cũ vì chữ … mâu thuẫn với …” hoặc “Mình chọn phương án mới vì nó giải thích thêm được …”. Nếu chưa điền được, hãy so lại từng vế với ngữ liệu.</p></details>
      <div class="sc-filters"><input type="search" data-sc-filter="term" aria-label="Tìm dạng câu hỏi" placeholder="Tìm “hình ảnh”, “luận đề”, “chủ thể”…">
      <select data-sc-filter="genre" aria-label="Chọn chuyên đề"><option value="">Mọi chuyên đề</option>${options(Object.entries(genres),filters.genre)}</select>
      <select data-sc-filter="area" aria-label="Lọc phạm vi"><option value="">Mọi phạm vi</option>${options(areaKeys.map(k=>[k,areas[k][0]]),'')}</select></div>
      <div data-sc-rows>${guideRows()}</div></section>`;
  }
  function filter(target) {
    filters.type = '';
    filters[target.dataset.scFilter] = target.value;
    root.querySelector('[data-sc-rows]').innerHTML = guideRows();
  }

  const stages = ['Phạm vi','Căn cứ','Đáp án'];
  const taskSet = n => questions.filter(item => group(item) === n);
  function pager() {
    const n = group(q);
    const state = item => pending(item) ? 'Đang làm' : complete(item) ? 'Đạt cả ba bước' : missed(item) ? 'Cần xem lại' : 'Chưa làm';
    return `<div class="sc-pager"><select data-sc-set aria-label="Chọn nhóm 8 câu">${sets.map((title,i) =>
      `<option value="${i}" ${i===n ? 'selected' : ''}>${i+1}. ${esc(title)} · ${i*8+1}–${i*8+8}</option>`).join('')}</select>
      <nav class="sc-numbers" aria-label="Câu trong nhóm">${taskSet(n).map(item =>
        `<a href="${practiceUrl(item)}" title="${state(item)}" aria-label="Câu ${item.id} · ${state(item)}" ${item===q ? 'aria-current="page"' : ''}
        class="${pending(item) ? 'draft' : complete(item) ? 'good' : missed(item) ? 'again' : ''}">${item.id}</a>`).join('')}</nav>
      <a href="#loi-pham-vi">Đã chốt ${Object.keys(data.done).length}/${questions.length}</a></div>`;
  }

  function reader(proof) {
    const ps = passages[q.passageId], ranges = ps.paragraphs.map(() => []);
    // Locate excerpts in the source before escaping, including punctuation and newlines.
    for (const phrase of q.quotes[proof] || []) {
      const i = ps.paragraphs.findIndex(p => p.includes(phrase));
      if (i < 0) continue;
      const start = ps.paragraphs[i].indexOf(phrase);
      ranges[i].push([start, start + phrase.length]);
    }
    let marks = 0;
    const paragraphs = ps.paragraphs.map((p,i) => {
      let offset = 0, out = '';
      for (const [start,end] of ranges[i].sort((a,b) => a[0]-b[0])) {
        if (start < offset) continue;
        out += esc(p.slice(offset,start)) + '<mark data-sc-mark>' + esc(p.slice(start,end)) + '</mark>';
        offset = end;
        marks++;
      }
      const fig = ps.figure;
      const image = fig && p === fig.alt ? `<figure><img src="${esc(fig.src)}" alt="${esc(fig.alt)}"><figcaption>${esc(fig.caption)}</figcaption></figure>` : '';
      return image + `<p><span>${i+1}</span>${out}${esc(p.slice(offset))}</p>`;
    }).join('');
    return `<aside class="logic-reader sc-reader" aria-label="Ngữ liệu">
      <header><div><h2>${esc(ps.title)}</h2><small>${esc(ps.credit)}</small></div>
      ${marks ? `<button type="button" class="btn btn-outline btn-sm" data-sc="locate" data-i="0">${show ? 'Căn cứ gợi ý' : 'Bạn đánh dấu'} · 1/${marks} ↓</button>` : ''}</header>
      <div class="logic-text" tabindex="0" aria-label="Đọc ngữ liệu">${paragraphs}</div></aside>`;
  }
  function locate(index, bringIntoView) {
    const marks = root.querySelectorAll('[data-sc-mark]');
    if (!marks.length) return;
    const i = index % marks.length, text = root.querySelector('.logic-text');
    marks.forEach((el,n) => el.classList.toggle('at-mark', n === i));
    text.scrollTop += marks[i].getBoundingClientRect().top - text.getBoundingClientRect().top - 38;
    const button = root.querySelector('[data-sc="locate"]');
    button.dataset.i = i;
    button.textContent = (show ? 'Căn cứ gợi ý' : 'Bạn đánh dấu') + ' · ' + (i+1) + '/' + marks.length + ' ↓';
    if (bringIntoView) root.querySelector('.sc-reader').scrollIntoView({block:'nearest'});
  }
  const button = (action,label,style='outline',extra='') =>
    `<button class="btn btn-${style} btn-sm" type="button" data-sc="${action}" ${extra}>${label}</button>`;
  const choice = (action,i,label,body,selected) =>
    `<button type="button" class="sc-choice" data-sc="${action}" data-i="${i}" aria-pressed="${!!selected}"><b>${label}</b><span>${body}</span></button>`;
  const steps = v => `<div class="sc-steps" role="group" aria-label="Các bước làm bài">${stages.map((name,i) =>
    `<button type="button" data-sc="step" data-i="${i}" ${i===step ? 'aria-current="step"' : ''}
      ${(i===1 && !v?.area || i===2 && v?.proof == null) ? 'disabled' : ''}>${i+1}. ${name}</button>`).join('')}</div>`;

  function work(v) {
    const titles = ['Đọc đến đâu là đủ để trả lời câu hỏi này?', 'Nhóm chữ nào làm căn cứ vững nhất?', 'Phương án nào được những chữ đó ủng hộ?'];
    let items, after = '';
    if (step === 0) {
      items = areaKeys.map((k,i) => choice('area',k,i+1,`<strong>${areas[k][0]}</strong><small>${areas[k][1]}</small>`,v?.area === k));
      after = '<p class="sc-muted">Chọn phạm vi chính. Bạn vẫn có thể đọc rộng hơn để kiểm tra. Nếu đề yêu cầu so sánh hai phần, hãy chọn đối chiếu.</p>';
    } else if (step === 1) {
      items = q.quotes.map((set,i) => choice('proof',i,i+1,quote(set),v.proof === i));
      after = `<p class="sc-muted">Bạn chọn đọc <b>${areas[v.area][0].toLowerCase()}</b>. Hãy kiểm tra xem nhóm chữ có trả lời đúng điều đề hỏi hay chỉ cùng nhắc đến một sự vật.</p>`;
    } else {
      items = letters.map(k => choice('pick',k,k,esc(q.options[k]),v.pick === k));
      after = `<div class="sc-picked"><div class="sc-line"><b>Căn cứ bạn chọn</b>${button('locate','Xem trong bài','ghost')}</div>
        ${quote(q.quotes[v.proof])}</div>
        ${v.pick ? `<label class="sc-reason" for="sc-note">${v.first !== v.pick ?
          'Bạn đổi từ ' + v.first + ' sang ' + v.pick + '. Chữ nào khiến phương án đầu yếu đi?' :
          'Nếu định đổi, bạn vừa tìm thấy bằng chứng nào mới?'}</label>
        <textarea id="sc-note" rows="2" maxlength="240" placeholder="Ghi nhanh lí do nếu muốn…">${esc(v.note)}</textarea>` : ''}
        <div class="sc-line sc-submit">${button('back','← Xem lại căn cứ','ghost')}
        ${button('submit',v.pick ? 'Chốt ' + v.pick + ' và kiểm tra' : 'Chốt đáp án','primary',v.pick ? '' : 'disabled')}</div>`;
    }
    return steps(v) + `<h3 tabindex="-1" class="sc-prompt">${titles[step]}</h3><div class="sc-options">${items.join('')}</div>${after}`;
  }
  function solution(v) {
    const otherNotes = q.quotes.map((g,i) => i === q.proof || i === v.proof ? '' :
      `<p><strong>${quote(g)}</strong>${esc(q.proofNotes[i])}</p>`).join('');
    return `<section class="sc-solution" id="sc-solution">
      <div class="sc-line">${badge(q.area)}<a href="${formUrl(q.type)}">${esc(forms[q.type].name)} ↗</a></div>
      <p>${esc(q.route)}</p>
      ${v.area !== q.area ? `<p class="sc-muted">Bạn chọn “${areas[v.area][0]}”. Cách gợi ý ở đây ưu tiên phạm vi đủ để kiểm chứng điều đề hỏi.</p>` : ''}
      ${v.proof !== q.proof ? `<p class="sc-note"><b>Bạn đã dùng</b> · ${quote(q.quotes[v.proof])}<br>${esc(q.proofNotes[v.proof])}</p>` : ''}
      <div class="sc-picked"><div class="sc-line"><b>Căn cứ gợi ý</b>${button('locate','Xem trong bài','ghost')}</div>${quote(q.quotes[q.proof])}</div>
      <details class="logic-more"><summary>Vì sao căn cứ khác yếu hơn?</summary>${otherNotes}</details>
      <section class="logic-option logic-key"><div><b>${q.answer}</b><strong>${esc(q.options[q.answer])}</strong></div><p>${esc(q.explanation)}</p></section>
      ${letters.filter(k=>k!==q.answer).sort((a,b)=>Number(b===v.pick)-Number(a===v.pick)).map(k =>
        `<div class="sc-alt ${k===v.pick ? 'sc-your' : ''}"><strong>${k}. ${esc(q.options[k])}</strong>
        ${k===v.pick ? '<small> · Bạn đã chốt</small>' : k===v.first ? '<small> · Bạn chọn lúc đầu</small>' : ''}<p>${esc(q.distractors[k])}</p></div>`).join('')}
      ${q.id === 34 ? '<p class="sc-note">Thử tìm câu nêu ý chung lần đầu ở văn bản về thần tượng. <a href="#chua-de-12">So với câu 12 của đề →</a></p>' : ''}
      ${v.note.trim() ? `<p class="sc-note"><b>Lí do bạn ghi</b> · ${esc(v.note)}</p>` : ''}
      ${v.first !== v.pick ? `<p class="sc-muted">Ban đầu ${v.first} → Chốt ${v.pick} · ${v.first === q.answer ? 'Đúng → Sai' : v.pick === q.answer ? 'Sai → Đúng' : 'Sai → Sai'}</p>` : ''}
      </section>`;
  }
  function feedback(v) {
    const scores = result(v,q);
    const status = scores.map((ok,i) => {
      const label = i===0 ? ok ? 'Khớp gợi ý' : 'Khác gợi ý' : ok ? 'Đúng' : 'Chưa đúng';
      return `<span class="${ok ? 'good' : 'again'}">${stages[i]}<b>${label}</b></span>`;
    }).join('');
    const next = byId(q.id + 1);
    return `<div tabindex="-1" role="status" class="sc-status">${status}</div>
      <div class="sc-line">${button('reveal',show ? 'Ẩn lời giải' : 'Xem lời giải và căn cứ','outline','aria-expanded="'+show+'"') }
        ${button('retry','Làm lại','ghost')}</div>
      ${window.HSCA_GEMINI?window.HSCA_GEMINI.one(window.HSCA_GEMINI.mc(q,passages[q.passageId],v.pick,{
        first:v.first,reason:v.note,scope:'Đã chọn '+areas[v.area][0]+' · '+q.quotes[v.proof].join(' / ')+
        '. Gợi ý của bài luyện '+areas[q.area][0]+' · '+q.quotes[q.proof].join(' / ')+'. '+q.route
      })):''}
      ${show ? solution(v) : ''}
      <div class="sc-line sc-submit">${next ? '<a href="#loi-pham-vi">Xem tiến độ</a>' : '<a href="#pham-vi-doc">Về bảng tra</a>'}
      ${next ? `<a class="btn btn-primary btn-sm" href="${practiceUrl(next)}">${group(q)===group(next) ? 'Câu ' + next.id : 'Nhóm tiếp theo'} →</a>` :
        `<a class="btn btn-primary btn-sm" href="#loi-pham-vi">Tổng kết →</a>`}</div>`;
  }


  function drill(focus, point=false) {
    const v = step === 3 ? data.done[q.id] : data.pending[q.id];
    const old = root.querySelector('.logic-text')?.scrollTop || 0;
    const proof = show ? q.proof : step >= 2 ? v.proof : null;
    root.innerHTML = header('drill') + pager() +
      `<div class="logic-layout sc-drill">${reader(proof)}
        <article class="logic-card"><span class="bank-tag">Câu ${q.id} · ${genres[forms[q.type].module]}</span>
        <h2>${esc(q.prompt)}</h2>
        ${step === 3 ? feedback(v) : work(v)}
        </article></div>
        <p class="sc-muted sc-footer">Câu hỏi do trang biên soạn. Phạm vi là gợi ý luyện đọc. Chỉ đáp án đã chốt được tính vào Bản đồ năng lực.</p>`;
    if (focus) {
      const text = root.querySelector('.logic-text');
      if (text) text.scrollTop = old;
      const el = root.querySelector(focus);
      el?.focus({preventScroll:true});
      if (el?.getBoundingClientRect && (el.getBoundingClientRect().top < 92 || el.getBoundingClientRect().bottom > window.innerHeight)) el.scrollIntoView({block:'center'});
    }
    if (point) locate(0,false);
  }

  function progress() {
    const done = questions.filter(item => data.done[item.id]), review = done.filter(missed);
    const first = {}, final = {}, totals = [0,0,0];
    for (const item of done) {
      const v = data.done[item.id];
      first[item.id] = v.first;
      final[item.id] = v.pick;
      result(v,item).forEach((ok,i) => { if (ok) totals[i]++; });
    }
    const n = done.length;
    const scores = ['Phạm vi khớp gợi ý','Chọn đúng căn cứ','Chốt đúng đáp án'].map((name,i) =>
      `<div>${name}<strong>${totals[i]} / ${n}</strong><progress max="${n||1}" value="${totals[i]}"></progress></div>`).join('');
    const rows = review.map(item => {
      const v = data.done[item.id], r = result(v,item);
      const gaps = stages.filter((_,i) => !r[i]);
      return `<li><a href="${practiceUrl(item)}"><span><b>Câu ${item.id} · ${esc(passages[item.passageId].title)}</b>
        <small>${esc(item.prompt)}</small></span><span>${gaps.join(' · ')} ↗</span></a></li>`;
    }).join('');
    const weak = done.filter(item => {
      const [,valid,right] = result(data.done[item.id],item);
      return right && !valid;
    });
    root.innerHTML = header('stats') +
      `<div class="sc-line sc-count"><span>${n} / 56 câu đã chốt · ${n-review.length} câu đạt cả ba bước</span>
      <a class="btn btn-primary btn-sm" href="${practiceUrl(nextTask(questions))}">${n ? 'Tiếp tục luyện' : 'Bắt đầu luyện'} →</a></div>
      <div class="sc-metrics">${scores}</div>
      <p class="sc-muted">Mỗi câu tính theo lần chốt gần nhất. Phạm vi khác gợi ý là điểm cần đối chiếu, không trừ điểm đáp án.</p>
      ${weak.length ? `<p class="sc-note">Bạn đã chốt đúng nhưng chọn căn cứ yếu hơn ở ${weak.length} câu. <a href="${practiceUrl(weak[0])}">Xem câu ${weak[0].id} →</a></p>` : ''}
      ${window.HSCA_LOGIC.changeSummary(done,first,final)}
      <section class="sc-index"><h2>Những câu cần xem lại</h2>
      ${rows ? `<p>Mở câu để xem bước cần kiểm tra và bấm “Làm lại”.</p><ul class="sc-revisit">${rows}</ul>` :
        `<p>${n ? 'Bạn đã đạt cả ba bước ở những câu đã chốt.' : 'Khi bạn chốt câu đầu tiên, trang sẽ kiểm tra riêng phạm vi, căn cứ và đáp án.'}</p>`}
      </section>`;
  }

  function route(hash) {
    if (hash === '#loi-pham-vi') return {page:'stats'};
    if (hash === '#pham-vi-doc') return {page:'guide',code:''};
    const guideMatch = /^#pham-vi-doc-([pnitkdvg]\d*)$/.exec(hash);
    if (guideMatch && (forms[guideMatch[1]] || keys.includes(guideMatch[1]))) return {page:'guide',code:guideMatch[1]};
    const drillMatch = /^#luyen-pham-vi-(\d+)$/.exec(hash);
    if (drillMatch && byId(drillMatch[1])) return {page:'drill',item:byId(drillMatch[1])};
    return null;
  }
  function openLink(hash=window.location?.hash) {
    const link = route(hash);
    if (!link) { q = null; return false; }
    data = read();
    q = link.item || null;
    show = false;
    window.HSCA_APP.switchView('logic');
    if (link.page === 'guide') guide(link.code);
    else if (link.page === 'stats') progress();
    else {
      const draft = data.pending[q.id];
      step = draft ? draft.proof === null ? 1 : 2 : data.done[q.id] ? 3 : 0;
      drill(null,step >= 2);
    }
    root.querySelector('.sc-top h1')?.focus({preventScroll:true});
    return true;
  }
  root.addEventListener('input', ({target}) => {
    if (target.dataset?.scFilter === 'term') filter(target);
    if (target.id === 'sc-note' && q && step === 2 && pending(q)) {
      data.pending[q.id].note = target.value.slice(0,240);
      save();
    }
  });
  root.addEventListener('change', ({target}) => {
    if (['genre','area'].includes(target.dataset?.scFilter)) filter(target);
    if (target.dataset?.scSet != null) {
      const list = taskSet(Number(target.value));
      if (list.length) window.location.hash = practiceUrl(nextTask(list));
    }
  });
  root.addEventListener('click', event => {
    const button = event.target.closest('button[data-sc]');
    if (!button) return;
    const {sc,i} = button.dataset;
    const index = Number(i);
    if (sc === 'clear') {
      filters = {genre:'',area:'',term:'',type:''};
      root.querySelectorAll('[data-sc-filter]').forEach(el => { el.value = ''; });
      root.querySelector('[data-sc-rows]').innerHTML = guideRows();
      root.querySelector('[data-sc-filter="term"]')?.focus({preventScroll:true});
      return;
    }
    if (sc === 'lens' && example[index]) {
      root.querySelectorAll('[data-sc="lens"]').forEach(el => el.setAttribute('aria-pressed',String(el===button)));
      root.querySelector('.sc-example').innerHTML = demo(index);
      return;
    }
    if (!q || !sc) return;
    const v = data.pending[q.id];
    if (sc === 'locate') return locate(i == null ? 0 : index+1,true);
    if (step === 3) {
      if (sc === 'reveal') {
        show = !show;
        drill('[data-sc="reveal"]',true);
      } else if (sc === 'retry') {
        show = false;
        step = 0;
        drill('.sc-prompt');
      }
      return;
    }
    if (sc === 'area' && step === 0 && areaKeys.includes(i)) {
      data.pending[q.id] = {first:'',pick:'',note:'',proof:null,...v,area:i};
      step = 1;
    } else if (sc === 'proof' && step === 1 && v && [0,1,2].includes(index)) {
      v.proof = index;
      step = 2;
    } else if (sc === 'pick' && step === 2 && v && letters.includes(i)) {
      if (!v.first) v.first = i;
      v.pick = i;
      save();
      return drill('[data-sc="pick"][data-i="'+i+'"]');
    } else if (sc === 'submit' && step === 2 && v?.pick) {
      data.done[q.id] = v;
      delete data.pending[q.id];
      step = 3;
      save();
      log(q,v.pick);
      return drill('.sc-status');
    } else if (sc === 'back' && step === 2) {
      step = 1;
    } else if (sc === 'step' && (index === 0 || (index===1 && v) || (index===2 && v?.proof != null))) {
      step = index;
    } else return;
    save();
    drill('.sc-prompt', step === 2);
  });
  window.HSCA_SCOPE = {entry,formHint,openLink,isLink:hash=>!!route(hash),addScores,validate};
})();

