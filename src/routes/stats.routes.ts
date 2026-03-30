import { Router } from 'express';
import { statsController } from '../controllers/stats.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { weeklySummarySchema, exerciseProgressSchema } from '../schemas/stats.schema';

const router = Router();

router.use(authMiddleware);

router.get('/summary', validate(weeklySummarySchema), statsController.summary);
router.get('/progress/:exerciseId', validate(exerciseProgressSchema), statsController.exerciseProgress);

export default router;
