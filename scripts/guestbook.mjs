/**
 * Guestbook API: GET and POST /api/guestbook, stored in Postgres (DATABASE_URL).
 */
import pg from 'pg';

const MAX_BODY = 4096;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_POSTS = 5;

const pool = process.env.DATABASE_URL
  ? new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 5000 })
  : null;
pool?.on('error', (err) => console.error('Guestbook database error:', err.message));

let ready = null;
function ensureTable() {
  ready ??= pool
    .query(
      `CREATE TABLE IF NOT EXISTS guestbook (
         id bigserial PRIMARY KEY,
         name text NOT NULL DEFAULT '' CHECK (char_length(name) <= 60),
         message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 500),
         created_at timestamptz NOT NULL DEFAULT now()
       )`,
    )
    .catch((err) => {
      ready = null;
      throw err;
    });
  return ready;
}

const recent = new Map();
function rateLimited(ip) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key);
  }
  const times = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= MAX_POSTS) return true;
  recent.set(ip, [...times, now]);
  return false;
}

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return null;
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

const columns = 'id, name, message, created_at AS "createdAt"';

export async function handleGuestbook(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') return send(res, 405, { error: 'Method not allowed.' });
  if (!pool) return send(res, 503, { error: 'The guestbook is not available: DATABASE_URL is not set.' });

  try {
    await ensureTable();

    if (req.method === 'GET') {
      const { rows } = await pool.query(`SELECT ${columns} FROM guestbook ORDER BY id DESC LIMIT 100`);
      return send(res, 200, { entries: rows });
    }

    // Requiring JSON stops other sites from posting through a visitor's browser with a plain form.
    if (!req.headers['content-type']?.startsWith('application/json')) {
      return send(res, 415, { error: 'Send JSON.' });
    }
    const body = await readJson(req);
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    if (!message || message.length > 500 || name.length > 60) {
      return send(res, 400, { error: 'Write a note of up to 500 characters.' });
    }
    // "website" is a hidden field that only bots fill in.
    if (body.website) return send(res, 400, { error: 'Note rejected.' });
    if (rateLimited(req.headers['x-real-ip'] || req.socket.remoteAddress)) {
      return send(res, 429, { error: 'Too many notes. Try again in a few minutes.' });
    }

    const { rows } = await pool.query(`INSERT INTO guestbook (name, message) VALUES ($1, $2) RETURNING ${columns}`, [name, message]);
    return send(res, 201, { entry: rows[0] });
  } catch (err) {
    console.error('Guestbook request failed:', err.message);
    return send(res, 503, { error: 'The guestbook is unavailable right now.' });
  }
}
