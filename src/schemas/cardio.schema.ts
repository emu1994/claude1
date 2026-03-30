import { z } from 'zod';

export const createCardioSchema = z.object({
  body: z.object({
    exerciseId: z.number().int().positive(),
    trainedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    durationMin: z.number().int().positive(),
    distanceKm: z.number().positive().optional(),
    caloriesKcal: z.number().int().positive().optional(),
  }),
});

export const listCardioSchema = z.object({
  query: z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});

export const cardioIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
});
