import { IWeatherProvider } from '../../domain/providers/IWeatherProvider';
import { WeatherReportDto } from '../dto/WeatherDto';
import { WeatherMapper } from '../mappers/WeatherMapper';

export class WeatherService {
  private readonly weatherProvider: IWeatherProvider;

  constructor(weatherProvider: IWeatherProvider) {
    this.weatherProvider = weatherProvider;
  }

  async getForecast(query: string, days: number): Promise<WeatherReportDto> {
    const normalizedQuery = query.trim();
    const safeDays = Math.min(Math.max(days, 1), 7);
    const report = await this.weatherProvider.getReport(normalizedQuery, safeDays);
    return WeatherMapper.toWeatherReportDto(report);
  }
}
