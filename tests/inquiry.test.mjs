import { test } from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const valid = () => ({
  name: 'Preview Tester',
  email: 'preview@example.com',
  company: '',
  phone: '',
  service: 'Web Development',
  budget: 'Let’s Discuss',
  timeline: 'Let’s discuss',
  description: 'A local test of the project inquiry delivery integration.',
  consent: 'on',
  website: '',
  startedAt: Date.now() - 10000,
});
let key = 0;
async function post(body, options = {}) {
  return fetch(base + '/api/inquiry', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: base,
      'X-Forwarded-For': `192.0.2.${++key}`,
      ...options.headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}
test('rejects cross-origin requests', async () => {
  const r = await post(valid(), { headers: { Origin: 'https://example.org' } });
  assert.equal(r.status, 403);
});
test('rejects unsupported request content types', async () => {
  const r = await post(valid(), { headers: { 'Content-Type': 'text/plain' } });
  assert.equal(r.status, 415);
});
test('rejects malformed JSON', async () => {
  const r = await post('{bad');
  assert.equal(r.status, 400);
});
test('rejects an invalid email', async () => {
  const r = await post({ ...valid(), email: 'invalid' });
  assert.equal(r.status, 400);
});
test('requires privacy consent', async () => {
  const r = await post({ ...valid(), consent: '' });
  assert.equal(r.status, 400);
});
test('rejects the spam honeypot', async () => {
  const r = await post({ ...valid(), website: 'https://spam.example' });
  assert.equal(r.status, 400);
});
test('rejects submissions made too quickly', async () => {
  const r = await post({ ...valid(), startedAt: Date.now() });
  assert.equal(r.status, 400);
});
test('rejects oversized requests', async () => {
  const r = await post({ ...valid(), description: 'x'.repeat(21000) });
  assert.equal(r.status, 413);
});
test('does not claim success when delivery is unconfigured', async () => {
  const r = await post(valid());
  assert.equal(r.status, 503);
  const b = await r.json();
  assert.match(b.error, /not configured/);
  assert.equal(b.message, undefined);
});
test('rate limits repeated requests', async () => {
  let r;
  for (let i = 0; i < 6; i++)
    r = await post('{bad', { headers: { 'X-Forwarded-For': '192.0.2.200' } });
  assert.equal(r.status, 429);
});
