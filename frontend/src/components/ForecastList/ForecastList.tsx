import { ForecastDay } from '../../types/weather';

interface ForecastListProps {
  days: ForecastDay[];
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function formatWeekday(dateString: string): string {
  const date = new Date(dateString);
  return WEEKDAYS[date.getDay()];
}

function formatDay(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
}

export function ForecastList({ days }: ForecastListProps) {
  return (
    <div className="forecast">
      <h2 className="section-title">Daily forecast</h2>
      <div className="forecast-track">
        {days.map((day) => (
          <div className="fcard" key={day.date}>
            <div className="fcard__day">{formatWeekday(day.date)}</div>
            <div className="fcard__date">{formatDay(day.date)}</div>
            <img
              className="fcard__icon"
              src={day.conditionIcon}
              alt={day.condition}
            />
            <div className="fcard__temps">
              <span className="fcard__max">{Math.round(day.maxTempC)}°</span>
              <span className="fcard__min">{Math.round(day.minTempC)}°</span>
            </div>
            <div className="fcard__rain">{day.chanceOfRain}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}