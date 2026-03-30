import prisma from '../config/database';
import { ExerciseCategory } from '@prisma/client';

export const exerciseRepository = {
  async findAll(filters: {
    category?: ExerciseCategory;
    search?: string;
    muscleGroup?: string;
    userId: number;
  }) {
    return prisma.exercise.findMany({
      where: {
        isDeleted: false,
        OR: [{ userId: null }, { userId: filters.userId }],
        ...(filters.category ? { category: filters.category } : {}),
        ...(filters.search
          ? { name: { contains: filters.search } }
          : {}),
        ...(filters.muscleGroup
          ? { muscleGroup: { contains: filters.muscleGroup } }
          : {}),
      },
      orderBy: [{ userId: 'asc' }, { name: 'asc' }],
    });
  },

  async findById(id: number) {
    return prisma.exercise.findFirst({
      where: { id, isDeleted: false },
    });
  },

  async create(data: {
    name: string;
    category: ExerciseCategory;
    muscleGroup?: string;
    userId: number;
  }) {
    return prisma.exercise.create({ data: { ...data, isDeleted: false } });
  },

  async softDelete(id: number) {
    return prisma.exercise.update({
      where: { id },
      data: { isDeleted: true },
    });
  },
};
