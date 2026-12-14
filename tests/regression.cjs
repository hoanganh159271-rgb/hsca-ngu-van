/* No dependencies. Run: node tests/regression.cjs */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
class MemoryStorage {
  constructor(seed = {}) { this.values = new Map(Object.entries(seed)); this.failKey = null; }
  get length() { return this.values.size; }
  key(i) { return [...this.values.keys()][i] ?? null; }
  getItem(k) { return this.values.get(k) ?? null; }
  setItem(k, v) {
    if (k === this.failKey) { this.failKey = null; throw new Error('quota'); }
    this.values.set(k, String(v));
  }
  removeItem(k) { this.values.delete(k); }
}
function environment(seed) {
  const elements = new Map();
  class Element {
    constructor(id = '') { this.id = id; this.attrs = {}; this.listeners = {}; this.style = { setProperty() {} }; this.classList = { add() {}, remove() {}, toggle() {} }; this.hidden = true; this.value = ''; this.innerHTML = ''; this.textContent = ''; }
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
    getAttribute(k) { return this.attrs[k] ?? null; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    removeAttribute(k) { delete this.attrs[k]; }
    querySelectorAll() { return []; }
    querySelector() { return null; }
    contains() { return true; }
    scrollIntoView() {}
    appendChild() {}
    removeChild() {}
    click() {}
    remove() {}
  }
  for (const match of read('index.html').matchAll(/\bid="([^"]+)"/g)) elements.set(match[1], new Element(match[1]));
  const document = {
    getElementById: id => elements.get(id) || null,
    querySelectorAll: () => [], querySelector: () => null,
    createElement: () => new Element(), addEventListener() {},
    documentElement: new Element(), body: new Element()
  };
  const storage = new MemoryStorage(seed), events = new Map(), intervals = new Map();
  let timer = 0;
  const window = { scrollTo() {}, scrollY: 0, innerWidth: 1280, confirm: () => true, alert() {}, addEventListener: (type, fn) => { if (!events.has(type)) events.set(type, []); events.get(type).push(fn); }, dispatchEvent: e => (events.get(e.type) || []).forEach(fn => fn(e)) };
  const ctx = { window, document, localStorage: storage, navigator: {}, console, Blob, URL, Intl, Date, CustomEvent: class { constructor(type, args) { this.type = type; Object.assign(this, args); } }, setTimeout: () => 1, setInterval: fn => { intervals.set(++timer, fn); return timer; }, clearInterval: id => intervals.delete(id) };
  vm.createContext(ctx);
  for (const [, file] of read('index.html').matchAll(/<script src="\.\/([^"?]+)(?:\?[^" ]+)?"><\/script>/g)) vm.runInContext(read(file), ctx, { filename: file });
  function click(rootId, action, attrs = {}) {
    const button = { getAttribute: key => ({ 'data-action': action, ...attrs }[key] ?? null) };
    const target = { closest: selector => selector === 'button[data-action]' ? button : null };
    for (const fn of elements.get(rootId).listeners.click || []) fn({ target });
  }
  return { ...ctx, elements, storage, intervals, click };
}
const env = environment(), w = env.window;
let checks = 0;
function check(name, fn) { fn(); checks++; console.log('✓ ' + name); }
check('All scripts load together and all literal DOM IDs exist', () => {
  const html = read('index.html');
  for (const file of ['js/app.js', 'js/study.js', 'js/analytics.js', 'js/study-plan.js']) {
    for (const m of read(file).matchAll(/\$\('([^']+)'\)/g)) {
      if (['study-search-input', 'study-import-file', 'radar-search-input', 'study-passage-body', 'study-timer-display', 'study-module-grid-wrap', 'radar-trap-grid-wrap', 'essay-total-score', 'plan-save-status', 'plan-sessions', 'outline-cards-wrap', 'sample-cards-wrap', 'error-log-heading', 'baseline-errors-section'].includes(m[1])) continue;
      assert.ok(html.includes('id="' + m[1] + '"'), file + ': missing #' + m[1]);
    }
  }
});
check('Eight 20-question exams, A/B/C/D, ranges, explanations and two essays', () => {
  assert.equal(w.HSCA_TESTS.length, 8);
  assert.equal(new Set(w.HSCA_TESTS.map(test => test.id)).size, 8);
  for (const test of w.HSCA_TESTS) {
    assert.equal(test.totalQuestions, 20); assert.equal(test.questions.length, 20);
    assert.equal(test.defaultMinutes, 30); assert.equal(test.passages.length, 3); assert.equal(test.essays.length, 2);
    assert.equal(new Set(test.questions.map(q => q.id)).size, 20);
    for (let i = 0; i < 20; i++) {
      const q = test.questions[i]; assert.equal(q.id, i + 1);
      assert.equal(Object.keys(q.options).sort().join(''), 'ABCD'); assert.match(q.answer, /^[ABCD]$/);
      const ps = test.passages.find(p => p.id === q.passageId); assert.ok(ps);
      assert.ok(q.id >= ps.questionRange[0] && q.id <= ps.questionRange[1]);
      assert.ok(q.explanation.length > 50 && q.distractorNote.length > 50);
    }
  }
  assert.equal(w.HSCA_TESTS[1].passages.map(p => p.questionRange.join('-')).join(','), '1-7,8-14,15-20');
  for (const q of w.HSCA_TESTS[1].questions) for (const opt of 'ABCD') if (opt !== q.answer) assert.ok(q.distractorNote.includes(opt + ':'));
  assert.match(w.HSCA_TESTS[0].sourceUrl, /^https:\/\/dgnl\.hcmue\.edu\.vn\/.*\.pdf$/);
  const content = p => JSON.stringify(p.blocks.map(x => x.text || x.lines || x.caption || x.type));
  const existing = new Set(w.HSCA_TESTS.slice(0, 3).flatMap(test => test.passages.map(content)));
  for (const test of w.HSCA_TESTS.slice(3)) for (const passage of test.passages) {
    const fingerprint = content(passage);
    assert.ok(!existing.has(fingerprint));
    existing.add(fingerprint);
  }
});
check('Eight modules retain 63 practice questions and exactly 20 poetry forms', () => {
  assert.equal(w.HSCA_READING_MODULES.length, 8);
  assert.equal(w.HSCA_READING_MODULES.reduce((n, m) => n + m.practice.questions.length, 0), 63);
  const forms = w.HSCA_READING_MODULES[0].visualWidget.forms;
  assert.equal(forms.length, 20);
  assert.equal(forms.filter(f => f.level === 'Nhận biết').length, 6);
  assert.equal(forms.filter(f => f.level === 'Thông hiểu').length, 9);
  assert.equal(forms.filter(f => f.level === 'Vận dụng').length, 5);
  assert.equal(forms[1].name, 'Nhân vật trữ tình'); assert.equal(forms[19].name, 'So sánh điểm nhìn');
  for (const mod of w.HSCA_READING_MODULES) {
    assert.ok(mod.traps.length && mod.localLessons.length === 3);
    for (const q of mod.practice.questions) assert.ok(mod.practice.passages.some(p => p.id === q.passageId));
  }
});
check('Exact rubric weights, totals and both writing scenarios', () => {
  assert.equal(w.HSCA_ESSAY_RUBRICS.cau1.items.map(x => x.maxScore).join(','), '.25,.25,1,.25,.25'.replaceAll(',.', ',0.').replace(/^\./, '0.'));
  assert.equal(w.HSCA_ESSAY_RUBRICS.cau2.items.map(x => x.maxScore).join(','), '0.25,0.5,2,0.5,0.25,0.5');
  for (const r of Object.values(w.HSCA_ESSAY_RUBRICS)) assert.equal(r.items.reduce((n, x) => n + x.maxScore, 0), r.totalMax);
  assert.equal(w.HSCA_ESSAY_SCENARIOS.scenarioB.slots.c2.outlines.length, 2);
  assert.ok(w.HSCA_ESSAY_SCENARIOS.scenarioB.slots.c2.prompts.some(p => p.id === 'local-compare-600'));
});
check('All 32 original sessions, dates, times, codes and destination modules', () => {
  const plan = w.HSCA_STUDY_PLAN;
  assert.equal(plan.length, 32);
  const dates = '2026-12-04,2026-12-08,2026-12-10,2026-12-13,2026-12-15,2026-12-17,2026-12-20,2026-12-22,2026-12-24,2026-12-27,2026-12-29,2026-12-31,2027-01-03,2027-01-05,2027-01-07,2027-01-10,2027-01-12,2027-01-14,2027-01-17,2027-01-19,2027-01-21,2027-01-24,2027-01-26,2027-01-28,2027-01-31,2027-02-02,2027-02-04,2027-02-07,2027-02-09,2027-02-11,2027-02-18,2027-02-21'.split(',');
  plan.forEach((s, i) => {
    assert.equal(s.id, 'B' + String(i).padStart(2, '0')); assert.equal(s.date, dates[i]);
    assert.equal(s.time, i === 0 ? '19:30 - 20:30' : (i <= 27 && i % 3 === 0) || i === 31 ? '09:00 - 11:00' : '19:30 - 21:00');
    assert.equal(s.completed, false); assert.equal(s.note, '');
    if (s.actionTab === 'modules') assert.ok(w.HSCA_READING_MODULES[s.actionModuleId - 1]);
  });
});
check('Local scripts, stylesheets, fonts and images resolve beneath a Pages subpath', () => {
  const html = read('index.html');
  for (const m of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)) {
    if (!m[1]) continue;
    assert.ok(m[1].startsWith('./'), m[1]);
    assert.ok(fs.existsSync(path.join(root, m[1].split('?')[0])), m[1]);
  }
  const css = read('css/style.css');
  for (const [, url] of css.matchAll(/url\('(\.\.\/assets\/fonts\/[^']+)'\)/g)) {
    assert.ok(fs.existsSync(path.join(root, 'css', url)), url);
  }
  for (const test of w.HSCA_TESTS) for (const p of test.passages) for (const b of p.blocks) if (b.type === 'figure') { assert.ok(b.src.startsWith('./')); assert.ok(fs.existsSync(path.join(root, b.src))); }
});
check('Instant wrong answer enters log once; repeated grading cannot fake recovery', () => {
  const mod = w.HSCA_READING_MODULES[0], q = mod.practice.questions[0];
  const attrs = { 'data-q-id': String(q.id), 'data-opt': q.answer === 'A' ? 'B' : 'A' };
  env.click('study-detail-root', 'answer-practice-q', attrs);
  const key = 'study:' + mod.id + ':q' + q.id;
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].wrongCount, 1);
  env.click('study-detail-root', 'grade-practice'); env.click('study-detail-root', 'grade-practice');
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].wrongCount, 1);
  env.click('study-detail-root', 'answer-practice-q', { ...attrs, 'data-opt': q.answer });
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].consecutiveCorrect, 0);
  env.click('study-detail-root', 'reset-practice');
  env.click('study-detail-root', 'answer-practice-q', { ...attrs, 'data-opt': q.answer });
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].consecutiveCorrect, 1);
  env.click('study-detail-root', 'reset-practice');
  env.click('study-detail-root', 'answer-practice-q', { ...attrs, 'data-opt': q.answer });
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].status, 'resolved');
});
check('Wrong retry resets streak; two correct error-quiz rounds resolve it', () => {
  const mod = w.HSCA_READING_MODULES[1], q = mod.practice.questions[0], key = 'study:' + mod.id + ':q' + q.id;
  const wrong = q.answer === 'A' ? 'B' : 'A';
  w.HSCA_ANALYTICS.syncPracticeResults(mod, { [q.id]: wrong });
  env.click('radar-root', 'start-error-quiz');
  env.click('radar-root', 'pick-error-quiz-opt', { 'data-opt': q.answer });
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].consecutiveCorrect, 1);
  env.click('radar-root', 'start-error-quiz'); env.click('radar-root', 'pick-error-quiz-opt', { 'data-opt': wrong });
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].consecutiveCorrect, 0);
  for (let i = 0; i < 2; i++) { env.click('radar-root', 'start-error-quiz'); env.click('radar-root', 'pick-error-quiz-opt', { 'data-opt': q.answer }); }
  assert.equal(w.HSCA_ANALYTICS.getErrorLog()[key].status, 'resolved');
});
check('Backup round trip includes plan, essays, scores, draft, highlights and history', () => {
  env.storage.setItem('hsca_study_plan_v1', JSON.stringify({ B00: { completed: true, note: 'Đã học' } }));
  env.storage.setItem('hsca_essay_drafts_v1', JSON.stringify({ 'essay-1': 'Bài viết thử' }));
  env.storage.setItem('hsca_essay_scores_v1', JSON.stringify({ 'essay-1': { text: 'Bài viết thử', score: 1.75, maxScore: 2 } }));
  w.HSCA_APP.startTestById(w.HSCA_TESTS[0].id, 'full90');
  const backup = JSON.parse(JSON.stringify(w.HSCA_ANALYTICS.buildBackup()));
  for (const key of ['hsca_study_plan_v1', 'hsca_essay_drafts_v1', 'hsca_essay_scores_v1', 'hsca_history_v1', 'hsca_error_log_v1', 'hsca_study_v1', 'hsca_draft_v1_hsca-2025-minh-hoa']) assert.ok(backup.data[key]);
  const fresh = environment(); fresh.window.HSCA_ANALYTICS.restoreBackup(backup);
  for (const [key, value] of Object.entries(backup.data)) assert.equal(fresh.storage.getItem(key), value);
});
check('Malformed backup never partially writes; quota failure rolls back', () => {
  const fresh = environment(), api = fresh.window.HSCA_ANALYTICS;
  const before = JSON.stringify([...fresh.storage.values]);
  assert.throws(() => api.restoreBackup({ app: 'hsca-ngu-van', version: 3, data: { hsca_theme: 'dark', hsca_study_plan_v1: '[]' } }));
  assert.equal(JSON.stringify([...fresh.storage.values]), before);
  assert.throws(() => api.restoreBackup({ app: 'hsca-ngu-van', version: 3, data: { hsca_study_v1: JSON.stringify({ highlights: { invalid: {} } }) } }));
  assert.equal(JSON.stringify([...fresh.storage.values]), before);
  fresh.storage.failKey = 'hsca_study_plan_v1';
  assert.throws(() => api.restoreBackup({ app: 'hsca-ngu-van', version: 3, data: { hsca_theme: 'dark', hsca_study_plan_v1: '{"B00":{"completed":true,"note":""}}' } }));
  assert.equal(JSON.stringify([...fresh.storage.values]), before);
});
check('Legacy ten-question history, draft and error entries retain old numbering', () => {
  const seed = {
    hsca_history_v1: JSON.stringify([{ testId: 'spt-2025-chinh-thuc', totalQuestions: 10 }]),
    hsca_draft_v1_spt_ignored: '{}',
    'hsca_draft_v1_spt-2025-chinh-thuc': JSON.stringify({ testId: 'spt-2025-chinh-thuc', answers: { 6: 'B' } }),
    hsca_error_log_v1: JSON.stringify({ 'exam:spt-2025-chinh-thuc:q6': { key: 'exam:spt-2025-chinh-thuc:q6', answer: 'B' } })
  };
  const fresh = environment(seed);
  assert.equal(fresh.window.HSCA_APP.getHistory()[0].testId, 'spt-2025-legacy-10');
  assert.equal(JSON.parse(fresh.storage.getItem('hsca_draft_v1_spt-2025-legacy-10')).answers[6], 'B');
  assert.ok(fresh.window.HSCA_ANALYTICS.getErrorLog()['exam:spt-2025-legacy-10:q6']);
});
check('Restart respects the visible mode and time after reload, including unlimited reading', () => {
  const t = w.HSCA_TESTS[5], key = 'hsca_draft_v1_' + t.id;
  for (const mins of [25, 0]) {
    const seed = { [key]: JSON.stringify({ testId:t.id, mode:'reading', durationSeconds:mins*60, answers:{ 1:'B' } }) };
    const fresh = environment(seed);
    fresh.click('test-list','restart-test',{'data-test-id':t.id});
    const saved = JSON.parse(fresh.storage.getItem(key));
    assert.equal(saved.mode, 'reading');
    assert.equal(saved.durationSeconds, mins*60);
    assert.deepEqual(saved.answers, {});
    const changed = environment(seed);
    changed.click('test-list','pick-mode',{'data-test-id':t.id,'data-mode':'full90'});
    changed.click('test-list','restart-test',{'data-test-id':t.id});
    assert.equal(changed.elements.get('exam-timer-text').textContent, '90:00');
  }
});
check('Full90 timeout submits once and keeps essay text in immutable history snapshot', () => {
  const fresh = environment(), test = fresh.window.HSCA_TESTS[1];
  fresh.window.HSCA_APP.startTestById(test.id, 'full90');
  const ta = { value: 'Nội dung bài đã nộp.', getAttribute: k => ({ 'data-exam-essay-id': test.essays[0].id, 'data-slot': 'c1' }[k]) };
  for (const fn of fresh.elements.get('exam-essay-workspace').listeners.input) fn({ target: { closest: () => ta } });
  assert.equal(fresh.elements.get('exam-timer-text').textContent, '90:00');
  for (let i = 0; i < 5401; i++) for (const fn of [...fresh.intervals.values()]) fn();
  const history = fresh.window.HSCA_APP.getHistory();
  assert.equal(history.length, 1); assert.equal(history[0].timedOut, true); assert.equal(history[0].totalQuestions, 20);
  assert.equal(history[0].essays[test.essays[0].id], 'Nội dung bài đã nộp.');
  assert.equal(fresh.window.HSCA_ANALYTICS.getErrorLog()['exam:' + test.id + ':q20'].status, 'active');
});
check('Baseline 5 wrong questions, center outlines, sample essays and Drive links validate', () => {
  assert.equal(w.HSCA_BASELINE_ERRORS.items.length, 5);
  for (const item of w.HSCA_BASELINE_ERRORS.items) {
    const q = w.HSCA_TESTS[0].questions.find(x => x.id === item.questionId);
    assert.ok(q && q.answer === item.correctAnswer && item.userPicked !== item.correctAnswer);
  }
  assert.equal(w.HSCA_CENTER_OUTLINES.length, 15);
  assert.equal(w.HSCA_SAMPLE_ESSAYS.length, 11);
  assert.equal(w.HSCA_DRIVE_SAMPLES.length, 4);
  const links = w.HSCA_DRIVE_SAMPLES.reduce((n, g) => n + g.items.length, 0);
  assert.equal(links, 32);
});

