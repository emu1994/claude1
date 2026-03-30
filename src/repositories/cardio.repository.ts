import prisma from '../config/database';

export const cardioRepository = {
  async findMany(userId: number, filters: { month?: string }, skip: number, take: number) {
    const where = buildWhere(userId, filters);
    const [items, total] = await Promise.all([
      prisma.cardioSession.findMany({
        where,
        include: { exercise: true },
        orderBy: { trainedAt: 'desc' },
        skip,
        take,
      }),
      prisma.cardioSession.count({ where }),
    ]);
    return { items, total };
  },

  async findById(id: number, userId: number) {
    return prisma.cardioSession.findFirst({
      where: { id, userId },
      include: { exercise: true },
    });
  },

  async create(data: {
    userId: number;
    exerciseId: number;
    trainedAt: Date;
    durationMin: number;
    distanceKm?: number;
    caloriesKcal?: number;
  }) {
    return prisma.cardioSession.create({
      data,
      include: { exercise: true },
    });
  },
};

function buildWhere(userId: number, filters: { month?: string }) {
  const where: Record<string, unknown> = { userId };
  if (filters.month) {
    const [year, month] = filters.month.split('-').map(Number);
    where.trainedAt = {
      gte: new Date(year, month - 1, 1),
      lt: new Date(year, month, 1),
    };
  }
  return where;
}
