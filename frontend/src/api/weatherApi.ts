import { apiClient } from './client';
import { ApiResponse, WeatherReport } from '../types/weather';

export async function fetchForecast(
  query: string,
  days: number
): Promise<WeatherReport> {
  const response = await apiClient.get<ApiResponse<WeatherReport>>(
    '/weather/forecast',
    { params: { q: query, days } }
  );
  return response.data.data;
}