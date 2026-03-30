import prisma from '../config/database';

export const statsRepository = {
  async getWorkoutsInRange(userId: number, from: Date, to: Date) {
    return prisma.workout.findMany({
      where: {
        userId,
        isDeleted: false,
        trainedAt: { gte: from, lt: to },
      },
      include: {
        workoutSets: true,
      },
    });
  },

  async getExerciseWorkoutSets(userId: number, exerciseId: number, from: Date) {
    return prisma.workoutSet.findMany({
      where: {
        exerciseId,
        workout: {
          userId,
          isDeleted: false,
          trainedAt: { gte: from },
        },
      },
      include: {
        workout: { select: { trainedAt: true } },
      },
      orderBy: {
        workout: { trainedAt: 'asc' },
      },
    });
  },
};
