import { WeatherReport } from '../../domain/entities/Weather';
import { WeatherReportDto } from '../dto/WeatherDto';

export class WeatherMapper {
  static toWeatherReportDto(report: WeatherReport): WeatherReportDto {
    return {
      current: {
        city: report.current.city,
        region: report.current.region,
        country: report.current.country,
        latitude: report.current.latitude,
        longitude: report.current.longitude,
        localTime: report.current.localTime,
        temperatureC: report.current.temperatureC,
        feelsLikeC: report.current.feelsLikeC,
        condition: report.current.condition,
        conditionIcon: report.current.conditionIcon,
        humidity: report.current.humidity,
        windKph: report.current.windKph,
        windDirection: report.current.windDirection,
        pressureMb: report.current.pressureMb,
        uvIndex: report.current.uvIndex,
        isDay: report.current.isDay,
      },
      forecast: report.forecast.map((day) => ({
        date: day.date,
        maxTempC: day.maxTempC,
        minTempC: day.minTempC,
        avgTempC: day.avgTempC,
        condition: day.condition,
        conditionIcon: day.conditionIcon,
        chanceOfRain: day.chanceOfRain,
        maxWindKph: day.maxWindKph,
        avgHumidity: day.avgHumidity,
        sunrise: day.sunrise,
        sunset: day.sunset,
      })),
    };
  }
}