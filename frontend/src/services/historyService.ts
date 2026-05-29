import { SearchHistoryItem } from '../types/weather';

const STORAGE_KEY = 'weather_search_history';
const MAX_ENTRIES = 10;

function readFromStorage(): SearchHistoryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as SearchHistoryItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeToStorage(items: SearchHistoryItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

export const historyService = {
  list(): SearchHistoryItem[] {
    return readFromStorage();
  },

  add(entry: Omit<SearchHistoryItem, 'id' | 'searchedAt'>): SearchHistoryItem {
    const existing = readFromStorage();
    const newEntry: SearchHistoryItem = {
      id: Date.now(),
      searchedAt: new Date().toISOString(),
      ...entry,
    };
    const deduplicated = existing.filter(
      (item) => item.city.toLowerCase() !== entry.city.toLowerCase()
    );
    const updated = [newEntry, ...deduplicated].slice(0, MAX_ENTRIES);
    writeToStorage(updated);
    return newEntry;
  },

  remove(id: number): void {
    const existing = readFromStorage();
    writeToStorage(existing.filter((item) => item.id !== id));
  },

  clear(): void {
    writeToStorage([]);
  },
};