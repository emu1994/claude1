import prisma from '../config/database';

export const workoutRepository = {
  async findMany(
    userId: number,
    filters: { date?: string; month?: string },
    skip: number,
    take: number
  ) {
    const where = buildWorkoutWhere(userId, filters);
    const [items, total] = await Promise.all([
      prisma.workout.findMany({
        where,
        include: {
          workoutSets: {
            include: { exercise: true },
            orderBy: [{ exerciseId: 'asc' }, { setNumber: 'asc' }],
          },
        },
        orderBy: { trainedAt: 'desc' },
        skip,
        take,
      }),
      prisma.workout.count({ where }),
    ]);
    return { items, total };
  },

  async findById(id: number, userId: number) {
    return prisma.workout.findFirst({
      where: { id, userId, isDeleted: false },
      include: {
        workoutSets: {
          include: { exercise: true },
          orderBy: [{ exerciseId: 'asc' }, { setNumber: 'asc' }],
        },
      },
    });
  },

  async create(
    userId: number,
    trainedAt: Date,
    memo?: string,
    sets?: Array<{
      exerciseId: number;
      setNumber: number;
      weightKg?: number;
      reps?: number;
      durationSec?: number;
    }>
  ) {
    return prisma.workout.create({
      data: {
        userId,
        trainedAt,
        memo,
        isDeleted: false,
        workoutSets: sets
          ? { create: sets }
          : undefined,
      },
      include: {
        workoutSets: { include: { exercise: true } },
      },
    });
  },

  async update(
    id: number,
    data: { trainedAt?: Date; memo?: string },
    sets?: Array<{
      exerciseId: number;
      setNumber: number;
      weightKg?: number;
      reps?: number;
      durationSec?: number;
    }>
  ) {
    return prisma.$transaction(async (tx) => {
      if (sets) {
        await tx.workoutSet.deleteMany({ where: { workoutId: id } });
      }
      return tx.workout.update({
        where: { id },
        data: {
          ...data,
          ...(sets ? { workoutSets: { create: sets } } : {}),
        },
        include: {
          workoutSets: { include: { exercise: true } },
        },
      });
    });
  },

  async softDelete(id: number) {
    return prisma.workout.update({
      where: { id },
      data: { isDeleted: true },
    });
  },
};

function buildWorkoutWhere(
  userId: number,
  filters: { date?: string; month?: string }
) {
  const where: Record<string, unknown> = { userId, isDeleted: false };
  if (filters.date) {
    const d = new Date(filters.date);
    const next = new Date(d);
    next.setDate(d.getDate() + 1);
    where.trainedAt = { gte: d, lt: next };
  } else if (filters.month) {
    const [year, month] = filters.month.split('-').map(Number);
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    where.trainedAt = { gte: start, lt: end };
  }
  return where;
}
