import { Router } from 'express';
import mongoose from 'mongoose';
import Application from './model.js';
import { HttpError } from './errors.js';
import { parseBody, summarize, isStale, toCsv } from './logic.js';

const router = Router();
const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);
const all = () => Application.find().sort({ updatedAt: -1 }).lean();

async function findOr404(id) {
  if (!mongoose.isValidObjectId(id)) throw new HttpError(400, 'Invalid id');
  const doc = await Application.findById(id);
  if (!doc) throw new HttpError(404, 'Application not found');
  return doc;
}

router.get('/', wrap(async (req, res) => {
  const items = await all();
  res.json({ items: items.map((i) => ({ ...i, stale: isStale(i) })), stats: summarize(items) });
}));

router.get('/export.csv', wrap(async (req, res) => {
  res.attachment('applications.csv').type('text/csv').send(toCsv(await all()));
}));

router.post('/', wrap(async (req, res) => {
  const data = parseBody(req.body);
  const status = data.status || 'Wishlist';
  res.status(201).json(await Application.create({ ...data, status, history: [{ status }] }));
}));

router.patch('/:id', wrap(async (req, res) => {
  const data = parseBody(req.body, { partial: true });
  const doc = await findOr404(req.params.id);
  if (data.status && data.status !== doc.status) doc.history.push({ status: data.status });
  doc.set(data);
  res.json(await doc.save());
}));

router.delete('/:id', wrap(async (req, res) => {
  const doc = await findOr404(req.params.id);
  await doc.deleteOne();
  res.status(204).end();
}));

export default router;
