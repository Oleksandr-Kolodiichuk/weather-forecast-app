import { useCallback, useEffect, useState } from 'react';
import { historyService } from '../services/historyService';
import { SearchHistoryItem, WeatherReport } from '../types/weather';

interface UseHistoryResult {
  history: SearchHistoryItem[];
  recordSearch: (report: WeatherReport) => void;
  remove: (id: number) => void;
  clear: () => void;
}

export function useHistory(): UseHistoryResult {
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);

  useEffect(() => {
    setHistory(historyService.list());
  }, []);

  const recordSearch = useCallback((report: WeatherReport) => {
    historyService.add({
      query: report.current.city,
      city: report.current.city,
      country: report.current.country,
      temperatureC: report.current.temperatureC,
      condition: report.current.condition,
    });
    setHistory(historyService.list());
  }, []);

  const remove = useCallback((id: number) => {
    historyService.remove(id);
    setHistory(historyService.list());
  }, []);

  const clear = useCallback(() => {
    historyService.clear();
    setHistory(historyService.list());
  }, []);

  return { history, recordSearch, remove, clear };
}