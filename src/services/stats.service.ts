import { statsRepository } from '../repositories/stats.repository';
import { exerciseRepository } from '../repositories/exercise.repository';
import { bodyMetricsRepository } from '../repositories/body-metrics.repository';
import { notFound } from '../utils/errors';

/**
 * Epley formula: 1RM = weight * (1 + reps / 30)
 */
function estimateOneRM(weightKg: number, reps: number): number {
  if (reps === 1) return weightKg;
  return Math.round(weightKg * (1 + reps / 30) * 10) / 10;
}

export const statsService = {
  async weeklySummary(userId: number, weeks = 12) {
    const from = new Date();
    from.setDate(from.getDate() - weeks * 7);

    const workouts = await statsRepository.getWorkoutsInRange(userId, from, new Date());

    // Group by ISO week
    const weekMap = new Map<
      string,
      { weekStart: string; count: number; totalVolume: number; totalSets: number }
    >();

    for (const workout of workouts) {
      const weekStart = getWeekStart(workout.trainedAt);
      const existing = weekMap.get(weekStart) || {
        weekStart,
        count: 0,
        totalVolume: 0,
        totalSets: 0,
      };
      existing.count++;
      existing.totalSets += workout.workoutSets.length;

      for (const set of workout.workoutSets) {
        if (set.weightKg && set.reps) {
          existing.totalVolume +=
            Number(set.weightKg) * set.reps;
        }
      }
      weekMap.set(weekStart, existing);
    }

    return Array.from(weekMap.values()).sort((a, b) =>
      a.weekStart.localeCompare(b.weekStart)
    );
  },

  async exerciseProgress(userId: number, exerciseId: number, months = 6) {
    const exercise = await exerciseRepository.findById(exerciseId);
    if (!exercise) throw notFound('Exercise');

    const from = new Date();
    from.setMonth(from.getMonth() - months);

    const sets = await statsRepository.getExerciseWorkoutSets(userId, exerciseId, from);

    // Group by date, compute best 1RM per session
    const dateMap = new Map<string, { date: string; bestOneRM: number; maxWeight: number }>();

    for (const set of sets) {
      const date = set.workout.trainedAt.toISOString().split('T')[0];
      const existing = dateMap.get(date) || { date, bestOneRM: 0, maxWeight: 0 };

      if (set.weightKg) {
        const weight = Number(set.weightKg);
        existing.maxWeight = Math.max(existing.maxWeight, weight);
        if (set.reps) {
          const orm = estimateOneRM(weight, set.reps);
          existing.bestOneRM = Math.max(existing.bestOneRM, orm);
        }
      }
      dateMap.set(date, existing);
    }

    return {
      exercise: { id: exercise.id, name: exercise.name, category: exercise.category },
      progress: Array.from(dateMap.values()).sort((a, b) => a.date.localeCompare(b.date)),
    };
  },

  async bodyWeightProgress(userId: number, months = 3) {
    const from = new Date();
    from.setMonth(from.getMonth() - months);

    const metrics = await bodyMetricsRepository.findRecent(userId, months * 31);
    return metrics.filter((m) => m.measuredAt >= from).reverse();
  },
};

function getWeekStart(date: Date): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Monday
  d.setDate(diff);
  return d.toISOString().split('T')[0];
}
