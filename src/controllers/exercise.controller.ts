import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { exerciseRepository } from '../repositories/exercise.repository';
import { ExerciseCategory } from '@prisma/client';
import { notFound, forbidden } from '../utils/errors';

export const exerciseController = {
  async list(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { category, search, muscleGroup } = req.query as Record<string, string | undefined>;
      const exercises = await exerciseRepository.findAll({
        userId: req.user!.userId,
        category: category as ExerciseCategory | undefined,
        search,
        muscleGroup,
      });
      res.json({ success: true, data: exercises });
    } catch (err) {
      next(err);
    }
  },

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name, category, muscleGroup } = req.body;
      const exercise = await exerciseRepository.create({
        name,
        category: category as ExerciseCategory,
        muscleGroup,
        userId: req.user!.userId,
      });
      res.status(201).json({ success: true, data: exercise });
    } catch (err) {
      next(err);
    }
  },

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const exercise = await exerciseRepository.findById(parseInt(req.params.id));
      if (!exercise) throw notFound('Exercise');
      if (exercise.userId !== req.user!.userId) throw forbidden();
      await exerciseRepository.softDelete(exercise.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
