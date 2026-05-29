import { CurrentWeather } from '../../types/weather';
import { useLocalClock } from '../../hooks/useLocalClock';

interface WeatherCardProps {
  current: CurrentWeather;
}

function formatClock(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

export function WeatherCard({ current }: WeatherCardProps) {
  const modifier = current.isDay ? 'weather-card--day' : 'weather-card--night';
  const clock = useLocalClock(current.localTime);

  return (
    <div className={`weather-card ${modifier}`}>
      <div className="weather-card__head">
        <div>
          <div className="weather-card__location">
            {current.region ? `${current.region}, ` : ''}
            {current.country}
          </div>
          <div className="weather-card__city">{current.city}</div>
        </div>
        <div className="weather-card__clock">
          <span className="weather-card__clock-label">Local time</span>
          <span className="weather-card__clock-value">
            {clock ? formatClock(clock) : '—'}
          </span>
        </div>
      </div>

      <div className="weather-card__main">
        <img
          className="weather-card__icon"
          src={current.conditionIcon}
          alt={current.condition}
        />
        <div className="weather-card__temp">{Math.round(current.temperatureC)}°</div>
        <div className="weather-card__summary">
          <div className="weather-card__condition">{current.condition}</div>
          <div className="weather-card__feels">
            Feels like {Math.round(current.feelsLikeC)}°
          </div>
        </div>
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="metric__label">Humidity</div>
          <div className="metric__value">{current.humidity}%</div>
        </div>
        <div className="metric">
          <div className="metric__label">Wind</div>
          <div className="metric__value">{Math.round(current.windKph)} km/h</div>
        </div>
        <div className="metric">
          <div className="metric__label">Pressure</div>
          <div className="metric__value">{Math.round(current.pressureMb)} mbar</div>
        </div>
        <div className="metric">
          <div className="metric__label">UV index</div>
          <div className="metric__value">{current.uvIndex}</div>
        </div>
      </div>
    </div>
  );
}