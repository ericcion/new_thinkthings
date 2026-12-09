#!/usr/bin/env node
/* Serves dist/ as it was built, for a last look before publishing.

   npm run preview            http://localhost:4321/
   npm run preview -- 5000    another port

   A build made with SITE_BASE=/something is served under that sub-path when the same variable is set here. */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const base = (process.env.SITE_BASE || '').replace(/\/+$/, '');
const port = Number(process.argv[2]) || 4321;

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const file = (path) => (existsSync(path) && statSync(path).isFile() ? path : null);

createServer((request, response) => {
  let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  if (base) {
    if (path !== base && !path.startsWith(`${base}/`)) {
      response.writeHead(302, { Location: `${base}/` }).end();
      return;
    }
    path = path.slice(base.length) || '/';
  }
  const target = normalize(join(dist, path));
  if (!target.startsWith(dist)) {
    response.writeHead(403).end();
    return;
  }

  let found = file(target) ?? file(join(target, 'index.html'));
  let status = 200;
  if (!found) {
    /* A missing page falls to its own version's 404 page, then to the one at the root. */
    const first = path.split('/').filter(Boolean)[0] ?? '';
    found = file(join(dist, first, '404.html')) ?? file(join(dist, '404.html'));
    status = 404;
  }
  if (!found) {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found. Run "npm run build" first.');
    return;
  }
  response.writeHead(status, { 'Content-Type': types[extname(found)] ?? 'application/octet-stream' });
  response.end(readFileSync(found));
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}${base}/`));
