import prisma from '../config/database';

export const refreshTokenRepository = {
  async create(userId: number, token: string, expiresAt: Date) {
    return prisma.refreshToken.create({
      data: { userId, token, expiresAt },
    });
  },

  async findByToken(token: string) {
    return prisma.refreshToken.findUnique({ where: { token } });
  },

  async deleteByToken(token: string) {
    return prisma.refreshToken.delete({ where: { token } });
  },

  async deleteByUserId(userId: number) {
    return prisma.refreshToken.deleteMany({ where: { userId } });
  },
};
