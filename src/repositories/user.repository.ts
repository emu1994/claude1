import prisma from '../config/database';
import { User } from '@prisma/client';

export const userRepository = {
  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
  },

  async findById(id: number): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  },

  async create(data: {
    email: string;
    passwordHash: string;
    name: string;
    heightCm?: number;
  }): Promise<User> {
    return prisma.user.create({ data });
  },

  async update(
    id: number,
    data: { name?: string; heightCm?: number | null }
  ): Promise<User> {
    return prisma.user.update({ where: { id }, data });
  },
};
