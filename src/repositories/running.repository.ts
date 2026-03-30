import prisma from '../config/database';

export const runningRepository = {
  async findMany(userId: number, filters: { month?: string }, skip: number, take: number) {
    const where = buildWhere(userId, filters);
    const [items, total] = await Promise.all([
      prisma.runningSession.findMany({
        where,
        orderBy: { trainedAt: 'desc' },
        skip,
        take,
      }),
      prisma.runningSession.count({ where }),
    ]);
    return { items, total };
  },

  async findById(id: number, userId: number) {
    return prisma.runningSession.findFirst({ where: { id, userId } });
  },

  async create(data: {
    userId: number;
    trainedAt: Date;
    distanceKm: number;
    durationSec: number;
    avgPaceSec?: number;
    avgHeartRate?: number;
    elevationM?: number;
  }) {
    return prisma.runningSession.create({ data });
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
