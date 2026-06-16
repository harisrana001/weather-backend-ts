import { Router } from 'express';
import { query } from 'express-validator';
import * as controller from '../controllers/weatherController';
import { handleValidation } from '../middleware/validate';
import asyncWrapper from '../middleware/asyncWrapper';

const router = Router();

router.get(
  '/',
  [query('q').trim().notEmpty().withMessage('City name is required').isLength({ max: 100 })],
  handleValidation,
  asyncWrapper(controller.getWeather)
);

router.get(
  '/search',
  [query('q').trim().isLength({ min: 2, max: 100 }).withMessage('Query must be 2–100 characters')],
  handleValidation,
  asyncWrapper(controller.searchCities)
);

export default router;