check('Six new packs cover all baseline skills and four annotated writing pairs use real draft excerpts', () => {
  const packs = w.HSCA_MICRO_PRACTICE;
  assert.equal(packs.length, 6);
  assert.equal(packs.filter(pack => pack.genre === 'poetry').length, 3);
  const ids = new Set(), skills = new Set();
  const normalize = text => text.normalize('NFC').replace(/\s+/g, ' ').trim();
  for (const pack of packs) {
    assert.equal(pack.questions.length, 5);
    for (const q of pack.questions) {
      assert.ok(!ids.has(q.id)); ids.add(q.id); skills.add(q.baselineId);
      assert.ok(normalize(pack.passage.join(' ')).includes(normalize(q.evidence)), q.id);
      assert.ok(q.explanation.length > 20);
      for (const option of 'ABCD') if (option !== q.answer) assert.ok(q.distractors[option]);
    }
  }
  assert.deepEqual([...skills].sort((a, b) => a - b), [9, 12, 16, 17, 18]);
  const examples = w.HSCA_WRITE_REVISION_EXAMPLES;
  assert.equal(examples.length, 4);
  assert.equal(new Set(examples.map(item => item.length + item.type)).size, 4);
  for (const item of examples) {
    for (const text of [item.before, item.after]) {
      const words = normalize(text.join(' ')).split(' ').length;
      assert.ok(item.length === 200 ? words >= 180 && words <= 250 : words >= 550 && words <= 650, item.id);
    }
    const rubric = w.HSCA_ESSAY_RUBRICS[item.length === 200 ? 'cau1' : 'cau2'];
    assert.ok(item.exercise && item.annotations.length >= 2);
    for (const note of item.annotations) {
      assert.ok(rubric.items.some(r => r.id === note.criterionId));
      assert.ok(normalize(item.before.join(' ')).includes(normalize(note.before)), item.id);
      assert.ok(normalize(item.after.join(' ')).includes(normalize(note.after)), item.id);
    }
  }
});

