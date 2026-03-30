import { Router } from 'express';
import { cardioController } from '../controllers/cardio.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createCardioSchema, listCardioSchema, cardioIdSchema } from '../schemas/cardio.schema';

const router = Router();

router.use(authMiddleware);

router.get('/', validate(listCardioSchema), cardioController.list);
router.post('/', validate(createCardioSchema), cardioController.create);
router.get('/:id', validate(cardioIdSchema), cardioController.getById);

export default router;
