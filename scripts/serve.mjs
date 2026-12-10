import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(process.argv[2] || 'dist');
const port = Number(process.argv[3] || 4173);
const spaFallback = process.env.SPA_FALLBACK === '1';

let redirects = [];
try {
  const text = fs.readFileSync(path.join(root, '_redirects'), 'utf8');
  redirects = text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => line.split(/\s+/))
    .filter((parts) => parts.length >= 3 && /^30[12]$/.test(parts[2]))
    .map(([from, to, status]) => ({ from, to, status: Number(status) }));
} catch {
  redirects = [];
}

function redirectFor(pathname) {
  for (const rule of redirects) {
    if (rule.from.endsWith('/*')) {
      const prefix = rule.from.slice(0, -1);
      if (pathname.startsWith(prefix)) return rule;
    } else if (rule.from === pathname) {
      return rule;
    }
  }
  return null;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

function cacheFor(filePath) {
  if (filePath.includes(`${path.sep}assets${path.sep}`) || filePath.includes(`${path.sep}fonts${path.sep}`) || filePath.includes(`${path.sep}brand${path.sep}`)) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=0, must-revalidate';
}

async function fileExists(filePath) {
  try {
    const stat = await fsp.stat(filePath);
    return stat.isFile();
  } catch {
    return false;
  }
}

async function resolveRequest(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const safe = path.normalize(clean).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.join(root, safe);
  if (!candidate.startsWith(root)) return null;

  if (await fileExists(candidate)) return candidate;
  if (await fileExists(path.join(candidate, 'index.html'))) return path.join(candidate, 'index.html');
  if (await fileExists(`${candidate}.html`)) return `${candidate}.html`;
  if (spaFallback && await fileExists(path.join(root, 'index.html'))) return path.join(root, 'index.html');
  if (await fileExists(path.join(root, '404.html'))) return path.join(root, '404.html');
  return null;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const redirect = redirectFor(url.pathname);
    if (redirect) {
      const location = `${redirect.to}${url.search || ''}`;
      res.writeHead(redirect.status, { Location: location, 'Cache-Control': 'public, max-age=0, must-revalidate' });
      res.end();
      return;
    }
    let filePath = await resolveRequest(url.pathname);
    let status = 200;
    if (!filePath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    if (filePath.endsWith('404.html')) status = 404;
    const mime = MIME[path.extname(filePath)] || 'application/octet-stream';
    const headers = {
      'Content-Type': mime,
      'Cache-Control': cacheFor(filePath),
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    };
    if (req.method === 'HEAD') {
      res.writeHead(status, headers);
      res.end();
      return;
    }
    const compressible = /^(text\/|application\/(json|xml|javascript|manifest)|image\/svg)/.test(mime);
    if (compressible && String(req.headers['accept-encoding'] || '').includes('gzip')) {
      res.writeHead(status, { ...headers, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
      const source = fs.createReadStream(filePath);
      const gzip = zlib.createGzip({ level: 6 });
      source.on('error', () => { try { res.destroy(); } catch { /* closed */ } });
      gzip.on('error', () => { try { res.destroy(); } catch { /* closed */ } });
      source.pipe(gzip).pipe(res);
      return;
    }
    res.writeHead(status, headers);
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => { try { res.destroy(); } catch { /* closed */ } });
    stream.pipe(res);
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Internal server error');
    console.error(error);
  }
});

server.on('clientError', (_error, socket) => {
  try { socket.end('HTTP/1.1 400 Bad Request\r\n\r\n'); } catch { /* closed */ }
});
server.on('error', (error) => { console.error(error); });
server.listen(port, '127.0.0.1', () => {
  console.log(`FootyCompass preview: http://127.0.0.1:${port} (${root})`);
});
