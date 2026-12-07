import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker from '../worker.mjs';

const origin = 'https://hoanganh159271-rgb.github.io';
const env = {
  HSCA_WEB_ORIGIN: origin,
  HSCA_ACCESS_CODE: 'mock-access-code-for-verifying-only-123456',
  GEMINI_API_KEY: 'mock-google-key'
};
const hint = { mode: 'hint', slot: 'c1', prompt: 'Nêu suy nghĩ về lòng biết ơn.', reference: '', draft: '' };

function request(headers = {}, method = 'POST') {
  return new Request('https://example.workers.dev/api/essay-coach', {
    method,
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
    body: method === 'POST' ? JSON.stringify(hint) : undefined
  });
}

test('online Gemini supports preflight and blocks other origins and unauthorized callers', async () => {
  const preflight = await worker.fetch(request({}, 'OPTIONS'), env);
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('Access-Control-Allow-Origin'), origin);
  assert.match(preflight.headers.get('Access-Control-Allow-Headers'), /Authorization/);

  const blocked = await worker.fetch(request({ Origin: 'https://elsewhere.example' }), env);
  assert.equal(blocked.status, 403);
  assert.equal(blocked.headers.get('Access-Control-Allow-Origin'), null);
  assert.equal((await worker.fetch(request(), env)).status, 401);
  const wrongCode = 'x' + env.HSCA_ACCESS_CODE.slice(1);
  assert.equal((await worker.fetch(request({ Authorization: `Bearer ${wrongCode}` }), env)).status, 401);
  assert.equal((await worker.fetch(request(), { ...env, GEMINI_API_KEY: '' })).status, 503);
});

test('an authorized caller reaches Gemini and receives only the validated result', async (t) => {
  const steps = ['Em hiểu thế nào?', 'Em có dẫn chứng nào?', 'Em sẽ triển khai ra sao?'];
  const mocked = t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.match(url, /gemini-4-hydrogen:generateContent$/);
    assert.equal(options.headers['x-goog-api-key'], env.GEMINI_API_KEY);
    return Response.json({ candidates: [{ finishReason: 'STOP', content: { parts: [{
      text: JSON.stringify({ summary: 'Hãy giải thích lòng biết ơn.', steps })
    }] } }] });
  });
  const response = await worker.fetch(request({ Authorization: `Bearer ${env.HSCA_ACCESS_CODE}` }), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
  assert.deepEqual((await response.json()).steps, steps);
  assert.equal(mocked.mock.callCount(), 1);
});
