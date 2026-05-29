import { Router } from 'express';
import { WeatherController } from '../controllers/WeatherController';
import { createWeatherRouter } from './weather.routes';

interface RouterDependencies {
  weatherController: WeatherController;
}

export function createApiRouter(deps: RouterDependencies): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.status(200).json({ status: 'success', data: { uptime: process.uptime() } });
  });

  router.use('/weather', createWeatherRouter(deps.weatherController));

  return router;
}