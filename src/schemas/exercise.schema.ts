import { z } from 'zod';

export const createExerciseSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(100),
    category: z.enum(['weight', 'cardio', 'running']),
    muscleGroup: z.string().max(100).optional(),
  }),
});

export const listExercisesSchema = z.object({
  query: z.object({
    category: z.enum(['weight', 'cardio', 'running']).optional(),
    search: z.string().optional(),
    muscleGroup: z.string().optional(),
  }),
});
