import { z } from 'zod';

export const createBodyMetricSchema = z.object({
  body: z.object({
    measuredAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    weightKg: z.number().positive(),
    bodyFatPct: z.number().min(0).max(100).optional(),
    muscleMassKg: z.number().positive().optional(),
  }),
});

export const listBodyMetricsSchema = z.object({
  query: z.object({
    month: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    page: z.string().regex(/^\d+$/).optional(),
    limit: z.string().regex(/^\d+$/).optional(),
  }),
});
