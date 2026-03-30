import { Router } from 'express';
import { workoutController } from '../controllers/workout.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createWorkoutSchema,
  updateWorkoutSchema,
  workoutIdSchema,
  listWorkoutsSchema,
} from '../schemas/workout.schema';

const router = Router();

router.use(authMiddleware);

router.get('/', validate(listWorkoutsSchema), workoutController.list);
router.post('/', validate(createWorkoutSchema), workoutController.create);
router.get('/:id', validate(workoutIdSchema), workoutController.getById);
router.put('/:id', validate(updateWorkoutSchema), workoutController.update);
router.delete('/:id', validate(workoutIdSchema), workoutController.delete);

export default router;
