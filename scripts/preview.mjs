import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const STATIC_DIR = path.join(ROOT, '.vercel', 'output', 'static');
const SERVER_ENTRY = path.join(
  ROOT,
  '.vercel',
  'output',
  'functions',
  '_render.func',
  '.vercel',
  'output',
  'server',
  'entry.mjs',
);
const PORT = Number(process.env.PORT || 4321);
const HOST = process.env.HOST || '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
};

if (!fs.existsSync(STATIC_DIR) || !fs.existsSync(SERVER_ENTRY)) {
  console.error('Missing build output. Run "pnpm build" before "pnpm preview".');
  process.exit(1);
}

const serverMod = await import(pathToFileURL(SERVER_ENTRY).href);
const handler = serverMod?.default;
if (!handler || typeof handler.fetch !== 'function') {
  console.error('Invalid Vercel server entrypoint:', SERVER_ENTRY);
  process.exit(1);
}

function resolveStaticFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const candidates = [];
  if (decoded === '/' || decoded === '') {
    candidates.push('index.html');
  } else {
    const clean = decoded.replace(/^\/+|\/+$/g, '');
    candidates.push(clean, `${clean}.html`, path.join(clean, 'index.html'));
  }

  for (const rel of candidates) {
    const full = path.resolve(STATIC_DIR, rel);
    if (!full.startsWith(STATIC_DIR + path.sep) && full !== STATIC_DIR) continue;
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const hostHeader = req.headers.host || `${HOST}:${PORT}`;
  const url = new URL(req.url || '/', `http://${hostHeader}`);

  try {
    const staticFile = resolveStaticFile(url.pathname);
    if (staticFile) {
      const ext = path.extname(staticFile).toLowerCase();
      const mime = MIME_TYPES[ext] || 'application/octet-stream';
      const headers = { 'Content-Type': mime };
      if (url.pathname.startsWith('/_astro/')) {
        headers['Cache-Control'] = 'public, max-age=31536000, immutable';
      }
      res.writeHead(200, headers);
      fs.createReadStream(staticFile).pipe(res);
      return;
    }

    // Forward dynamic/API routes to the built Astro SSR fetch handler
    const chunks = [];
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      for await (const chunk of req) chunks.push(chunk);
    }

    const request = new Request(url.toString(), {
      method: req.method,
      headers: req.headers,
      ...(chunks.length > 0 ? { body: Buffer.concat(chunks) } : {}),
    });

    const response = await handler.fetch(request);
    if (response.status === 404 && !url.pathname.startsWith('/api/')) {
      const notFoundHtml = path.join(STATIC_DIR, '404.html');
      if (fs.existsSync(notFoundHtml)) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(notFoundHtml).pipe(res);
        return;
      }
    }

    const outHeaders = {};
    response.headers.forEach((v, k) => {
      outHeaders[k] = v;
    });
    res.writeHead(response.status, outHeaders);
    const buf = Buffer.from(await response.arrayBuffer());
    res.end(buf);
  } catch (err) {
    console.error('[preview] Request error:', err);
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal Preview Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Preview server ready at http://${HOST}:${PORT}\n`);
});
