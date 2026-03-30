import { Router } from 'express';
import { runningController } from '../controllers/running.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createRunningSchema, listRunningSchema, runningIdSchema } from '../schemas/running.schema';

const router = Router();

router.use(authMiddleware);

router.get('/', validate(listRunningSchema), runningController.list);
router.post('/', validate(createRunningSchema), runningController.create);
router.get('/:id', validate(runningIdSchema), runningController.getById);

export default router;
