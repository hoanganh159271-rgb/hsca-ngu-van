/* node --test tests/class-practice.cjs */
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const noop = () => {};
const window = { addEventListener: noop, HSCA_TUTOR: { escape: String } };
const document = { addEventListener: noop, getElementById: () => ({ addEventListener: noop }) };
const ctx = vm.createContext({window, document});
for (const file of ['data/classes.js','data/tests.js','data/class-links.js','data/class-practice.js','js/class-practice.js']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), ctx, {filename:file});
}
const {books, activities, byLesson, bySession, forLesson} = window.HSCA_WORKSHEETS;
const work = window.HSCA_CLASS_WORK;

test('Every lesson and writing session has reachable exercises and valid document links', () => {
  const lessons = Object.keys(window.HSCA_CLASSES.lessons);
  assert.deepEqual(Object.keys(byLesson).sort(), lessons.sort());
  const referenced = new Set();
  const exercises = new Set();
  for (const [owner,ids] of Object.entries({...byLesson,...bySession})) {
    assert.ok(ids.length > 0 && ids.length === new Set(ids).size,owner);
    for (const id of ids) {
      exercises.add(id);
      const a = forLesson(owner,id);
      assert.ok(a.fields.length && (a.src || a.folder || a.bank),id);
      for (const source of [a.src,a.answer,...(a.refs || []).map(f=>f.src)].filter(Boolean)) {
        assert.match(books[source] || '',/^[\w-]{20,88}$/,source);
        referenced.add(books[source]);
      }
      assert.equal(new Set(work.getFields(a,work.initial()).map(f=>f.id)).size,a.fields.length,id);
      for (const f of a.fields) {
        if (f.page) assert.ok(Number.isInteger(f.page) && f.page > 0);
        if (f.key) assert.match(f.key,f.mode === 'tf'?/^[ĐS]{4}$/:/^[ABCD]$/);
      }
    }
  }
  assert.deepEqual(exercises,new Set(Object.keys(activities)));
  assert.deepEqual(referenced,new Set(Object.values(books)));
  for (let i=16;i<=27;i++) assert.ok(bySession['B'+i].includes('write'+i));
});

test('Repeated tasks share an answer record and use the local handout for each class', () => {
  assert.equal(forLesson('p9','poetry').src,'p9-0');
  assert.equal(forLesson('p12','poetry').id,forLesson('p8','poetry').id);
  assert.equal(forLesson('p16','th05').answer,'p16-2');
  assert.equal(forLesson('p23','argument').src,'p23-3');
  assert.equal(forLesson('p25','argument').src,'p25-0');
  assert.equal(forLesson('p25','information').src,'p25-1');
  assert.equal(forLesson('p32','word').src,'p31-0');
  assert.equal(activities.th09.fields.length,6);
  assert.equal(activities.argument.fields.length,25);
  assert.equal(byLesson.p24[0],'th09');
  assert.equal(activities.t22.src,'t22-2');
  for (const id of ['t11','t29','t31']) assert.ok(activities[id].adjust && activities[id].fields.every(f=>!f.key));
});

test('First picks, changes in both directions, true/false items and final lock', () => {
  const r = work.initial();
  const fields = work.getFields(activities.rhetoric,r);
  const [a,b] = fields;
  const other = f => f.key === 'A'?'B':'A';
  work.choose(r,a,a.key);
  work.choose(r,a,other(a));
  work.choose(r,b,other(b));
  work.choose(r,b,b.key);
  const tf = fields.find(f=>f.mode==='tf');
  [...tf.key].slice(0,3).forEach((v,i)=>work.choose(r,tf,v,i));
  assert.equal(work.count(fields,r).done,2);
  work.choose(r,tf,tf.key[3],3);
  assert.equal(work.grade(a,r),'');
  assert.equal(work.grade(b,r),'');
  r.done = 1;
  work.choose(r,a,a.key);
  const c = work.count(fields,r);
  assert.equal(c.done,3);
  assert.equal(c.autoGood,2);
  assert.equal(c.lost,1);
  assert.equal(c.gained,1);
  assert.equal(c.tfGood,4);
  assert.equal(work.grade(a,r),'again');
  assert.equal(work.grade(b,r),'ok');
});

test('Manual keys require order and length. Bad imports cannot replace a draft', () => {
  assert.equal(work.keyInput('1A 2.B 3-C 4D',4),'ABCD');
  assert.equal(work.keyInput('1A 3B 2C 4D',4),'');
  assert.equal(work.keyInput('ABC',4),'');
  assert.equal(work.keyInput('ABCD?',4),'');
  const current = work.initial();
  const validate = () => work.validate('hsca_class_work_v1_t31',{current,past:[]});
  current.layout = [2,1,3,1];
  current.rows.mc1 = {answer:'D',first:'B'};
  assert.ok(validate());
  current.rows.mc1.answer = 'AB';
  assert.ok(!validate());
  current.rows.mc1.answer = 'A';
  current.layout = [0,0,0,0];
  assert.ok(!validate());
});