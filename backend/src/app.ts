import express, { Application } from 'express';
import cors from 'cors';
import { env } from './config/env';
import { WeatherApiProvider } from './infrastructure/providers/WeatherApiProvider';
import { WeatherService } from './application/services/WeatherService';
import { WeatherController } from './presentation/controllers/WeatherController';
import { createApiRouter } from './presentation/routes';
import { errorHandler, notFoundHandler } from './presentation/middleware/errorHandler';

export function createApp(): Application {
  const app = express();

  app.use(cors({ origin: env.corsOrigin }));
  app.use(express.json());

  const weatherProvider = new WeatherApiProvider(
    env.weatherApi.key,
    env.weatherApi.baseUrl
  );
  const weatherService = new WeatherService(weatherProvider);
  const weatherController = new WeatherController(weatherService);

  app.use('/api', createApiRouter({ weatherController }));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}