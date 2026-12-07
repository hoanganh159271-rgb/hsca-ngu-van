/* Run with node --test tests/today-review.cjs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const logKey = 'hsca_error_log_v1';

function entry(key, status = 'active') {
  return {
    key, status, sourceLabel: key, prompt: 'Chọn cách hiểu đúng.',
    options: { A: 'Đáp án đúng', B: 'Nhiễu 1', C: 'Nhiễu 2', D: 'Nhiễu 3' },
    answer: 'A', wrongCount: 1, consecutiveCorrect: status === 'resolved' ? 2 : 0
  };
}

function setup(seed = {}, seenQuestions = new Set()) {
  let time = new Date(2026, 11, 7, 12).getTime();
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [time])); }
    static now() { return time; }
  }
  const storage = new Map([[logKey, JSON.stringify(seed)]]);
  const localStorage = {
    get length() { return storage.size; },
    key: i => [...storage.keys()][i],
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, value)
  };
  const listeners = {};
  const radar = { innerHTML: '', addEventListener: (name, handler) => { listeners[name] = handler; } };
  const window = {
    addEventListener() {},
    HSCA_READING_PACKS: { hasSeenQuestion: id => seenQuestions.has(id), validateStore: value => 'seen' in value },
    HSCA_ESSAY_REVISIONS: { validateStore: value => 'versions' in value }
  };
  const ctx = vm.createContext({
    window, localStorage, Date: Clock,
    document: { getElementById: id => id === 'radar-root' ? radar : null }
  });
  for (const file of ['data/essay-library.js', 'data/micro-practice.js', 'js/analytics.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), ctx, { filename: file });
  }
  const api = window.HSCA_ANALYTICS;
  const click = (action, opt) => listeners.click({
    target: { closest: () => ({ getAttribute: attr => attr === 'data-action' ? action : opt }) }
  });
  const advance = days => {
    const date = new Date(time);
    date.setDate(date.getDate() + days);
    time = date.getTime();
    api.renderAnalyticsView();
  };
  const grade = (opt = 'A') => {
    click('start-today-review');
    click('pick-error-quiz-opt', opt);
    click('next-error-quiz');
    click('close-error-quiz');
  };
  api.renderAnalyticsView();
  return { api, radar, window, click, advance, grade };
}

test('a legacy active error follows the 1, 3, and 7 day schedule without same-day advances', () => {
  const key = 'exam:test:q1';
  const env = setup({ [key]: entry(key), other: entry('other', 'resolved') });
  const state = () => env.api.getErrorLog()[key].review;
  assert.match(env.radar.innerHTML, /1 câu trong Sổ lỗi sai đến hạn/);
  for (const [days, date, stage] of [[1, '2026-12-08', 1], [3, '2026-12-11', 2], [7, '2026-12-18', 3]]) {
    env.grade();
    assert.equal(state().stage, stage);
    assert.equal(state().due, date);
    assert.doesNotMatch(env.radar.innerHTML, /data-action="start-today-review"/);
    env.grade();
    assert.equal(state().stage, stage);
    env.advance(days);
  }
  env.grade();
  assert.equal(state().stage, 4);
  assert.equal(state().due, null);
  assert.doesNotMatch(env.radar.innerHTML, /data-action="start-today-review"/);
  const restored = setup();
  restored.api.restoreBackup(env.api.buildBackup());
  assert.equal(restored.api.getErrorLog()[key].review.stage, 4);
});

test('a daily quiz starts at most five original questions and a wrong answer resets the interval', () => {
  const keys = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
  const env = setup(Object.fromEntries(keys.map(key => [key, entry(key)])));
  assert.match(env.radar.innerHTML, /6 câu trong Sổ lỗi sai đến hạn/);
  env.click('start-today-review');
  assert.match(env.radar.innerHTML, /Ôn hôm nay · Câu 1\/5/);
  env.click('pick-error-quiz-opt', 'B');
  env.click('close-error-quiz');
  assert.equal(env.api.getErrorLog().first.review.due, '2026-12-08');
  assert.equal(env.api.getErrorLog().first.review.stage, 0);
  assert.match(env.radar.innerHTML, /5 câu trong Sổ lỗi sai đến hạn/);
});

test('an unseen same-skill question counts with the original and is kept out of the next transfer', () => {
  const key = 'exam:hsca-2025-minh-hoa:q16';
  const env = setup({ [key]: entry(key) });
  const transfers = env.window.HSCA_MICRO_PRACTICE.flatMap(pack => pack.questions).filter(q => q.baselineId === 16);
  const missed = ['A', 'B', 'C', 'D'].find(opt => opt !== transfers[0].answer);
  env.click('start-today-review');
  env.click('pick-error-quiz-opt', 'A');
  assert.match(env.radar.innerHTML, /Làm tiếp câu cùng kỹ năng/);
  env.click('next-error-quiz');
  assert.match(env.radar.innerHTML, /Cùng kỹ năng, ngữ liệu mới/);
  assert.ok(env.radar.innerHTML.includes(transfers[0].prompt));
  env.click('pick-error-quiz-opt', missed);
  env.click('close-error-quiz');
  const firstReview = env.api.getErrorLog()[key].review;
  assert.equal(firstReview.stage, 0);
  assert.equal(firstReview.due, '2026-12-08');
  assert.equal(firstReview.seenTransfers[0], transfers[0].id);
  env.advance(1);
  env.click('start-today-review');
  env.click('pick-error-quiz-opt', 'A');
  env.click('next-error-quiz');
  assert.ok(!env.radar.innerHTML.includes(transfers[0].prompt));
});

test('already seen mini-pack questions stay out of daily transfer and use independent error keys', () => {
  const key = 'exam:hsca-2025-minh-hoa:q9';
  const seen = new Set();
  const env = setup({ [key]: entry(key) }, seen);
  const choices = env.window.HSCA_MICRO_PRACTICE.flatMap(pack => pack.questions).filter(q => q.baselineId === 9);
  choices.forEach(question => seen.add(question.id));
  env.click('start-today-review');
  env.click('pick-error-quiz-opt', 'A');
  assert.doesNotMatch(env.radar.innerHTML, /Làm tiếp câu cùng kỹ năng/);
  assert.equal(env.api.getErrorLog()[key].review.stage, 1);

  const mod = {
    id: 'cd2-nghi-luan', practiceLogId: 'micro-example', code: 'Luyện đọc',
    practice: { passages: [], questions: [{ ...entry(''), id: choices[0].id, baselineId: 9 }] }
  };
  env.api.syncPracticeResults(mod, { [choices[0].id]: 'B' });
  assert.equal(env.api.getErrorLog()['study:micro-example:q' + choices[0].id].baselineId, 9);
  assert.equal(env.api.getErrorLog()['study:cd2-nghi-luan:q' + choices[0].id], undefined);
});
