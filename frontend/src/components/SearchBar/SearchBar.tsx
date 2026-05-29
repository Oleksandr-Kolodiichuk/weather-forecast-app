import { FormEvent, useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string, days: number) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [days, setDays] = useState(3);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSearch(query, days);
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        className="search-bar__input"
        type="text"
        value={query}
        placeholder="Enter a city, e.g. London"
        onChange={(event) => setQuery(event.target.value)}
      />
      <select
        className="search-bar__select"
        value={days}
        onChange={(event) => setDays(Number(event.target.value))}
      >
        <option value={1}>1 day</option>
        <option value={2}>2 days</option>
        <option value={3}>3 days</option>
      </select>
      <button className="btn btn--primary" type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Forecast'}
      </button>
    </form>
  );
}