#!/usr/bin/env node
/**
 * Tiny server for the exported site in ./out, plus the guestbook API.
 * Usage: npm run build && npm start   (or PORT=5000 npm start)
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleGuestbook } from './guestbook.mjs';

const root = resolve(fileURLToPath(new URL('../out', import.meta.url)));
const port = Number(process.env.PORT || 4173);
// Hosting platforms set PORT and need the server reachable from outside the container.
const host = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
};

if (!existsSync(root)) {
  console.error('No ./out directory found. Run "npm run build" first.');
  process.exit(1);
}

function resolveRequest(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (path.includes('\0')) return null;

  const relative = normalize(path).replace(/^([/\\])+/, '');
  let target = resolve(root, relative);
  if (target !== root && !target.startsWith(root + sep)) return null;

  if (existsSync(target) && statSync(target).isDirectory()) {
    target = join(target, 'index.html');
  } else if (!extname(target) && existsSync(`${target}.html`)) {
    target = `${target}.html`;
  }
  return existsSync(target) && statSync(target).isFile() ? target : null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  if (url.pathname === '/api/guestbook' || url.pathname === '/api/guestbook/') {
    void handleGuestbook(req, res);
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const file = resolveRequest(url.pathname);

  if (!file) {
    const notFound = resolve(root, '404.html');
    if (existsSync(notFound)) {
      res.writeHead(404, { 'Content-Type': types['.html'], 'Cache-Control': 'no-cache' });
      if (req.method === 'HEAD') res.end();
      else createReadStream(notFound).pipe(res);
    } else {
      res.writeHead(404, { 'Content-Type': types['.txt'] });
      res.end('Not Found');
    }
    return;
  }

  const ext = extname(file).toLowerCase();
  // Next.js puts content-hashed build assets here, so they never change under the same URL.
  const immutable = file.startsWith(join(root, '_next', 'static') + sep);
  res.writeHead(200, {
    'Content-Type': types[ext] || 'application/octet-stream',
    'Content-Length': statSync(file).size,
    'Cache-Control': immutable ? 'public, max-age=31536000, immutable' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  });
  if (req.method === 'HEAD') res.end();
  else createReadStream(file).pipe(res);
});

server.listen(port, host, () => {
  console.log(`Portfolio preview running at http://${host}:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
