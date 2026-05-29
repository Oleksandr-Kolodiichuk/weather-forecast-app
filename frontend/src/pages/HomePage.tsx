import { useCallback, useEffect, useRef } from 'react';
import { SearchBar } from '../components/SearchBar/SearchBar';
import { WeatherCard } from '../components/WeatherCard/WeatherCard';
import { ForecastList } from '../components/ForecastList/ForecastList';
import { HistoryPanel } from '../components/HistoryPanel/HistoryPanel';
import { Loader } from '../components/Loader/Loader';
import { WeatherEffect } from '../components/WeatherEffect/WeatherEffect';
import { useWeather } from '../hooks/useWeather';
import { useHistory } from '../hooks/useHistory';
import { classifyCondition } from '../utils/weatherCondition';

export function HomePage() {
  const { report, isLoading, error, search } = useWeather();
  const { history, recordSearch, remove, clear } = useHistory();
  const lastDaysRef = useRef(3);
  const lastReportIdRef = useRef<string | null>(null);

  const handleSearch = useCallback(
    async (query: string, days: number) => {
      lastDaysRef.current = days;
      await search(query, days);
    },
    [search]
  );

  const handleHistorySelect = useCallback(
    (query: string) => {
      void handleSearch(query, lastDaysRef.current);
    },
    [handleSearch]
  );

  useEffect(() => {
    void search('London', 3);
  }, [search]);

  useEffect(() => {
    const isDay = report?.current.isDay ?? false;
    document.body.classList.remove('theme-day', 'theme-night');
    document.body.classList.add(isDay ? 'theme-day' : 'theme-night');
  }, [report]);

  useEffect(() => {
    if (!report) {
      return;
    }
    const reportId = `${report.current.city}-${report.current.localTime}`;
    if (reportId === lastReportIdRef.current) {
      return;
    }
    lastReportIdRef.current = reportId;
    recordSearch(report);
  }, [report, recordSearch]);

  const effectType = report ? classifyCondition(report.current.condition) : 'clear';
  const isDay = report?.current.isDay ?? false;

  return (
    <div className="app-shell">
      <div className="bg" aria-hidden="true">
        <div className="bg__night" />
        <div className="bg__day" />
      </div>
      {report && <WeatherEffect type={effectType} isDay={isDay} />}

      <header className="app-header">
        <span className="app-header__eyebrow">Weather forecast</span>
        <h1 className="app-header__title">
          Discover the <em>weather</em> anywhere
        </h1>
      </header>

      <div className="layout">
        <section className="panel">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />

          {isLoading && <Loader label="Fetching forecast" />}
          {error && <div className="state-message state-message--error">{error}</div>}

          {report && !isLoading && (
            <>
              <WeatherCard current={report.current} />
              <ForecastList days={report.forecast} />
            </>
          )}
        </section>

        <aside>
          <HistoryPanel
            history={history}
            onSelect={handleHistorySelect}
            onRemove={remove}
            onClear={clear}
          />
        </aside>
      </div>

      <footer className="app-footer">
        <span className="app-footer__name">Oleksandr Kolodiichuk</span>
        <span className="app-footer__sep">·</span>
        <span className="app-footer__year">2026</span>
      </footer>
    </div>
  );
}