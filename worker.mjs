import gemini from './gemini-coach.cjs';

const LIMIT = 128 * 1024;

async function readInput(request) {
  if (!request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > LIMIT) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

async function matchesCode(authorization, code) {
  if (!authorization?.startsWith('Bearer ') || authorization.length !== code.length + 7) return false;
  const encode = new TextEncoder();
  const [received, expected] = await Promise.all([authorization.slice(7), code].map((value) =>
    crypto.subtle.digest('SHA-256', encode.encode(value)).then((digest) => new Uint8Array(digest))));
  let different = 0;
  for (let index = 0; index < expected.length; index++) different |= received[index] ^ expected[index];
  return different === 0;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const allowed = Boolean(origin && origin === env.HSCA_WEB_ORIGIN);
    const headers = { 'Cache-Control': 'no-store', 'Vary': 'Origin', 'X-Content-Type-Options': 'nosniff' };
    if (allowed) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (status, body) => Response.json(body, { status, headers });

    if (new URL(request.url).pathname !== '/api/essay-coach') return reply(404, { error: 'Không tìm thấy địa chỉ API.' });
    if (!allowed) return reply(403, { error: 'Yêu cầu cần gửi từ trang Phòng viết.' });
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: {
        ...headers, 'Access-Control-Allow-Methods': 'POST',
        'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '600'
      } });
    }
    if (request.method !== 'POST') return reply(405, { error: 'Yêu cầu này cần dùng POST.' });
    if (!env.GEMINI_API_KEY || (env.HSCA_ACCESS_CODE?.length || 0) < 32) {
      return reply(503, { error: 'Gemini online chưa được cấu hình.' });
    }
    if (!(await matchesCode(request.headers.get('Authorization'), env.HSCA_ACCESS_CODE))) {
      return reply(401, { error: 'Mã truy cập Gemini chưa đúng. Hãy nhập lại mã.' });
    }
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '')) {
      return reply(415, { error: 'Dữ liệu gửi phải có định dạng JSON.' });
    }

    const result = await gemini.requestCoach(await readInput(request), { apiKey: env.GEMINI_API_KEY });
    return reply(result.status, result.body);
  }
};
