import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { isStale, summarize, toCsv } from '../src/logic.js';

const app = createApp();
const base = '/api/applications';

test('rejects a missing company', async () => {
  const res = await request(app).post(base).send({ role: 'Dev' });
  assert.equal(res.status, 400);
  assert.match(res.body.error, /company/);
});

test('rejects bad status, link and id', async () => {
  const job = { company: 'A', role: 'B' };
  assert.equal((await request(app).post(base).send({ ...job, status: 'x' })).status, 400);
  assert.equal((await request(app).post(base).send({ ...job, link: 'javascript:1' })).status, 400);
  assert.equal((await request(app).delete(`${base}/123`)).status, 400);
});

test('rejects malformed JSON', async () => {
  const res = await request(app).post(base).type('json').send('{bad');
  assert.equal(res.status, 400);
});

test('flags stale applications and computes interview rate', () => {
  const old = new Date(Date.now() - 8 * 864e5);
  const a = { status: 'Applied', history: [{ status: 'Applied', at: old }] };
  const b = { status: 'Interview', history: [{ status: 'Applied' }, { status: 'Interview', at: new Date() }] };
  assert.equal(isStale(a), true);
  assert.equal(isStale(b), false);
  assert.equal(summarize([a, b]).interviewRate, 50);
});

test('CSV export neutralises formulas', () => {
  assert.match(toCsv([{ company: '=1+1' }]), /"'=1\+1"/);
});
