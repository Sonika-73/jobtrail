import express from 'express';
import cors from 'cors';
import router from './routes.js';
import { errorHandler } from './errors.js';

export function createApp() {
  const app = express();
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
  app.use(express.json({ limit: '50kb' }));
  app.use('/api/applications', router);
  app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
  app.use(errorHandler);
  return app;
}