check('Reviewing a submitted essay preserves the original working draft and its immutable submission', () => {
  const original = 'Bản luyện riêng cần giữ lại.';
  const submitted = 'Bài viết trong lượt thi.';
  const fresh = environment({ hsca_essay_drafts_v1: JSON.stringify({ 'essay-1': original }) });
  const test = fresh.window.HSCA_TESTS[0];
  fresh.window.HSCA_APP.startTestById(test.id, 'full90');
  const ta = { value: submitted, getAttribute: k => ({ 'data-exam-essay-id': test.essays[0].id, 'data-slot': 'c1' }[k]) };
  for (const fn of fresh.elements.get('exam-essay-workspace').listeners.input) fn({ target: { closest: () => ta } });
  for (const fn of fresh.elements.get('btn-confirm-submit').listeners.click) fn();
  const attempt = fresh.window.HSCA_APP.getHistory()[0];
  const draftKey = 'submitted-' + attempt.attemptId + '-essay-1';
  assert.equal(JSON.parse(fresh.storage.getItem('hsca_essay_drafts_v1'))['essay-1'], original);
  for (const fn of fresh.elements.get('btn-result-essay').listeners.click) fn();
  const drafts = JSON.parse(fresh.storage.getItem('hsca_essay_drafts_v1'));
  assert.equal(drafts[draftKey], submitted);
  drafts[draftKey] = 'Bản sửa của lượt thi.';
  fresh.storage.setItem('hsca_essay_drafts_v1', JSON.stringify(drafts));
  for (const fn of fresh.elements.get('btn-result-essay').listeners.click) fn();
  assert.equal(JSON.parse(fresh.storage.getItem('hsca_essay_drafts_v1'))[draftKey], drafts[draftKey]);
  assert.equal(fresh.window.HSCA_APP.getHistory()[0].essays['essay-1'], submitted);
});

