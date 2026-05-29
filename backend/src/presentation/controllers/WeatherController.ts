import { NextFunction, Request, Response } from 'express';
import { WeatherService } from '../../application/services/WeatherService';

export class WeatherController {
  private readonly weatherService: WeatherService;

  constructor(weatherService: WeatherService) {
    this.weatherService = weatherService;
    this.getForecast = this.getForecast.bind(this);
  }

  async getForecast(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const query = String(req.query.q);
      const days = req.query.days ? Number(req.query.days) : 3;
      const report = await this.weatherService.getForecast(query, days);
      res.status(200).json({ status: 'success', data: report });
    } catch (error) {
      next(error);
    }
  }
}