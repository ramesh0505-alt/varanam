import assert from 'node:assert/strict';
import { createServer } from './server.mjs';

const server = createServer();
await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

try {
  const health = await fetch(`${base}/api/health`).then((r) => r.json());
  assert.equal(health.ok, true);

  const biz = await fetch(`${base}/api/business`).then((r) => r.json());
  assert.equal(biz.name, 'Varnam Kitchen & Family Restaurant');

  const badVisit = await fetch(`${base}/api/visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  assert.equal(badVisit.status, 400);

  const okVisit = await fetch(`${base}/api/visit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ date: '2026-12-29', time: '19:00', guests: 2, name: 'Test' }),
  });
  assert.equal(okVisit.status, 201);

  const okPd = await fetch(`${base}/api/private-dining`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      format: 'feast',
      date: '2026-12-30',
      guests: 14,
      name: 'Test',
      email: 'test@example.com',
    }),
  });
  assert.equal(okPd.status, 201);

  console.log('ALL_BACKEND_TESTS_PASSED');
} finally {
  server.close();
}
