import { z } from 'zod';

export const createRunningSchema = z.object({
  body: z.object({
    trainedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    distanceKm: z.number().positive(),
    durationSec: z.number().int().positive(),
    avgPaceSec: z.number().int().positive().optional(),
    avgHeartRate: z.number().int().min(30).max(220).optional(),
    elevationM: z.number().int().optional(),
  }),
});

export const listRunningSchema = z.object({
  query: z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});

export const runningIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^\d+$/),
  }),
});
