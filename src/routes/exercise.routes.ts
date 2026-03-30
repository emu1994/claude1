import { Router } from 'express';
import { exerciseController } from '../controllers/exercise.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createExerciseSchema, listExercisesSchema } from '../schemas/exercise.schema';

const router = Router();

router.use(authMiddleware);

router.get('/', validate(listExercisesSchema), exerciseController.list);
router.post('/', validate(createExerciseSchema), exerciseController.create);
router.delete('/:id', exerciseController.delete);

export default router;
