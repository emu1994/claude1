import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { cardioRepository } from '../repositories/cardio.repository';
import { parsePagination, paginate } from '../utils/pagination';
import { notFound } from '../utils/errors';

export const cardioController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query = req.query as Record<string, string | undefined>;
      const pagination = parsePagination(query);
      const { items, total } = await cardioRepository.findMany(
        req.user!.userId,
        { month: query.month },
        pagination.skip,
        pagination.limit
      );
      res.json({ success: true, data: paginate(items, total, pagination) });
    } catch (err) {
      next(err);
    }
  },

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { exerciseId, trainedAt, durationMin, distanceKm, caloriesKcal } = req.body;
      const session = await cardioRepository.create({
        userId: req.user!.userId,
        exerciseId,
        trainedAt: new Date(trainedAt),
        durationMin,
        distanceKm,
        caloriesKcal,
      });
      res.status(201).json({ success: true, data: session });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const session = await cardioRepository.findById(
        parseInt(req.params.id),
        req.user!.userId
      );
      if (!session) throw notFound('CardioSession');
      res.json({ success: true, data: session });
    } catch (err) {
      next(err);
    }
  },
};
