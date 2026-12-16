import { STATUSES } from './model.js';
import { HttpError } from './errors.js';

const FIELDS = ['company', 'role', 'status', 'link', 'notes'];
const STALE_DAYS = 7;

/** Whitelists and checks request fields. `partial` is used for updates. */
export function parseBody(body = {}, { partial = false } = {}) {
  const data = {};
  for (const key of FIELDS) {
    if (body[key] === undefined) continue;
    if (typeof body[key] !== 'string') throw new HttpError(400, `${key} must be text`);
    data[key] = body[key].trim();
  }
  for (const key of ['company', 'role']) {
    if ((!partial || key in data) && !data[key]) throw new HttpError(400, `${key} is required`);
  }
  if ('status' in data && !STATUSES.includes(data.status)) throw new HttpError(400, 'Invalid status');
  if (data.link && !/^https?:\/\//i.test(data.link)) {
    throw new HttpError(400, 'link must start with http:// or https://');
  }
  if (partial && !Object.keys(data).length) throw new HttpError(400, 'Nothing to update');
  return data;
}

/** An active application that has not changed status for a week needs a follow-up. */
export function isStale(item, now = Date.now()) {
  if (!['Applied', 'Interview'].includes(item.status)) return false;
  const last = item.history.at(-1)?.at ?? item.createdAt;
  return now - new Date(last).getTime() >= STALE_DAYS * 864e5;
}

export function summarize(items, now = Date.now()) {
  const reached = (i, list) => i.history.some((h) => list.includes(h.status));
  const sent = items.filter((i) => reached(i, ['Applied', 'Interview', 'Offer', 'Rejected']));
  const interviewed = sent.filter((i) => reached(i, ['Interview', 'Offer']));
  return {
    total: items.length,
    sent: sent.length,
    interviewRate: sent.length ? Math.round((interviewed.length / sent.length) * 100) : 0,
    followUps: items.filter((i) => isStale(i, now)).length,
  };
}

/** Quotes every cell and neutralises spreadsheet formula injection. */
export function toCsv(items) {
  const cell = (v = '') => {
    const s = String(v);
    return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replaceAll('"', '""')}"`;
  };
  const rows = items.map((i) => FIELDS.map((f) => cell(i[f])).join(','));
  return [FIELDS.join(','), ...rows].join('\n');
}
