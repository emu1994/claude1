import { workoutRepository } from '../repositories/workout.repository';
import { exerciseRepository } from '../repositories/exercise.repository';
import { notFound, forbidden } from '../utils/errors';
import { parsePagination, paginate } from '../utils/pagination';

export const workoutService = {
  async list(
    userId: number,
    query: { date?: string; month?: string; page?: string; limit?: string }
  ) {
    const pagination = parsePagination(query);
    const { items, total } = await workoutRepository.findMany(
      userId,
      { date: query.date, month: query.month },
      pagination.skip,
      pagination.limit
    );
    return paginate(items, total, pagination);
  },

  async getById(id: number, userId: number) {
    const workout = await workoutRepository.findById(id, userId);
    if (!workout) throw notFound('Workout');
    return workout;
  },

  async create(
    userId: number,
    body: {
      trainedAt: string;
      memo?: string;
      sets: Array<{
        exerciseId: number;
        setNumber: number;
        weightKg?: number;
        reps?: number;
        durationSec?: number;
      }>;
    }
  ) {
    // Verify all exercises are accessible
    for (const set of body.sets) {
      const exercise = await exerciseRepository.findById(set.exerciseId);
      if (!exercise) throw notFound(`Exercise ${set.exerciseId}`);
      if (exercise.userId !== null && exercise.userId !== userId) throw forbidden();
    }

    return workoutRepository.create(
      userId,
      new Date(body.trainedAt),
      body.memo,
      body.sets
    );
  },

  async update(
    id: number,
    userId: number,
    body: {
      trainedAt?: string;
      memo?: string;
      sets?: Array<{
        exerciseId: number;
        setNumber: number;
        weightKg?: number;
        reps?: number;
        durationSec?: number;
      }>;
    }
  ) {
    const workout = await workoutRepository.findById(id, userId);
    if (!workout) throw notFound('Workout');

    if (body.sets) {
      for (const set of body.sets) {
        const exercise = await exerciseRepository.findById(set.exerciseId);
        if (!exercise) throw notFound(`Exercise ${set.exerciseId}`);
        if (exercise.userId !== null && exercise.userId !== userId) throw forbidden();
      }
    }

    return workoutRepository.update(
      id,
      { trainedAt: body.trainedAt ? new Date(body.trainedAt) : undefined, memo: body.memo },
      body.sets
    );
  },

  async delete(id: number, userId: number) {
    const workout = await workoutRepository.findById(id, userId);
    if (!workout) throw notFound('Workout');
    await workoutRepository.softDelete(id);
  },
};
