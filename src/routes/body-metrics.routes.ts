import { Router } from 'express';
import { bodyMetricsController } from '../controllers/body-metrics.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createBodyMetricSchema, listBodyMetricsSchema } from '../schemas/body-metrics.schema';

const router = Router();

router.use(authMiddleware);

router.get('/', validate(listBodyMetricsSchema), bodyMetricsController.list);
router.post('/', validate(createBodyMetricSchema), bodyMetricsController.create);

export default router;
