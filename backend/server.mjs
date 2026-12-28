import http from 'node:http';

const PORT = Number(process.env.PORT || 3001);
const MAX_BODY_BYTES = 16 * 1024;

// shortcut: in-memory store for demo submissions; swap for a database when live bookings are approved
const submissions = { visits: [], privateDining: [] };

const BUSINESS = {
  name: 'Varnam Kitchen & Family Restaurant',
  address: 'Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, Andhra Pradesh 521225',
  phone: 'Pending owner confirmation',
  hours: 'Mon–Sun: 11:00 AM – 10:30 PM (unconfirmed)',
  googleKgmid: '/g/11nqlvcs80',
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      bytes += chunk.length;
      if (bytes > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') return sendJson(res, 204, {});
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && url.pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, service: 'varnam-kitchen-backend' });
    }

    if (req.method === 'GET' && url.pathname === '/api/business') {
      return sendJson(res, 200, BUSINESS);
    }

    if (req.method === 'POST' && url.pathname === '/api/visit') {
      try {
        const body = await readJsonBody(req);
        const name = String(body.name || '').trim();
        if (!name || !body.date || !body.time) {
          return sendJson(res, 400, { error: 'date, time, and name are required' });
        }
        const entry = {
          id: `v_${Date.now()}`,
          date: String(body.date),
          time: String(body.time),
          guests: Number(body.guests) || 2,
          name: name.slice(0, 100),
          notes: String(body.notes || '').slice(0, 500),
          mode: 'demo',
        };
        submissions.visits.push(entry);
        return sendJson(res, 201, entry);
      } catch (err) {
        return sendJson(res, 400, { error: err instanceof Error ? err.message : 'Bad request' });
      }
    }

    if (req.method === 'POST' && url.pathname === '/api/private-dining') {
      try {
        const body = await readJsonBody(req);
        const name = String(body.name || '').trim();
        const email = String(body.email || '').trim();
        if (!name || !email.includes('@') || !body.date || !body.format) {
          return sendJson(res, 400, { error: 'format, date, name, and valid email are required' });
        }
        const entry = {
          id: `pd_${Date.now()}`,
          format: String(body.format),
          date: String(body.date),
          guests: Number(body.guests) || 12,
          name: name.slice(0, 100),
          email: email.slice(0, 120),
          notes: String(body.notes || '').slice(0, 500),
          mode: 'demo',
        };
        submissions.privateDining.push(entry);
        return sendJson(res, 201, entry);
      } catch (err) {
        return sendJson(res, 400, { error: err instanceof Error ? err.message : 'Bad request' });
      }
    }

    return sendJson(res, 404, { error: 'Not found' });
  });
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}`) {
  createServer().listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}
