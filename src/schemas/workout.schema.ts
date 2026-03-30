import { z } from 'zod';

const workoutSetSchema = z.object({
  exerciseId: z.number().int().positive(),
  setNumber: z.number().int().min(1).max(255),
  weightKg: z.number().positive().optional(),
  reps: z.number().int().positive().optional(),
  durationSec: z.number().int().positive().optional(),
});

export const createWorkoutSchema = z.object({
  body: z.object({
    trainedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    memo: z.string().max(5000).optional(),
    sets: z.array(workoutSetSchema).min(1),
  }),
});

export const updateWorkoutSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
  body: z.object({
    trainedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    memo: z.string().max(5000).optional(),
    sets: z.array(workoutSetSchema).min(1).optional(),
  }),
});

export const workoutIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
});

export const listWorkoutsSchema = z.object({
  query: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    month: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});
