export interface CurrentWeatherDto {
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

export interface ForecastDayDto {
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

export interface WeatherReportDto {
  current: CurrentWeatherDto;
  forecast: ForecastDayDto[];
}