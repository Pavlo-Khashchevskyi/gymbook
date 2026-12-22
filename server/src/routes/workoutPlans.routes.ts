import { Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { requireAuth } from '../middlewares/requireAuth.js';
import { requireRole } from '../middlewares/requireRole.js';
import { validate } from '../middlewares/validate.js';
import { User } from '../models/user.model.js';
import { WorkoutPlan } from '../models/workoutPlan.model.js';

export const workoutPlansRouter = Router();

const exerciseSchema = z.object({
  name: z.string().trim().min(1),
  sets: z.number().int().min(1),
  reps: z.number().int().min(1),
  weight: z.number().min(0).optional(),
  notes: z.string().trim().optional(),
});

const createPlanSchema = z.object({
  clientId: z.string().refine(mongoose.isValidObjectId, {
    message: 'Invalid clientId',
  }),
  title: z.string().trim().min(1),
  exercises: z.array(exerciseSchema).min(1),
});

workoutPlansRouter.post(
  '/',
  requireAuth,
  requireRole('trainer'),
  validate(createPlanSchema),
  async (req, res) => {
    const { user } = req;
    const body = req.body as z.infer<typeof createPlanSchema>;

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const client = await User.findById(body.clientId);

    if (
      !client ||
      client.role !== 'client' ||
      !client.trainerId?.equals(user.id)
    ) {
      return res.status(404).json({ message: 'Client not found' });
    }

    const plan = await WorkoutPlan.create({ ...body, trainerId: user.id });

    return res.status(201).json(plan);
  },
);
