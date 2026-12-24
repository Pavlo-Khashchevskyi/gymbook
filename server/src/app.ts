import express from 'express';
import { errorHandler } from './middlewares/errorHandler.js';
import { authRouter } from './routes/auth.routes.js';
import { invitesRouter } from './routes/invites.routes.js';
import { workoutPlansRouter } from './routes/workoutPlans.routes.js';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRouter);

app.use('/api/invites', invitesRouter);

app.use('/api/workout-plans', workoutPlansRouter);

app.use(errorHandler);
