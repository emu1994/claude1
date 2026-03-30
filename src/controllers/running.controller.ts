import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { runningRepository } from '../repositories/running.repository';
import { parsePagination, paginate } from '../utils/pagination';
import { notFound } from '../utils/errors';

export const runningController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const query = req.query as Record<string, string | undefined>;
      const pagination = parsePagination(query);
      const { items, total } = await runningRepository.findMany(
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
      const { trainedAt, distanceKm, durationSec, avgPaceSec, avgHeartRate, elevationM } =
        req.body;
      const session = await runningRepository.create({
        userId: req.user!.userId,
        trainedAt: new Date(trainedAt),
        distanceKm,
        durationSec,
        avgPaceSec,
        avgHeartRate,
        elevationM,
      });
      res.status(201).json({ success: true, data: session });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const session = await runningRepository.findById(
        parseInt(req.params.id),
        req.user!.userId
      );
      if (!session) throw notFound('RunningSession');
      res.json({ success: true, data: session });
    } catch (err) {
      next(err);
    }
  },
};
