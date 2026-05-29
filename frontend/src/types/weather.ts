export interface CurrentWeather {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
  localTime: string;
  temperatureC: number;
  feelsLikeC: number;
  condition: string;
  conditionIcon: string;
  humidity: number;
  windKph: number;
  windDirection: string;
  pressureMb: number;
  uvIndex: number;
  isDay: boolean;
}

export interface ForecastDay {
  date: string;
  maxTempC: number;
  minTempC: number;
  avgTempC: number;
  condition: string;
  conditionIcon: string;
  chanceOfRain: number;
  maxWindKph: number;
  avgHumidity: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherReport {
  current: CurrentWeather;
  forecast: ForecastDay[];
}

export interface SearchHistoryItem {
  id: number;
  query: string;
  city: string;
  country: string;
  temperatureC: number;
  condition: string;
  searchedAt: string;
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data: T;
  message?: string;
}