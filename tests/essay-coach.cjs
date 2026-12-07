const assert = require('node:assert/strict');
const { once } = require('node:events');
const http = require('node:http');
const { test } = require('node:test');
const { createServer } = require('../server.cjs');

const origin = 'http://hsca.test';
const payload = { mode: 'grade', slot: 'c1', prompt: 'Nêu suy nghĩ về lòng biết ơn.', reference: '', draft: 'Lòng biết ơn giúp ta trân trọng những điều đã nhận.' };

async function start(t, options) {
  const server = createServer({ origin, ...options });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  return function request(path, body, headers = {}) {
    return new Promise((resolve, reject) => {
      const req = http.request(base + path, {
        method: body === undefined ? 'GET' : 'POST',
        headers: { Host: 'hsca.test', Origin: origin, 'Content-Type': 'application/json', ...headers }
      }, async (res) => {
        try {
          const chunks = [];
          for await (const chunk of res) chunks.push(chunk);
          resolve(new Response(Buffer.concat(chunks), { status: res.statusCode, headers: res.headers }));
        } catch (error) {
          reject(error);
        }
      });
      req.on('error', reject);
      req.end(body === undefined ? undefined : JSON.stringify(body));
    });
  };
}

function modelResponse(result) {
  return Response.json({ candidates: [{ finishReason: 'STOP', content: { parts: [
    { text: 'internal draft', thought: true }, { text: JSON.stringify(result) }
  ] } }] });
}

test('serves the private UI and reports missing configuration without sending anything', async (t) => {
  const request = await start(t, { callGemini: () => assert.fail('Must not call Gemini without a key') });
  assert.match(await (await request('/')).text(), /data-gemini="missing-key"/);
  assert.equal((await request('/api/essay-coach', payload)).status, 503);
  assert.equal((await request('/server.cjs')).status, 404);
  assert.match((await request('/assets/fonts/literata.woff2')).headers.get('content-type'), /woff2/);
});

test('calls Gemini 4 Hydrogen and computes totals using the current rubric for both questions', async (t) => {
  const key = 'test-key-that-must-not-appear-in-html';
  const request = await start(t, { apiKey: key, callGemini: (url, options) => {
    assert.match(url, /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/gemini-4-hydrogen:generateContent$/);
    assert.equal(options.headers['x-goog-api-key'], key);
    assert.equal(options.redirect, 'error');
    const body = JSON.parse(options.body);
    assert.equal(body.generationConfig.responseMimeType, 'application/json');
    const prompt = JSON.parse(body.contents[0].parts[0].text);
    assert.equal(prompt.bản_nháp, payload.draft);
    return modelResponse({ total: 99, summary: 'Bài có hướng triển khai.', steps: ['Giải thích thêm.', 'Thêm dẫn chứng.'],
      excerpt: prompt.tiêu_chí.length === 5 ? 'giúp ta trân trọng' : 'Một đoạn tự tạo không có trong bản nháp.',
      criteria: prompt.tiêu_chí.map((item) => ({ id: item.id, score: item.maxScore, feedback: item.desc })).reverse() });
  } });
  const html = await (await request('/')).text();
  assert.match(html, /data-gemini="ready"/);
  assert.ok(!html.includes(key));
  for (const [slot, max] of [['c1', 2], ['c2', 4]]) {
    const response = await request('/api/essay-coach', { ...payload, slot });
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.total, max);
    assert.equal(result.maxScore, max);
    assert.equal(result.criteria.length, slot === 'c1' ? 5 : 6);
    assert.equal(result.excerpt, slot === 'c1' ? 'giúp ta trân trọng' : '');
  }
});

test('hints work before writing and invalid requests never reach Google', async (t) => {
  let calls = 0;
  const request = await start(t, { apiKey: 'test-key', callGemini: (_url, options) => {
    calls++;
    const body = JSON.parse(options.body);
    assert.ok(!('criteria' in body.generationConfig.responseJsonSchema.properties));
    return modelResponse({ summary: 'Giải thích giá trị của lòng biết ơn.', steps: ['Em hiểu thế nào?', 'Dẫn chứng nào phù hợp?', 'Em sẽ lập luận ra sao?'] });
  } });
  assert.equal((await request('/api/essay-coach', payload, { Origin: 'https://another.test' })).status, 403);
  assert.equal((await request('/api/essay-coach', { ...payload, draft: '' })).status, 400);
  assert.equal((await request('/api/essay-coach', { ...payload, slot: 'c3' })).status, 400);
  const response = await request('/api/essay-coach', { ...payload, mode: 'hint', draft: '' });
  assert.equal(response.status, 200);
  const hint = await response.json();
  assert.equal(hint.steps.length, 3);
  assert.ok(!('total' in hint));
  assert.equal(calls, 1);
});

test('rejects scores above criterion limits and reports upstream quota or availability errors', async (t) => {
  const failures = [429, 503];
  let first = true;
  const request = await start(t, { apiKey: 'test-key', callGemini: (_url, options) => {
    if (!first) return new Response(null, { status: failures.shift() });
    first = false;
    const data = JSON.parse(JSON.parse(options.body).contents[0].parts[0].text);
    return modelResponse({ summary: 'Nhận xét.', steps: ['Sửa luận đề.', 'Thêm dẫn chứng.'],
      criteria: data.tiêu_chí.map((item) => ({ id: item.id, score: item.maxScore + 0.25, feedback: 'Góp ý.' })) });
  } });
  assert.equal((await request('/api/essay-coach', payload)).status, 502);
  assert.equal((await request('/api/essay-coach', payload)).status, 429);
  assert.equal((await request('/api/essay-coach', payload)).status, 503);
});
