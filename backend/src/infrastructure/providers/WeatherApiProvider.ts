import axios, { AxiosInstance, AxiosError } from 'axios';
import { IWeatherProvider } from '../../domain/providers/IWeatherProvider';
import { WeatherReport } from '../../domain/entities/Weather';
import { AppError } from '../../presentation/errors/AppError';

interface WeatherApiCondition {
  text: string;
  icon: string;
}

interface WeatherApiCurrent {
  temp_c: number;
  feelslike_c: number;
  condition: WeatherApiCondition;
  humidity: number;
  wind_kph: number;
  wind_dir: string;
  pressure_mb: number;
  uv: number;
  is_day: number;
}

interface WeatherApiLocation {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  localtime: string;
}

interface WeatherApiForecastDay {
  date: string;
  day: {
    maxtemp_c: number;
    mintemp_c: number;
    avgtemp_c: number;
    maxwind_kph: number;
    avghumidity: number;
    daily_chance_of_rain: number;
    condition: WeatherApiCondition;
  };
  astro: {
    sunrise: string;
    sunset: string;
  };
}

interface WeatherApiResponse {
  location: WeatherApiLocation;
  current: WeatherApiCurrent;
  forecast: {
    forecastday: WeatherApiForecastDay[];
  };
}

interface WeatherApiErrorBody {
  error?: {
    code: number;
    message: string;
  };
}

export class WeatherApiProvider implements IWeatherProvider {
  private readonly http: AxiosInstance;
  private readonly apiKey: string;

  constructor(apiKey: string, baseUrl: string) {
    this.apiKey = apiKey;
    this.http = axios.create({
      baseURL: baseUrl,
      timeout: 8000,
    });
  }

  async getReport(query: string, days: number): Promise<WeatherReport> {
    try {
      const response = await this.http.get<WeatherApiResponse>('/forecast.json', {
        params: {
          key: this.apiKey,
          q: query,
          days,
          aqi: 'no',
          alerts: 'no',
        },
      });
      return this.mapResponse(response.data);
    } catch (error) {
      throw this.translateError(error);
    }
  }

  private mapResponse(data: WeatherApiResponse): WeatherReport {
    return {
      current: {
        city: data.location.name,
        region: data.location.region,
        country: data.location.country,
        latitude: data.location.lat,
        longitude: data.location.lon,
        localTime: data.location.localtime,
        temperatureC: data.current.temp_c,
        feelsLikeC: data.current.feelslike_c,
        condition: data.current.condition.text,
        conditionIcon: this.normalizeIcon(data.current.condition.icon),
        humidity: data.current.humidity,
        windKph: data.current.wind_kph,
        windDirection: data.current.wind_dir,
        pressureMb: data.current.pressure_mb,
        uvIndex: data.current.uv,
        isDay: data.current.is_day === 1,
      },
      forecast: data.forecast.forecastday.map((entry) => ({
        date: entry.date,
        maxTempC: entry.day.maxtemp_c,
        minTempC: entry.day.mintemp_c,
        avgTempC: entry.day.avgtemp_c,
        condition: entry.day.condition.text,
        conditionIcon: this.normalizeIcon(entry.day.condition.icon),
        chanceOfRain: entry.day.daily_chance_of_rain,
        maxWindKph: entry.day.maxwind_kph,
        avgHumidity: entry.day.avghumidity,
        sunrise: entry.astro.sunrise,
        sunset: entry.astro.sunset,
      })),
    };
  }

  private normalizeIcon(icon: string): string {
    if (icon.startsWith('http')) {
      return icon;
    }
    return `https:${icon}`;
  }

  private translateError(error: unknown): AppError {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<WeatherApiErrorBody>;
      const status = axiosError.response?.status;
      const apiMessage = axiosError.response?.data?.error?.message;

      if (status === 400) {
        return new AppError(apiMessage ?? 'Location not found', 404);
      }
      if (status === 401 || status === 403) {
        return new AppError('Weather API authentication failed', 502);
      }
      if (axiosError.code === 'ECONNABORTED') {
        return new AppError('Weather API request timed out', 504);
      }
      return new AppError(apiMessage ?? 'Weather API is unavailable', 502);
    }
    return new AppError('Unexpected error while fetching weather data', 500);
  }
}