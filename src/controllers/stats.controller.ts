import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { statsService } from '../services/stats.service';

export const statsController = {
  async summary(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const weeks = parseInt((req.query.weeks as string) || '12', 10);
      const data = await statsService.weeklySummary(req.user!.userId, weeks);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },

  async exerciseProgress(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const exerciseId = parseInt(req.params.exerciseId);
      const months = parseInt((req.query.months as string) || '6', 10);
      const data = await statsService.exerciseProgress(req.user!.userId, exerciseId, months);
      res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  },
};
