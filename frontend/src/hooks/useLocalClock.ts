import { useEffect, useState } from 'react';

function parseLocalTime(localTime: string): number {
  const normalized = localTime.replace(' ', 'T');
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? Date.now() : parsed;
}

export function useLocalClock(localTime: string | null): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    if (!localTime) {
      setNow(null);
      return;
    }
    const base = parseLocalTime(localTime);
    const mountedAt = Date.now();
    setNow(new Date(base));
    const interval = setInterval(() => {
      setNow(new Date(base + (Date.now() - mountedAt)));
    }, 1000);
    return () => clearInterval(interval);
  }, [localTime]);

  return now;
}