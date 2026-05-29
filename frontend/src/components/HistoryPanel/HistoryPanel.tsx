import { SearchHistoryItem } from '../../types/weather';

interface HistoryPanelProps {
  history: SearchHistoryItem[];
  onSelect: (query: string) => void;
  onRemove: (id: number) => void;
  onClear: () => void;
}

function formatTime(value: string): string {
  const date = new Date(value);
  return date.toLocaleString('en-US', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function HistoryPanel({
  history,
  onSelect,
  onRemove,
  onClear,
}: HistoryPanelProps) {
  return (
    <div className="history-panel">
      <div className="history-panel__head">
        <h2 className="section-title">Recent searches</h2>
        {history.length > 0 && (
          <button className="btn btn--ghost" type="button" onClick={onClear}>
            Clear
          </button>
        )}
      </div>

      {history.length === 0 && (
        <p className="empty">Your searches will appear here</p>
      )}

      <ul className="history-list">
        {history.map((item) => (
          <li className="history-item" key={item.id}>
            <button
              className="history-item__button"
              type="button"
              onClick={() => onSelect(item.city)}
            >
              <div className="history-item__city">
                {item.city}, {item.country}
              </div>
              <div className="history-item__meta">
                {Math.round(item.temperatureC)}° · {item.condition} ·{' '}
                {formatTime(item.searchedAt)}
              </div>
            </button>
            <button
              className="history-item__remove"
              type="button"
              aria-label="Remove"
              onClick={() => onRemove(item.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}