import prisma from '../config/database';

export const bodyMetricsRepository = {
  async findMany(userId: number, filters: { month?: string }, skip: number, take: number) {
    const where = buildWhere(userId, filters);
    const [items, total] = await Promise.all([
      prisma.bodyMetric.findMany({
        where,
        orderBy: { measuredAt: 'desc' },
        skip,
        take,
      }),
      prisma.bodyMetric.count({ where }),
    ]);
    return { items, total };
  },

  async create(data: {
    userId: number;
    measuredAt: Date;
    weightKg: number;
    bodyFatPct?: number;
    muscleMassKg?: number;
  }) {
    return prisma.bodyMetric.create({ data });
  },

  async findRecent(userId: number, limit: number) {
    return prisma.bodyMetric.findMany({
      where: { userId },
      orderBy: { measuredAt: 'desc' },
      take: limit,
    });
  },
};

function buildWhere(userId: number, filters: { month?: string }) {
  const where: Record<string, unknown> = { userId };
  if (filters.month) {
    const [year, month] = filters.month.split('-').map(Number);
    where.measuredAt = {
      gte: new Date(year, month - 1, 1),
      lt: new Date(year, month, 1),
    };
  }
  return where;
}
