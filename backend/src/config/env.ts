import dotenv from 'dotenv';

dotenv.config();

function required(key: string): string {
  const value = process.env[key];
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function optional(key: string, fallback: string): string {
  const value = process.env[key];
  return value === undefined || value === '' ? fallback : value;
}

export const env = {
  nodeEnv: optional('NODE_ENV', 'development'),
  port: Number(optional('PORT', '4000')),
  weatherApi: {
    key: required('WEATHER_API_KEY'),
    baseUrl: optional('WEATHER_API_BASE_URL', 'https://api.weatherapi.com/v1'),
  },
  corsOrigin: optional('CORS_ORIGIN', 'http://localhost:8080'),
} as const;