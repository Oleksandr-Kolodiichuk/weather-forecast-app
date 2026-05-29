import { Router } from 'express';
import { z } from 'zod';
import { WeatherController } from '../controllers/WeatherController';
import { validateRequest } from '../middleware/validateRequest';

const forecastQuerySchema = z.object({
  q: z.string().min(1, 'query is required').max(100),
  days: z.coerce.number().int().min(1).max(7).optional(),
});

export function createWeatherRouter(controller: WeatherController): Router {
  const router = Router();
  router.get(
    '/forecast',
    validateRequest(forecastQuerySchema, 'query'),
    controller.getForecast
  );
  return router;
}