import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { workoutService } from '../services/workout.service';

export const workoutController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const result = await workoutService.list(req.user!.userId, req.query as Record<string, string>);
      res.json({ success: true, data: result });
    } catch (err) {
      next(err);
    }
  },

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const workout = await workoutService.getById(parseInt(req.params.id), req.user!.userId);
      res.json({ success: true, data: workout });
    } catch (err) {
      next(err);
    }
  },

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const workout = await workoutService.create(req.user!.userId, req.body);
      res.status(201).json({ success: true, data: workout });
    } catch (err) {
      next(err);
    }
  },

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const workout = await workoutService.update(
        parseInt(req.params.id),
        req.user!.userId,
        req.body
      );
      res.json({ success: true, data: workout });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await workoutService.delete(parseInt(req.params.id), req.user!.userId);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
