import bcrypt from 'bcrypt';
import { config } from '../config';
import { userRepository } from '../repositories/user.repository';
import { refreshTokenRepository } from '../repositories/refresh-token.repository';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt';
import { conflict, unauthorized } from '../utils/errors';

export const authService = {
  async register(email: string, password: string, name: string, heightCm?: number) {
    const existing = await userRepository.findByEmail(email);
    if (existing) {
      throw conflict('Email already in use');
    }

    const passwordHash = await bcrypt.hash(password, config.bcrypt.saltRounds);
    const user = await userRepository.create({ email, passwordHash, name, heightCm });

    const tokens = await issueTokens(user.id, user.email);
    return { user: sanitizeUser(user), ...tokens };
  },

  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw unauthorized('Invalid email or password');
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      throw unauthorized('Invalid email or password');
    }

    const tokens = await issueTokens(user.id, user.email);
    return { user: sanitizeUser(user), ...tokens };
  },

  async refresh(token: string) {
    const stored = await refreshTokenRepository.findByToken(token);
    if (!stored || stored.expiresAt < new Date()) {
      throw unauthorized('Invalid or expired refresh token');
    }

    let payload;
    try {
      payload = verifyRefreshToken(token);
    } catch {
      throw unauthorized('Invalid refresh token');
    }

    await refreshTokenRepository.deleteByToken(token);

    const user = await userRepository.findById(payload.userId);
    if (!user) {
      throw unauthorized('User not found');
    }

    return issueTokens(user.id, user.email);
  },

  async logout(token: string) {
    await refreshTokenRepository.deleteByToken(token).catch(() => {});
  },

  async getProfile(userId: number) {
    const user = await userRepository.findById(userId);
    if (!user) throw unauthorized('User not found');
    return sanitizeUser(user);
  },

  async updateProfile(userId: number, data: { name?: string; heightCm?: number }) {
    const user = await userRepository.update(userId, data);
    return sanitizeUser(user);
  },
};

async function issueTokens(userId: number, email: string) {
  const payload = { userId, email };
  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 30);
  await refreshTokenRepository.create(userId, refreshToken, expiresAt);

  return { accessToken, refreshToken };
}

function sanitizeUser(user: { id: number; email: string; name: string; heightCm: unknown; createdAt: Date }) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    heightCm: user.heightCm,
    createdAt: user.createdAt,
  };
}
