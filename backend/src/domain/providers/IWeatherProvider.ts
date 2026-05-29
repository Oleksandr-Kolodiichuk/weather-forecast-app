import { WeatherReport } from '../entities/Weather';

export interface IWeatherProvider {
  getReport(query: string, days: number): Promise<WeatherReport>;
}