import { useCallback, useState } from 'react';
import { weatherService } from '../services/weatherService';
import { WeatherReport } from '../types/weather';
import { extractErrorMessage } from '../api/client';

interface UseWeatherResult {
  report: WeatherReport | null;
  isLoading: boolean;
  error: string | null;
  search: (query: string, days: number) => Promise<void>;
}

export function useWeather(): UseWeatherResult {
  const [report, setReport] = useState<WeatherReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (query: string, days: number) => {
    if (!query.trim()) {
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const result = await weatherService.getForecast(query, days);
      setReport(result);
    } catch (err) {
      setReport(null);
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { report, isLoading, error, search };
}