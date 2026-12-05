import express from 'express';
import settings from '../app.json' with { type: 'json' };
import { logger } from './logger.js';
import tasksRouter from './taskRoutes.js';
import { handleError } from './handleError.js';

const { tasksPath } = settings;
export const app = express();
app.use(logger);
app.use(express.json());
app.get('/', (req, res) => res.redirect(302, tasksPath));
app.use(tasksPath, tasksRouter);
app.use((req, res) => res.status(404).json({ error: 'İstenen yol bulunamadı.' }));
app.use(handleError);
