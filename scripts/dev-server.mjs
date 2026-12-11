import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT_DIR = process.cwd();
const LEADS_FILE = path.join(ROOT_DIR, 'data', 'leads.jsonl');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

function safeResolve(urlPath) {
  const cleanUrl = urlPath.split('?')[0].split('#')[0];
  let decoded;
  try {
    decoded = decodeURIComponent(cleanUrl);
  } catch {
    return null;
  }
  const relative = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  let resolved = path.resolve(ROOT_DIR, relative);
  if (!resolved.startsWith(ROOT_DIR)) {
    return null;
  }
  if (!path.extname(resolved) && fs.existsSync(`${resolved}.html`)) {
    resolved = `${resolved}.html`;
  }
  return resolved;
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload));
}

function handleLeadsPost(req, res) {
  const chunks = [];
  let totalBytes = 0;
  const MAX_BYTES = 32 * 1024;

  req.on('data', (chunk) => {
    totalBytes += chunk.length;
    if (totalBytes > MAX_BYTES) {
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });

  req.on('end', () => {
    if (totalBytes > MAX_BYTES) {
      sendJson(res, 413, { ok: false, error: 'Requête trop volumineuse.' });
      return;
    }

    let body;
    try {
      body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      sendJson(res, 400, { ok: false, error: 'Format JSON invalide.' });
      return;
    }

    // Honeypot anti-spam check
    if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      sendJson(res, 200, { ok: true, id: 'accepted' });
      return;
    }

    const name = String(body.name || '').trim();
    const company = String(body.company || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const description = String(body.description || '').trim();
    const solutionType = String(body.solutionType || 'erp').trim();
    const budget = String(body.budget || '').trim();
    const timeline = String(body.timeline || '').trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phone.replace(/\D/g, '').length < 8 || description.length < 15) {
      sendJson(res, 422, { ok: false, error: 'Champs obligatoires incomplets ou invalides.' });
      return;
    }

    const record = {
      id: `lead_${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      solutionType,
      budget,
      timeline,
      name,
      company,
      email,
      phone,
      description
    };

    try {
      fs.mkdirSync(path.dirname(LEADS_FILE), { recursive: true });
      fs.appendFileSync(LEADS_FILE, `${JSON.stringify(record)}\n`, 'utf8');
    } catch {
      sendJson(res, 500, { ok: false, error: 'Erreur d’enregistrement serveur.' });
      return;
    }

    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      }).catch(() => {});
    }

    sendJson(res, 201, { ok: true, id: record.id });
  });
}

const server = http.createServer((req, res) => {
  const urlOnly = (req.url || '/').split('?')[0];

  if (req.method === 'POST' && urlOnly === '/api/leads') {
    handleLeadsPost(req, res);
    return;
  }

  const filePath = safeResolve(req.url || '/');
  if (!filePath) {
    res.writeHead(403, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const notFoundPage = path.join(ROOT_DIR, '404.html');
      if (fs.existsSync(notFoundPage)) {
        res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
        fs.createReadStream(notFoundPage).pipe(res);
      } else {
        res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not Found');
      }
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;

      if (Number.isNaN(start) || Number.isNaN(end) || start > end || end >= stats.size) {
        res.writeHead(416, {
          ...SECURITY_HEADERS,
          'Content-Range': `bytes */${stats.size}`
        });
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        ...SECURITY_HEADERS,
        'Content-Range': `bytes ${start}-${end}/${stats.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType
      });
      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      ...SECURITY_HEADERS,
      'Accept-Ranges': 'bytes',
      'Content-Length': stats.size,
      'Content-Type': contentType,
      'Cache-Control': ext === '.html' || ext === '.css' || ext === '.js' ? 'no-cache' : 'public, max-age=3600'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Softneer server running at http://${HOST}:${PORT}/`);
});
