import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { bodyMetricsRepository } from '../repositories/body-metrics.repository';
import { parsePagination, paginate } from '../utils/pagination';

export const bodyMetricsController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query = req.query as Record<string, string | undefined>;
      const pagination = parsePagination(query);
      const { items, total } = await bodyMetricsRepository.findMany(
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
      const { measuredAt, weightKg, bodyFatPct, muscleMassKg } = req.body;
      const metric = await bodyMetricsRepository.create({
        userId: req.user!.userId,
        measuredAt: new Date(measuredAt),
        weightKg,
        bodyFatPct,
        muscleMassKg,
      });
      res.status(201).json({ success: true, data: metric });
    } catch (err) {
      next(err);
    }
  },
};