check('Version scores follow exact text and travel with the reading pack state in a backup', () => {
  const fresh = environment();
  const revisions = fresh.window.HSCA_ESSAY_REVISIONS;
  const snapshot = { text: 'Bản đầu của bài.', savedAt: new Date().toISOString() };
  const grade = { total: 2, maxScore: 2, summary: 'Đúng trọng tâm.', excerpt: 'Bản đầu', steps: ['Thêm lí lẽ.', 'Thêm căn cứ.'],
    criteria: Array.from(w.HSCA_ESSAY_RUBRICS.cau1.items, item => ({ label: item.label, score: item.maxScore, maxScore: item.maxScore, feedback: 'Đạt.' })) };
  const saved = { 'essay-1': { base: snapshot } };
  const pack = w.HSCA_MICRO_PRACTICE[0], id = pack.questions[0].id;
  const packedAnswers = { sets: { [pack.id]: { picks: { [id]: 'A' }, checked: { [id]: true } } }, seen: { [id]: true } };
  fresh.storage.setItem('hsca_essay_revisions_v1', JSON.stringify(saved));
  fresh.storage.setItem('hsca_reading_packs_v1', JSON.stringify(packedAnswers));
  assert.equal(revisions.recordGrade({ dataset: { promptId: 'essay-1' }, querySelector: () => null }, snapshot.text, grade), true);
  assert.equal(revisions.getGrade('essay-1', snapshot.text).total, 2);
  assert.equal(revisions.getGrade('essay-1', 'Bản nháp khác.'), null);
  const backup = fresh.window.HSCA_ANALYTICS.buildBackup();
  const restored = environment();
  restored.window.HSCA_ANALYTICS.restoreBackup(backup);
  assert.equal(restored.window.HSCA_ESSAY_REVISIONS.getGrade('essay-1', snapshot.text).total, 2);
  assert.equal(restored.window.HSCA_READING_PACKS.hasSeenQuestion(id), true);
});
check('Three added exams have distinct texts, evidence and one reason per alternative', () => {
  const items = w.HSCA_TESTS.slice(5);
  const seen = new Set(w.HSCA_TESTS.slice(0,5).flatMap(t => t.questions.map(q => q.prompt)));
  const keys = ['BDACBCADBCADDACBACDB', 'CADBADBACBDCACBDCABD', 'BCDACDABCADBCBADBCAD'];
  items.forEach((t, i) => {
    assert.equal(t.questions.map(q => q.answer).join(''), keys[i]);
    assert.equal(t.passages.map(ps => ps.questionRange.join('-')).join(','), '1-5,6-12,13-20');
    assert.ok(t.passages[0].references.every(([,url]) => /^https:\/\/(science\.nasa\.gov|dsvh\.gov\.vn|ich\.unesco\.org|www\.usgs\.gov)\//.test(url)));
    for (const q of t.questions) {
      const ps = t.passages.find(p => p.id === q.passageId);
      assert.equal(new Set(Object.values(q.options)).size, 4);
      assert.ok(!seen.has(q.prompt)); seen.add(q.prompt);
      assert.ok(q.skill && q.evidence.length && q.evidence.every(n => ps.blocks[n-1]));
      assert.equal(Object.keys(q.distractors).sort().join(''), 'ABCD'.replace(q.answer,''));
      for (const reason of Object.values(q.distractors)) assert.ok(reason.length > 15);
      assert.match(w.HSCA_TUTOR.explanation(q,ps,'B'), /Đọc lại căn cứ/);
    }
    assert.ok(t.essays[0].referenceText.includes(t.passages[2].title));
    assert.ok(t.essays.every(e => e.guidelines.length >= 3));
  });
  assert.equal(seen.size - new Set(w.HSCA_TESTS.slice(0,5).flatMap(t => t.questions.map(q => q.prompt))).size,60);
});
check('SPT 2025 code 123 matches published sequence; existing diagram attempts keep previous grading', () => {
  const t = w.HSCA_TESTS[1];
  assert.equal(w.HSCA_TUTOR.sptQuestions(t).map(q => q.answer).join(''),'ACDCCBABDC');
  assert.equal(t.questions[8].answer, 'A');
  const run = version => {
    const fresh = environment({ hsca_data_version_v1:'2',
      ['hsca_draft_v1_' + t.id]:JSON.stringify({ testId:t.id, dataVersion:2, diagramVersion:version, answers:{9:'C'}, flagged:{}, highlights:{}, activePassageId:'nl2', durationSeconds:1800, elapsedSeconds:7 }) });
    fresh.click('test-list','resume-test',{'data-test-id':t.id});
    const figure = fresh.elements.get('passage-body').innerHTML;
    for (const fn of fresh.elements.get('btn-confirm-submit').listeners.click) fn();
    return [figure, fresh.window.HSCA_APP.getHistory()[0].correctCount, fresh.elements.get('review-list').innerHTML];
  };
  const old = run(undefined), current = run(2);
  assert.match(old[0], /spt-2025-rac-vu-tru/); assert.equal(old[1], 1);
  assert.match(current[0], /vi-tri-vat-the/); assert.equal(current[1],0);
  assert.match(old[2], /600 km và 800 km/); assert.match(current[2], /mã đề 123/);
});
check('Guided practice stores only attempted items, exposes reasons on request and round-trips safely', () => {
  const fresh = environment(), { HSCA_TUTOR:tutor, HSCA_ANALYTICS:analytics, HSCA_TESTS:tests } = fresh.window;
  const t = tests[5];
  assert.ok(analytics.getCombinedCompetency().genres.every(g => g.total === 0));
  const root = fresh.elements.get('tutor-root');
  function pick(choice) {
    for (const fn of root.listeners.click) fn({target:{closest:s => s === 'button[data-guide]' ? { getAttribute:() => choice } : null}});
  }
  tutor.open(t,'nl1');
  assert.doesNotMatch(root.innerHTML, /<details class="guide-answer"/);
  pick('A'); pick('B');
  assert.match(root.innerHTML, /Chưa đúng/);
  assert.match(root.innerHTML, /<details class="guide-answer"><summary>/);
  assert.equal(Object.keys(analytics.getErrorLog()).length,1);
  assert.equal(tutor.progress(t.id,'nl1'),1);
  assert.equal(fresh.window.HSCA_APP.getHistory().length,0);
  pick('1'); pick('D');
  assert.equal(analytics.getCombinedCompetency().genres[0].total,2);
  assert.equal(analytics.getCombinedCompetency().genres[0].correct,1);
  const backup = analytics.buildBackup();
  const restored = environment(); restored.window.HSCA_ANALYTICS.restoreBackup(backup);
  assert.equal(restored.window.HSCA_TUTOR.progress(t.id,'nl1'),2);
  backup.data.hsca_guided_v1 = JSON.stringify({[t.id]:{'21':'A'}});
  assert.throws(() => analytics.restoreBackup(backup));
  assert.equal(tutor.progress(t.id,'nl1'),2);
});
check('Exam library searches without accents, links both writing prompts, and roadmap overrides filters', () => {
  const env = environment();
  const search = env.elements.get('exam-query');
  const list = env.elements.get('test-list');
  search.value = 'truoc phut mo man'; search.listeners.input[0]();
  assert.match(list.innerHTML,/Đề 08 · Trước phút mở màn/);
  assert.doesNotMatch(list.innerHTML,/Đường gấu áo/);
  for (const t of env.window.HSCA_TESTS.slice(3)) {
    env.click('test-list','practice-writing',{'data-test-id':t.id});
    for (const e of t.essays) assert.ok(env.elements.get('essay-list').innerHTML.includes('data-prompt-id="' + e.id + '"'));
  }
  env.window.HSCA_APP.prepareTest(env.window.HSCA_TESTS[0].id, 'full90');
  assert.match(list.innerHTML, /Đề 01 · Minh họa H-SCA 2025/);
  assert.match(list.innerHTML, /Bắt đầu thi 90 phút/);
  for (const m of env.window.HSCA_READING_MODULES) {
    env.window.HSCA_STUDY.openModule(m.id, 'theory');
    assert.match(env.elements.get('study-detail-root').innerHTML, /Tự kiểm tra ·/);
  }
});
check('Reading clinic keeps the four submitted keys, marks exact evidence and labels new practice separately', () => {
  const f = environment();
  const { passages, cases, extra } = f.window.HSCA_READING_LOGIC;
  assert.deepEqual(Array.from(cases, q => [q.id, q.comparison, q.answer]), [[12,'B','A'],[13,'B','C'],[14,'C','A'],[18,'A','D']]);
  assert.equal(extra.length, 11);
  assert.equal(passages.nl.paragraphs.length, 6);
  assert.equal(passages.tho.paragraphs.length, 6);
  assert.equal(new Set(cases.concat(extra).map(q => q.id)).size, 15);
  for (const q of [...cases, ...extra]) {
    const ps = passages[q.passageId];
    assert.ok(f.window.HSCA_READING_MODULES.some(m => m.id === ps.moduleId && m.genreKey === ps.category));
    assert.equal(Object.keys(q.options).join(''), 'ABCD');
    assert.equal(Object.keys(q.distractors).sort().join(''), 'ABCD'.replace(q.answer, ''));
    assert.ok(q.evidence.length && q.evidence.every(text => ps.paragraphs.some(p => p.includes(text))));
    if (q.comparison) assert.ok(q.limit && q.pivot && q.why && q.check.length === 2);
  }
  assert.match(cases[1].limit, /“ta”/);
  const search = f.elements.get('exam-query');
  search.value = 'chieu song thuong';
  search.listeners.input[0]();
  assert.match(f.elements.get('logic-entry-home').innerHTML, /#chua-de-13/);
  assert.doesNotMatch(f.elements.get('test-list').innerHTML, /Không có đề khớp/);
});

check('Review is read-only, retries compare first and final choices, one grade per item and safe backup', () => {
  const f = environment(), a = f.window.HSCA_ANALYTICS;
  const root = f.elements.get('reading-logic-root');
  const children = {};
  root.querySelector = selector => children[selector] ||= {
    dataset: {}, focus() {}, setAttribute() {}, scrollIntoView() {}, scrollTop:0,
    querySelector() { return null; }
  };
  const open = hash => {
    f.window.location = {hash};
    assert.equal(f.window.HSCA_LOGIC.openLink(), true);
  };
  const key = 'hsca_reading_logic_v1';
  const click = (lc, letter) => {
    const button = { dataset:{lc,letter}, setAttribute() {}, scrollIntoView() {} };
    root.listeners.click[0]({ target:{ closest:() => button } });
  };
  open('#chua-de-13');
  assert.match(root.innerHTML, /Điểm còn tranh luận/);
  assert.match(root.innerHTML, /<mark data-lc-mark="2">những gì ta gửi gắm<\/mark>/);
  assert.equal(f.storage.getItem(key), null);
  assert.equal(a.getCombinedCompetency().isBaseline, true);
  open('#lam-lai-12');
  assert.doesNotMatch(root.innerHTML, /<mark|logic-key|logic-pivot/);
  click('pick','A'); click('pick','B'); click('keep'); click('pick','B');
  root.listeners.input[0]({target:{id:'logic-note', value:'<b>Căn cứ</b>'}});
  assert.equal(a.getCombinedCompetency().isBaseline, true);
  open('#lam-lai-12');
  assert.match(root.innerHTML,/&lt;b&gt;Căn cứ/);
  click('grade'); click('grade');
  const data = JSON.parse(f.storage.getItem(key));
  assert.equal(data[12].first,'A'); assert.equal(data[12].pick,'B');
  assert.equal(data[12].checked,true);
  assert.match(root.innerHTML,/Chưa đúng theo đề/);
  assert.doesNotMatch(root.innerHTML, /<mark|logic-key|logic-pivot/);
  click('show');
  assert.match(children['#logic-solution'].innerHTML, /logic-pivot/);
  assert.match(children['#logic-solution'].innerHTML, /&lt;b&gt;Căn cứ/);
  assert.equal(a.getErrorLog()['study:song-thuong:q12'].wrongCount, 1);
  open('#lam-lai-13'); click('pick','B'); click('pick','C'); click('grade');
  open('#luyen-them-15'); click('pick','C'); click('grade');
  const comp = a.getCombinedCompetency();
  assert.equal(comp.genres.find(g => g.category==='Nghị luận').total,1);
  assert.equal(comp.genres.find(g => g.category==='Thơ / Văn nghệ').correct,2);
  open('#chua-de-14'); click('seed'); click('seed');
  const log = a.getErrorLog();
  assert.equal(Object.keys(log).length,3);
  assert.equal(log['study:song-thuong:q12'].wrongCount,1);
  assert.equal(log['study:song-thuong:q18'].lastWrongPick,'A');
  assert.equal(log['study:song-thuong:q14'].wrongCount,1);
  const backup = a.buildBackup(), fresh = environment();
  fresh.window.HSCA_ANALYTICS.restoreBackup(backup);
  assert.equal(fresh.storage.getItem(key), f.storage.getItem(key));
  data[12].first = 'Z';
  backup.data[key] = JSON.stringify(data);
  assert.throws(() => fresh.window.HSCA_ANALYTICS.restoreBackup(backup));
  assert.equal(fresh.storage.getItem(key), f.storage.getItem(key));
});

check('A timed paper keeps original picks through resume and never infers them for older drafts', () => {
  const f = environment(), test = f.window.HSCA_TESTS[0];
  const key = 'hsca_draft_v1_' + test.id;
  const pick = (env, id, value) => {
    const radio = { value, getAttribute: () => String(id) };
    env.elements.get('question-list').listeners.change[0]({target:{closest:() => radio}});
  };
  const correct = id => test.questions[id-1].answer;
  const wrong = (id, i = 0) => [...'ABCD'].filter(x => x !== correct(id))[i];
  f.window.HSCA_APP.startTestById(test.id, 'reading');
  pick(f, 1, correct(1)); pick(f, 1, wrong(1)); pick(f, 2, wrong(2));
  const saved = JSON.parse(f.storage.getItem(key));
  assert.equal(saved.firstAnswers[1], correct(1));
  assert.equal(saved.answers[1], wrong(1));
  const resume = draft => {
    const fresh = environment({[key]:JSON.stringify(draft)});
    fresh.click('test-list','resume-test',{'data-test-id':test.id});
    return fresh;
  };
  const resumed = resume(saved);
  pick(resumed, 2, correct(2)); pick(resumed, 3, wrong(3)); pick(resumed, 3, wrong(3,1));
  pick(resumed, 4, correct(4)); pick(resumed, 4, wrong(4)); pick(resumed, 4, correct(4));
  resumed.elements.get('btn-confirm-submit').listeners.click[0]();
  const attempt = resumed.window.HSCA_APP.getHistory()[0];
  assert.equal(attempt.firstAnswers[2], wrong(2));
  assert.equal(attempt.correctCount,2);
  assert.match(resumed.elements.get('result-changes').innerHTML, /1 sai → đúng · 1 đúng → sai · 1 sai → sai/);
  assert.doesNotMatch(resumed.elements.get('result-changes').innerHTML, /Câu 4/);
  assert.match(resumed.elements.get('review-list').innerHTML, /Lần đầu/);
  const backup = resumed.window.HSCA_ANALYTICS.buildBackup();
  environment().window.HSCA_ANALYTICS.restoreBackup(backup);
  delete saved.firstAnswers;
  const old = resume(saved);
  pick(old,1,correct(1)); pick(old,3,correct(3));
  assert.deepEqual(JSON.parse(old.storage.getItem(key)).firstAnswers, {3:correct(3)});
});

function scopeSession(seed) {
  const f = environment(seed), w = f.window, root = f.elements.get('reading-logic-root');
  w.history = {replaceState() { w.location.hash = ''; }};
  const nodes = {};
  root.querySelector = selector => nodes[selector] ||= {focus(){},scrollTop:0,innerHTML:''};
  const open = hash => {
    w.location = {hash};
    assert.ok(w.HSCA_LOGIC.isLink(hash), hash);
    assert.ok(w.HSCA_LOGIC.openLink(), hash);
    return root.innerHTML;
  };
  const click = (sc,i) => {
    const b = {dataset:{sc,i:i == null ? undefined : String(i)}};
    const target = {closest:s=> s === 'button[data-sc]' ? b : null};
    for (const fn of root.listeners.click) fn({target});
    return root.innerHTML;
  };
  const input = target => root.listeners.input.forEach(fn=>fn({target}));
  return {f,w,root,open,click,input,nodes,read:()=>JSON.parse(f.storage.getItem('hsca_scope_v1'))};
}
check('Scope guide has a practice link for every form, handles Vietnamese search and matches module links', () => {
  const {f,w,open,click,input,nodes} = scopeSession();
  const {forms,questions,sets} = w.HSCA_SCOPE_DATA;
  assert.equal(Object.keys(forms).length,44);
  assert.equal(questions.length,56);
  assert.equal(sets.length,7);
  const page = open('#pham-vi-doc');
  assert.equal(page.match(/<th scope="row">/g).length,44);
  assert.match(page,/“êm ả” tả cảnh chiều/);
  click('lens',0);
  assert.match(nodes['.sc-example'].innerHTML,/đường cong/);
  click('lens',2);
  assert.match(nodes['.sc-example'].innerHTML,/Toàn ngữ liệu/);
  input({dataset:{scFilter:'term'},value:'LUAN DE'});
  assert.match(nodes['[data-sc-rows]'].innerHTML,/Luận đề và phạm vi/);
  input({dataset:{scFilter:'term'},value:'zzzz'});
  assert.match(nodes['[data-sc-rows]'].innerHTML,/0 \/ 44/);
  click('clear');
  assert.match(nodes['[data-sc-rows]'].innerHTML,/44 \/ 44/);
  for (const form of Object.values(forms)) {
    const linked = questions.filter(q=>q.type===form.code);
    assert.ok(linked.length);
    const filtered = open('#pham-vi-doc-'+form.code);
    assert.match(filtered,/1 \/ 44/);
    for (const q of linked) assert.ok(filtered.includes('href="#luyen-pham-vi-'+q.id+'"'));
  }
  for (const [i,m] of w.HSCA_READING_MODULES.entries()) {
    const url = '#pham-vi-doc-'+'pnitkdvg'[i];
    w.HSCA_STUDY.openModule(m.id,'theory');
    const rendered = f.elements.get('study-detail-root').innerHTML;
    assert.ok(rendered.includes('href="'+url+'"'));
    if (!i) assert.equal(rendered.match(/class="sc-form-link"/g).length,20);
    const count = Object.values(forms).filter(x=>x.module===i).length;
    assert.equal(open(url).match(/<th scope="row">/g).length,count);
  }
  for (const hash of ['#pham-vi-doc-p21','#pham-vi-doc-unknown','#luyen-pham-vi-57','#luyen-pham-vi-0','#other'])
    assert.equal(w.HSCA_LOGIC.isLink(hash),false);
  assert.equal(f.storage.getItem('hsca_scope_v1'),null);
});
check('All 56 three-step tasks use exact excerpts, no premature key and a reason per distractor and weaker proof', () => {
  const {w,open,click,read} = scopeSession();
  const {areas,forms,questions,passages} = w.HSCA_SCOPE_DATA;
  assert.equal(questions.filter(q=>forms[q.type].module===0).length,32);
  assert.equal(questions.filter(q=>forms[q.type].module===1).length,8);
  questions.forEach((q,i)=>{
    assert.equal(q.id,i+1);
    assert.ok(areas[q.area] && forms[q.type] && q.route && q.explanation);
    assert.equal(Object.keys(q.options).join(''),'ABCD');
    assert.equal(Object.keys(q.distractors).sort().join(''),'ABCD'.replace(q.answer,''));
    assert.equal(q.quotes.length,3);
    assert.equal(q.proofNotes.length,3);
    assert.equal(q.proofNotes[q.proof],'');
    const p = passages[q.passageId];
    q.quotes.forEach((set,n)=>{
      assert.ok(set.length && set.every(phrase=>phrase && p.paragraphs.some(line=>line.includes(phrase))), 'proof '+q.id);
      if (q.proof!==n) assert.ok(q.proofNotes[n].length>20);
    });
    const page = open('#luyen-pham-vi-'+q.id);
    assert.doesNotMatch(page,/<mark |data-sc="proof"|data-sc="pick"|sc-solution/);
    if (p.figure) assert.ok(page.includes(p.figure.src));
    assert.match(click('area',q.area),/data-sc="proof"/);
    const choices = click('proof',q.proof);
    assert.equal((choices.match(/<mark data-sc-mark>/g)||[]).length,q.quotes[q.proof].length);
    assert.match(choices,/data-sc="pick"/);
    assert.doesNotMatch(click('pick',q.answer),/sc-solution|logic-key/);
    assert.doesNotMatch(click('submit'),/sc-solution|logic-key|Căn cứ gợi ý/);
    const detail = click('reveal');
    for (const note of [...q.proofNotes, q.explanation, q.route, ...Object.values(q.distractors)])
      assert.ok(detail.includes(w.HSCA_TUTOR.escape(note)),q.id+' missing reason');
    assert.equal(read().done[q.id].pick,q.answer);
  });
  assert.match(open('#loi-pham-vi'),/56 câu đạt cả ba bước/);
  assert.equal(Object.keys(w.HSCA_ANALYTICS.getErrorLog()).length,0);
  assert.equal(w.HSCA_APP.getHistory().length,0);
  let total=0;
  w.HSCA_SCOPE.addScores(()=>total++);
  assert.equal(total,56);
});
check('Scope, evidence and answer are independent. Resume, retry, first choice, review log and backup agree', () => {
  const {f,w,open,click,input,read} = scopeSession(), a = w.HSCA_ANALYTICS;
  open('#luyen-pham-vi-1');
  click('area','W'); click('proof',0); click('pick','A');
  input({id:'sc-note',value:'<i>khổ cuối</i>'});
  click('back'); click('step',0); click('area','K'); click('proof',0);
  assert.match(open('#luyen-pham-vi-1'),/&lt;i&gt;khổ cuối/);
  assert.equal(a.getCombinedCompetency().isBaseline,true);
  click('pick','B');
  const grade = click('submit');
  assert.match(grade,/Khác gợi ý/);
  assert.match(grade,/Căn cứ<b>Chưa đúng/);
  assert.match(grade,/Đáp án<b>Đúng/);
  assert.equal(a.getCombinedCompetency().isBaseline,false);
  assert.equal(Object.keys(a.getErrorLog()).length,0);
  assert.match(click('reveal'),/hai vụ mùa/);
  assert.match(open('#loi-pham-vi'),/chọn căn cứ yếu hơn ở 1 câu/);
  open('#luyen-pham-vi-2');
  click('area','K'); click('proof',2); click('pick','D'); click('pick','A'); click('submit');
  click('pick','D'); click('submit');
  assert.equal(read().done[2].first,'D');
  assert.equal(read().done[2].pick,'A');
  assert.equal(Object.keys(a.getErrorLog()).length,1);
  assert.equal(a.getErrorLog()['study:scope:q2'].lastWrongPick,'A');
  assert.match(open('#loi-pham-vi'),/1 sai → đúng · 1 đúng → sai/);
  open('#luyen-pham-vi-2');
  click('retry'); click('area','K'); click('proof',2); click('pick','D'); click('submit');
  click('submit');
  assert.equal(a.getErrorLog()['study:scope:q2'].consecutiveCorrect,1);
  open('#luyen-pham-vi-3'); click('area','W');
  const backup = a.buildBackup();
  const restored = scopeSession();
  restored.w.HSCA_ANALYTICS.restoreBackup(backup);
  assert.match(restored.open('#luyen-pham-vi-3'),/data-sc="proof"/);
  assert.deepEqual(restored.read(),read());
  const bad = read();
  bad.done[1].proof=3;
  backup.data.hsca_scope_v1=JSON.stringify(bad);
  assert.throws(()=>a.restoreBackup(backup));
  assert.equal(read().done[1].proof,0);
  assert.equal(f.storage.getItem('hsca_reading_logic_v1'),null);
});

check('Class plan covers 32 sessions, 114 distinct lessons, the split session and all 30 exam practices', () => {
  const f=environment(), w=f.window, {groups,lessons,plan}=w.HSCA_CLASSES;
  const c=w.HSCA_CLASSROOM;
  assert.equal(Object.keys(groups).length,5);
  assert.equal(Object.keys(lessons).length,114);
  assert.deepEqual(Object.keys(plan),Array.from(w.HSCA_STUDY_PLAN,s=>s.id));
  const seen=new Set();
  for(const [id,value] of Object.entries(plan)) {
    assert.ok(value.core.length+value.refs.length>0);
    assert.ok(c.forSession(id).includes('cl-session'));
    assert.ok(!c.forSession(id).includes('undefined'));
    assert.ok(c.searchText(id).includes(id));
    for(const k of [...value.core,...value.extra]) {
      assert.ok(lessons[k],k);
      seen.add(k);
    }
  }
  assert.equal(seen.size,114);
  assert.equal(lessons.p31.num,'25a');
  assert.equal(lessons.p32.num,'25b');
  assert.match(lessons.r33.note,/viết tay/);
  assert.equal(Object.values(lessons).filter(a=>a.source==='t').length,30);
  assert.ok(!c.isLink('#lo-trinh-B32')&&!c.isLink('#khoa-van-11'));
  w.location={hash:'#khoa-van'};
  assert.ok(c.openLink());
  const view=f.elements.get('study-plan-root');
  assert.match(view.innerHTML,/114 \/ 114 bài/);
  assert.equal((view.innerHTML.match(/class="cl-watch"|class="cl-out cl-watch"/g)||[]).length,114);
  assert.doesNotMatch(view.innerHTML,/youtube\.com|youtu\.be|cl-unlock|data-cl-form|Mở link lớp/);
  w.location.hash='#khoa-van-1';c.openLink();
  assert.match(view.innerHTML,/Đọc hiểu thơ/);
  assert.doesNotMatch(view.innerHTML,/Chuyên đề Truyện/);
  w.location.hash='#lo-trinh-B03';c.openLink();
  assert.match(view.innerHTML,/plan-B03/);
  assert.doesNotMatch(view.innerHTML,/plan-B07/);
  w.location.hash='#lo-trinh';c.openLink();
  assert.equal((view.innerHTML.match(/<article class="plan-card/g)||[]).length,32);
  assert.doesNotMatch(view.innerHTML,/youtube\.com|youtu\.be|cl-unlock|<script/);
  assert.match(view.innerHTML,/cl-watch/);
  assert.ok(!JSON.stringify(w.HSCA_ANALYTICS.buildBackup()).includes('van-course-index'));
});
check('Course rows open restricted Drive files or the exact lecture cell without a key', () => {
  const {HSCA_CLASSROOM:c,HSCA_CLASSES:classes,HSCA_CLASS_LINKS:data}=environment().window;
  const html=c.directory();
  const parse=s=>[...s.matchAll(/<a [^>]*?href="([^"]+)"[^>]*?data-resource="([^"]+)"[^>]*>/g)]
    .map(([,href,kind])=>[kind,new URL(href.replaceAll('&amp;','&'))]);
  const rows=[...html.matchAll(/<li class="cl-row" data-lesson="([a-z]\d+)">([\s\S]*?)<\/li>/g)];
  assert.equal(rows.length,114);
  assert.equal(new Set(rows.map(r=>r[1])).size,114);
  const stats={};
  for(const [,id,row] of rows) {
    const {source,row:n}=classes.lessons[id], [sheet,gid]=data.sources[source];
    assert.equal(id,source+n);
    const links=parse(row);
    for(const [kind,url] of links) {
      stats[kind]=(stats[kind]||0)+1;
      assert.equal(url.protocol,'https:');
      assert.equal(url.search,'');
      if (kind==='cell'||kind==='source') {
        assert.equal(url.hostname,'docs.google.com');
        assert.equal(url.pathname,'/spreadsheets/d/'+sheet+'/edit');
        assert.equal(url.hash,'#gid='+gid+'&range='+(kind==='cell'?'D'+n:'B'+n+':D'+n));
      } else {
        assert.equal(url.hostname,'drive.google.com');
        assert.match(url.pathname,kind==='folder'?/^\/drive\/folders\/[\w-]{20,}$/:/^\/file\/d\/[\w-]{20,}\/view$/);
      }
    }
    assert.equal(links.filter(([k])=>['video','solution','cell'].includes(k)).length,1);
    assert.equal(links.filter(([k])=>['folder','document'].includes(k)).length,1);
    assert.equal(links.filter(([k])=>k==='source').length,1);
    assert.equal((row.match(/rel="noopener noreferrer"/g)||[]).length,links.length);
    if(id==='r33')assert.match(row,/Bản chữa viết tay/);
    if(id==='p32'||id==='b26'||id==='b27')assert.match(row,/Tài liệu buổi (25a|23)/);
  }
  assert.equal(stats.cell,93);
  assert.equal(stats.video,20);
  assert.equal(stats.solution,1);
  assert.equal(new Set(Object.values(data.files).flatMap(Object.values)).size,89);
  assert.doesNotMatch(JSON.stringify(data),/youtube|youtu\.be|@gmail|\/mo\//i);
  for (const id of Object.keys(classes.plan)) {
    const block=c.forSession(id).split('<details>')[0];
    assert.match(block,/data-resource="(cell|video|solution)"/);
    assert.match(block,/data-resource="(folder|document)"/);
  }
  assert.match(c.forSession('B04'),/range=D37/);
  assert.match(c.forSession('B05'),/Đáp án TH09/);
  assert.match(c.forSession('B29'),/Bản chữa viết tay/);
  assert.match(c.searchText('B04'),/TH09/);
});
check('Remembering a Google position does not change the cell or expose the preference in backups', ()=>{
  const f=environment({'van-google-position-v1':'1','van-course-index-v1':'old'});
  const c=f.window.HSCA_CLASSROOM;
  assert.equal(f.storage.getItem('van-course-index-v1'),null);
  assert.match(c.forSession('B04'),/\/edit\?authuser=1#gid=0&amp;range=D37/);
  assert.match(c.forSession('B04'),/\/view\?authuser=1/);
  assert.match(c.moduleLink(1,'B04'),/range=D37/);
  assert.doesNotMatch(JSON.stringify(f.window.HSCA_ANALYTICS.buildBackup()),/van-google-position|authuser/);
  const invalid=environment({'van-google-position-v1':'a&x=b'}).window.HSCA_CLASSROOM;
  assert.doesNotMatch(invalid.directory(),/authuser=/);
});
check('Display controls persist independently of the exam font and stay within bounds', () => {
  const f=environment({hsca_font_size:'20'}), field=id=>f.elements.get('display-'+id);
  const press=id=>field(id).listeners.click[0]();
  assert.equal(field('reset').textContent,'18');
  for(let i=0;i<5;i++) press('larger');
  assert.equal(field('reset').textContent,'22');
  assert.equal(field('larger').disabled,true);
  assert.equal(environment(Object.fromEntries(f.storage.values)).elements.get('display-reset').textContent,'22');
  for(let i=0;i<7;i++) press('smaller');
  assert.equal(field('reset').textContent,'16');
  assert.equal(field('smaller').disabled,true);
  press('reset');
  assert.equal(f.storage.getItem('van-display-size-v1'),'18');
  assert.equal(f.storage.getItem('hsca_font_size'),'20');
});
check('Only one lesson is visible and its selected row and saved notes agree', () => {
  const f=environment({hsca_study_plan_v1:JSON.stringify({B03:{completed:true,note:'Thơ <3'}})});
  const w=f.window, html=()=>f.elements.get('study-plan-root').innerHTML;
  const visible=()=>html().match(/<article class="plan-card[^>]+>/g).filter(tag=>!tag.includes('hidden'));
  w.location={hash:'#lo-trinh-B03'};
  w.HSCA_CLASSROOM.openLink();
  assert.equal(visible().length,1);
  assert.match(visible()[0],/is-done" id="plan-B03"/);
  assert.match(html(),/data-pick-day="B03" aria-controls="plan-B03" aria-current="true"/);
  assert.equal((html().match(/<article class="plan-card/g)||[]).length,3);
  assert.match(html(),/Thơ &lt;3/);
  w.location.hash='#lo-trinh';
  w.HSCA_CLASSROOM.openLink();
  assert.equal(visible().length,1);
  assert.equal((html().match(/<article class="plan-card/g)||[]).length,32);
});
check('Every course entry and every session opens a worksheet with supported source types and no embeds until requested',()=>{
  const {HSCA_WORKSHEETS:d,HSCA_CLASSROOM:c,HSCA_CLASS_WORK:x,HSCA_CLASSES:catalog}=environment().window;
  const a=d.activities;
  assert.equal(Object.keys(d.byLesson).length,114);
  const html=c.directory();
  assert.equal((html.match(/data-work="/g)||[]).length,114);
  assert.doesNotMatch(html,/<iframe|\/preview|youtube\.com|youtu\.be|@gmail\.com/);
  for(const k of Object.keys(catalog.lessons))assert.match(x.button(k),/class="cw-start"/);
  for(const k of Object.keys(catalog.plan))assert.match(c.forSession(k).split('<details>')[0],/data-work="/);
  for(const id of Object.keys(d.bySession))assert.ok(catalog.plan[id]&&c.forSession(id).includes('data-work="'+id+'"'));
  const all=new Set([...Object.values(d.byLesson),...Object.values(d.bySession)].flat());
  assert.equal(all.size,Object.keys(a).length);
  for(const k of all){
    const activity=a[k];
    assert.ok(activity&&activity.id===k&&activity.title);
    assert.ok(activity.src||catalog.lessons[activity.folder]);
    for(const src of [activity.src,activity.answer,...(activity.refs||[]).map(r=>r.src)].filter(Boolean))
      assert.match(d.books[src],/^[\w-]{22,85}$/,k+' '+src);
    const fields=x.getFields(activity,x.initial());
    assert.ok(fields.length&&new Set(fields.map(f=>f.id)).size===fields.length);
    for(const q of fields){
      assert.ok(['mc','tf','short','essay'].includes(q.mode));
      if(q.key)assert.match(q.key,q.mode==='tf'?/^[ĐS]{4}$/:/^[A-D]$/);
      if(q.page)assert.ok(Number.isInteger(q.page)&&q.page>0);
    }
  }
});
check('Practice respects assignment labels, duplicate handouts, cross-session keys and short papers',()=>{
  const {HSCA_WORKSHEETS:{activities:a,byLesson:b,books}}=environment().window;
  assert.equal(a.spt.fields.length,12);
  assert.equal(a.sample.fields.length,22);
  assert.equal(a.rebuild2.fields.map(q=>q.mode).join(),'essay,essay');
  assert.equal(a.th08.fields.map(q=>q.no).join(),'1a,1b,1c,2a,2b,3a,3b');
  assert.equal(a.th10.fields.map(q=>q.no).join(),'1a,1b,1c,1d,2a,2b,2c,3a,3b,3c');
  assert.equal(a.th09.fields[5].words,200);
  assert.equal(b.p24[0],'th09');
  assert.equal(a.th06.answer,'p17-1');assert.equal(a.th07.answer,'p20-1');
  assert.equal(a.t21.answer,'t23-0');assert.equal(a.t23.answer,'t25-1');
  assert.equal(a.t30.src,'t30-1');assert.equal(a.t30.answer,'t30-0');
  assert.equal(b.e28.join(),'poem1A,poem1B,poem2');
  assert.equal(b.e29.join(),'poem3,poem4,poem5');
  assert.ok(a.poem1A.src===a.poem1B.src&&a.poem1A.id!==a.poem1B.id);
  assert.equal(b.p27.length,3);assert.equal(b.p29[0],'hoChiMinh');
  assert.equal(a.poetry.fields.at(-1).page,39);
  assert.equal(a.argument.fields.at(-1).page,18);
  assert.equal(a.rhetoric.fields.length,28);assert.equal(b.p37[0],b.p40[0]);
  assert.equal(new Set(Object.values(books)).size,169);
});
check('Worksheet keys are local, checked in exact order, and changes of mind are scored only at submission',()=>{
  const {HSCA_WORKSHEETS:{activities:a},HSCA_CLASS_WORK:x}=environment().window;
  const r=x.initial(),f=x.getFields(a.rhetoric,r);
  const first=f[0].key;
  x.choose(r,f[0],first);x.choose(r,f[0],first==='A'?'B':'A');
  x.choose(r,f[1],'A');x.choose(r,f[1],f[1].key);
  x.choose(r,f[25],'Đ',0);
  assert.equal(x.count(f,r).done,2);
  [...f[25].key].forEach((v,i)=>x.choose(r,f[25],v,i));
  assert.equal(x.grade(f[0],r),'');assert.equal(x.count(f,r).lost,0);
  r.done=123;
  x.choose(r,f[0],first);
  const counts=x.count(f,r);
  assert.equal(counts.autoGood,2);assert.equal(counts.tfGood,4);
  assert.equal(counts.gained,1);assert.equal(counts.lost,1);
  assert.equal(x.keyInput('1A 2b 3. C 4-D',4),'ABCD');
  for(const value of ['1A 3B 2C 4D','AB','ABCDE','1A 1B 3C 4D','A B CC x'])assert.equal(x.keyInput(value,4),'');
});
check('Worksheet answers, notes and archived attempts survive backup. Bad answer sheets cannot overwrite data',()=>{
  const f=environment(), x=f.window.HSCA_CLASS_WORK, key='hsca_class_work_v1_th09';
  const r=x.initial();
  r.rows.short1={answer:'Kí ức',flag:true,note:'<căn cứ>'};
  r.rows.essay1={answer:'Lắng nghe',rubric:[true,false,true,false]};
  const payload={current:r,past:[{...r,done:1}]};
  f.storage.setItem(key,JSON.stringify(payload));
  const data=f.window.HSCA_ANALYTICS.buildBackup();
  const fresh=environment();
  fresh.window.HSCA_ANALYTICS.restoreBackup(data);
  assert.equal(fresh.storage.getItem(key),JSON.stringify(payload));
  for(const bad of [{pos:77},{layout:[120000,0,0,0]},{keys:'ABB'},{rows:{short1:{answer:8}}},{rows:{__bad:{answer:'x'}}}]){
    data.data[key]=JSON.stringify({...payload,current:{...r,...bad}});
    assert.throws(()=>fresh.window.HSCA_ANALYTICS.restoreBackup(data));
    assert.equal(fresh.storage.getItem(key),JSON.stringify(payload));
  }
});

check('All 32 sessions have a real video, matching practice, four timed steps and two four-way exit questions',()=>{
  const a=w.HSCA_LEARN,c=w.HSCA_CLASSROOM,db=w.HSCA_WORKSHEETS;
  const all=new Set();
  for(const s of w.HSCA_STUDY_PLAN){
    const g=w.HSCA_LESSON_GUIDES[s.id],p=w.HSCA_CLASSES.plan[s.id];
    assert.ok([...p.core,...p.extra].includes(g.watch));
    assert.notEqual(c.lecture(g.watch).kind,'solution');
    assert.ok(['exam','radar'].includes(g.work)||db.bySession[g.work]||[...p.core,...p.extra].includes(g.work));
    assert.equal(g.steps.length,4);
    const [start,end]=s.time.split(' - ').map(x=>x.split(':').reduce((v,i)=>v*60+Number(i),0));
    assert.equal(g.steps.reduce((sum,[m])=>sum+m,0),end-start,s.id);
    assert.equal(g.questions.length,2);
    assert.ok(a.hub(s.id).includes(c.lecture(g.watch).url.replaceAll('&','&amp;')));
    assert.ok(a.hub(s.id).includes('data-lv="quiz"'));
    for(const [i,q] of g.questions.entries()){
      all.add(q.ask);
      assert.equal(new Set(q.choices).size,4);
      assert.ok(q.choices.every(s=>s&&s.trim()));
      assert.ok(q.why.length>45);
      const positions=new Set();
      for(let round=0;round<4;round++){
        const order=a.order(s.id,i,{round});
        assert.equal([...order].sort().join(''),'0123');
        positions.add(order.indexOf(0));
      }
      assert.equal(positions.size,4);
    }
  }
  assert.equal(all.size,64);
  assert.equal(c.lecture('r33').kind,'solution');
  assert.ok(a.workLink('r33').includes('khác'));
  for(const owner of [...Object.keys(w.HSCA_CLASSES.lessons),...Object.keys(db.bySession)]){
    const s=a.workLink(owner);
    assert.match(s,/data-resource="(cell|video)"/);
    assert.doesNotMatch(s,/undefined|youtube\.com|youtu\.be/);
  }
});
check('Every reading card and checklist has a class link. A personal link never replaces the matching PDF',()=>{
  const a=w.HSCA_LEARN;
  let total=0;
  for(const [i,m] of w.HSCA_READING_MODULES.entries()){
    assert.match(a.moduleBar(i),/Xem bài giảng/);
    for(const [j] of m.theoryCards.entries())assert.match(a.theoryLink(i,j),/data-resource="(video|cell)"/);
    for(const l of m.localLessons)assert.match(a.checkLink(i,l.subTab),/Bài giảng/);
    for(const doc of m.checklist){
      total++;
      const src=a.references[doc.id],html=a.material(doc,false,'https://example.org/my-notes');
      assert.ok(html.includes(w.HSCA_WORKSHEETS.books[src]));
      assert.ok(html.includes('https://example.org/my-notes'));
      assert.match(html,/data-lv="resource"/);
      assert.match(html,/data-resource="(video|cell)"/);
      assert.doesNotMatch(html,/undefined/);
      assert.doesNotMatch(a.material(doc,false,'javascript:void(0)'),/href="javascript/);
    }
  }
  assert.equal(total,28);
});
check('Spaced review uses 1, 3, 7 days. Early practice cannot advance the due date and mistakes restart it',()=>{
  const a=w.HSCA_LEARN,q=a.freshQuiz();
  assert.ok(!a.grade(q,100));
  const pass=(day,good=true)=>{q.submitted=0;q.answers=[0,good?0:1];q.first=[0,1];assert.ok(a.grade(q,day));assert.ok(!a.grade(q,day));};
  pass(100);assert.equal(q.next,101);
  pass(100);assert.equal(q.next,101);
  pass(101);assert.equal(q.next,104);
  pass(104);assert.equal(q.next,111);
  pass(111);assert.equal(q.next,0);assert.equal(q.level,4);
  pass(112,false);assert.equal(q.next,113);assert.equal(q.level,0);
  pass(113);assert.equal(q.next,114);
});
check('A manual video mark, notes and switched choices survive backup, with no Google account information',()=>{
  const f=environment(),a=f.window.HSCA_LEARN,api=f.window.HSCA_ANALYTICS;
  const quiz=a.freshQuiz();quiz.first=[0,1];quiz.answers=[1,0];a.grade(quiz,100);
  const record={lessons:{p24:{done:false,time:'12:45',touched:1234,note:'Căn cứ'}},sessions:{B04:{steps:[true,false,false,true],quiz}}};
  const k='hsca_lesson_hub_v1';
  assert.ok(a.validate(record));
  f.storage.setItem(k,JSON.stringify(record));
  const backup=api.buildBackup();f.storage.removeItem(k);api.restoreBackup(backup);
  assert.equal(f.storage.getItem(k),JSON.stringify(record));
  assert.match(a.queue(),/12:45/);assert.match(a.queue(),/Ôn buổi 04/);
  assert.match(a.report(),/Đúng → sai/);assert.match(a.report(),/Sai → đúng/);
  assert.doesNotMatch(backup.data[k],/authuser|drive.google|docs.google/);
  for(const bad of ['5:88','1:01:90','time']){
    record.lessons.p24.time=bad;
    backup.data[k]=JSON.stringify(record);
    assert.throws(()=>api.restoreBackup(backup));
  }
  assert.equal(JSON.parse(f.storage.getItem(k)).lessons.p24.time,'12:45');
});
check('One shared classroom paper counts once and prioritises right-to-wrong decisions',()=>{
  const f=environment(),api=f.window.HSCA_CLASS_WORK;
  const paper=f.window.HSCA_WORKSHEETS.activities.rhetoric,r=api.initial(),fields=api.getFields(paper,r);
  for(const [i,field] of fields.slice(0,2).entries()){
    const wrong=field.key==='A'?'C':'A';
    api.choose(r,field,i===0?wrong:field.key);
    api.choose(r,field,i===0?field.key:wrong);
  }
  r.done=12345;
  f.storage.setItem('hsca_class_work_v1_rhetoric',JSON.stringify({current:r,past:[]}));
  assert.equal(api.changes().length,2);
  assert.equal(api.revisit(['p37','p38']).i,1);
  assert.equal(api.revisit(['p38','p37']).owner,'p38');
  assert.match(f.window.HSCA_LEARN.report(),/Đúng → sai · 1 câu/);
});


check('The public app contains no class notes and accepts only matching local study packs',()=>{
  const {HSCA_TIMELINE:clock,HSCA_CLIPS:d,HSCA_CLASSES:catalog,HSCA_LESSON_GUIDES:guides}=w;
  const clipsKey='van-hsca-lecture-index-v1';
  assert.equal(clock.allClips.length,0);
  assert.equal(Object.keys(d.removed).length,10);
  assert.equal(Object.keys(d.pending).length,3);
  const ids=Object.keys(catalog.lessons).filter(id=>!d.removed[id]&&!d.pending[id]&&id!=='r33');
  assert.equal(ids.length,100);
  const selectors=[...Object.keys(catalog.plan),'Q12','Q13','Q14','Q18','logic'];
  const pack={
    format:'van-hsca-moc/1',
    lessons:Object.fromEntries(ids.map(id=>[id,['Example '+id,['k','0:02','Sample text'],['m','0:32','More text']]])),
    picks:Object.fromEntries(selectors.map(id=>[id,(guides[id]?.watch||ids[0])+'.1'])),
    checks:Object.fromEntries(ids.concat(Object.keys(d.pending)).filter(id=>w.HSCA_CLASSROOM.lecture(id).kind==='cell').map((id,i)=>[id,i]))
  };
  const raw=JSON.stringify(pack);
  const f=environment({[clipsKey]:raw}), api=f.window.HSCA_TIMELINE, store=f.window.HSCA_CLIP_STORE;
  assert.equal(api.allClips.length,ids.length*2);
  assert.equal(store.saved(),true);
  assert.doesNotMatch(JSON.stringify(f.window.HSCA_ANALYTICS.buildBackup()),/Sample text|van-hsca-lecture/);
  for(const key of selectors)assert.equal(api.selection(key).length,1);
  for(const id of Object.keys(catalog.plan)){
    assert.ok(w.HSCA_LEARN.hub(id).includes('data-clips="'+id+'"'));
    assert.ok(f.window.HSCA_LEARN.hub(id).includes('data-clips="'+id+'"'));
    assert.ok(ids.includes(guides[id].watch));
  }
  for(const alt of Object.values({...d.pending,...d.removed}))assert.ok(ids.includes(alt));
  for(const bad of ['{','{}',raw.replace('0:02','0:80'),raw.replace('0:32','0:02'),raw.replace('Sample text','<img>'),
      raw.replace('moc/1','moc/3'),raw.replace('.1"', '.7"'),raw.replace('"p8":','"__proto__":')]){
    assert.throws(()=>store.install(bad,true));
    assert.equal(f.storage.getItem(clipsKey),raw);
  }
  store.clear();
  assert.equal(f.storage.getItem(clipsKey),null);
  store.install(raw,false);
  assert.equal(store.saved(),false);
  assert.equal(f.storage.getItem(clipsKey),null);
  assert.equal(environment({[clipsKey]:'{'}).window.HSCA_TIMELINE.allClips.length,0);
  for(const id of ids){
    const target=api.timeTarget(id,'0:32'),u=new URL(target.url);
    if(target.ready){
      assert.equal(u.hostname,'drive.google.com');assert.equal(u.searchParams.get('t'),'32s');
    }else{
      assert.equal(u.hostname,'docs.google.com');
      assert.ok(u.hash.endsWith('&range=D'+catalog.lessons[id].row));
    }
  }
});
check('Marks survive backup and resume at the original Drive position without saving a pasted link',()=>{
  const f=environment({'van-google-position-v1':'1'}),{HSCA_LEARN:h,HSCA_TIMELINE:t,HSCA_CLIPS:d,HSCA_ANALYTICS:analytics}=f.window;
  assert.ok(h.setMarkTime('p8','1:02:03'));
  assert.equal(h.markTime('p8'),'1:02:03');
  const url=new URL(h.queue().match(/href="(https[^"]+)"/)[1].replaceAll('&amp;','&'));
  assert.equal(url.searchParams.get('authuser'),'1');
  assert.equal(url.searchParams.get('t'),'3723s');
  assert.equal(h.setMarkTime('p8','1:68:80'),false);
  const sample='TESTvideo01';
  let hash=0;
  for(const c of sample)hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  d.checks.e27=hash%65536;
  const u='https:'+'//youtu.be/'+sample+'?t=23s&si=temp';
  assert.ok(t.youtube('e27',u).endsWith('/watch?v='+sample));
  assert.equal(t.youtube('p8',u),null);
  for(const bad of [u.replace('youtu.be','youtu.be.example.org'),u.replace('https:','data:'),u.replace('TEST','FAKE')])assert.equal(t.youtube('e27',bad),null);
  assert.doesNotMatch(JSON.stringify(analytics.buildBackup()),/TESTvideo01|youtu\.be|van-google-position/);
  assert.equal(environment(Object.fromEntries(f.storage.values)).window.HSCA_LEARN.markTime('p8'),'1:02:03');
});

console.log('\n' + checks + ' regression checks passed.');
