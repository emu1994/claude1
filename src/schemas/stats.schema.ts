import { z } from 'zod';

export const weeklySummarySchema = z.object({
  query: z.object({
    weeks: z.string().regex(/^\d+$/).optional(),
  }),
});

export const exerciseProgressSchema = z.object({
  params: z.object({
    exerciseId: z.string().regex(/^\d+$/),
  }),
  query: z.object({
    months: z.string().regex(/^\d+$/).optional(),
  }),
});
