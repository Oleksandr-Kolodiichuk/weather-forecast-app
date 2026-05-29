import { fetchForecast } from '../api/weatherApi';
import { WeatherReport } from '../types/weather';

export const weatherService = {
  getForecast(query: string, days: number): Promise<WeatherReport> {
    return fetchForecast(query, days);
  },
};