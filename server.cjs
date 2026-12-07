const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const { requestCoach } = require('./gemini-coach.cjs');

const LIMIT = 128 * 1024;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.png': 'image/png', '.txt': 'text/plain; charset=utf-8'
};

function reply(response, status, body) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(body));
}

async function readInput(request) {
  const chunks = [];
  let length = 0;
  for await (const chunk of request) {
    length += chunk.length;
    if (length <= LIMIT) chunks.push(chunk);
  }
  if (length > LIMIT) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

function createServer({ origin, apiKey, callGemini = fetch }) {
  const allowedHost = new URL(origin).host;
  let busy = false;

  async function coach(request, response) {
    if (request.method !== 'POST') return reply(response, 405, { error: 'Yêu cầu này cần dùng POST.' });
    if (request.headers.origin !== origin) return reply(response, 403, { error: 'Yêu cầu cần gửi từ trang Phòng viết.' });
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers['content-type'] || '')) {
      return reply(response, 415, { error: 'Dữ liệu gửi phải có định dạng JSON.' });
    }
    if (!apiKey) return reply(response, 503, { error: 'Máy chủ chưa cấu hình GEMINI_API_KEY.' });

    const payload = await readInput(request);
    if (busy) return reply(response, 429, { error: 'Gemini đang xử lý yêu cầu trước. Bạn thử lại sau nhé.' });
    busy = true;
    try {
      const result = await requestCoach(payload, { apiKey, callGemini });
      return reply(response, result.status, result.body);
    } finally {
      busy = false;
    }
  }

  async function route(request, response) {
    if (request.headers.host !== allowedHost) return reply(response, 403, { error: 'Địa chỉ máy chủ không hợp lệ.' });
    const pathname = new URL(request.url, origin).pathname;
    if (pathname === '/api/essay-coach') return coach(request, response);
    if (request.method !== 'GET' && request.method !== 'HEAD') return reply(response, 405, { error: 'Phương thức không hợp lệ.' });

    const isPage = pathname === '/' || pathname === '/index.html';
    const isAsset = /^\/(?:assets|css|data|js)\/(?:[\w-]+\/)*[\w-][\w.-]*$/.test(pathname);
    const file = isPage ? 'index.html' : pathname.slice(1);
    const type = MIME[path.extname(file)];
    if (!(isPage || isAsset) || !type) return reply(response, 404, { error: 'Không tìm thấy tệp.' });

    const asset = await fs.readFile(path.join(__dirname, file));
    const content = isPage ? asset.toString('utf8').replace('<html lang="vi">', '<html lang="vi" data-gemini="' + (apiKey ? 'ready' : 'missing-key') + '">') : asset;
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : content);
  }

  return http.createServer({ requestTimeout: 20000 }, (request, response) => {
    route(request, response).catch((error) => {
      if (response.destroyed) return;
      const missing = error.code === 'ENOENT' || error.code === 'EISDIR';
      reply(response, missing ? 404 : 500, { error: missing ? 'Không tìm thấy tệp.' : 'Máy chủ chưa xử lý được yêu cầu.' });
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.HSCA_PORT || 8787);
  const localOrigin = 'http://127.0.0.1:' + port;
  const origin = process.env.HSCA_ORIGIN || localOrigin;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  createServer({ origin, apiKey }).listen(port, '127.0.0.1', () => {
    console.log(`H-SCA đang chạy tại ${origin}${apiKey ? '' : ' (chưa cấu hình GEMINI_API_KEY)'}`);
  });
}

module.exports = { createServer };
