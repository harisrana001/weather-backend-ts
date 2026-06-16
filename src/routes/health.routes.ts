import { Router } from 'express';
import * as controller from '../controllers/healthController';
import asyncWrapper from '../middleware/asyncWrapper';

const router = Router();

router.get('/', asyncWrapper(controller.healthCheck));

export default router;
