import type { SearchEngineId } from '../../main/store';

export interface SearchEngine {
  id: SearchEngineId;
  label: string;
  url: string;
}

export const searchEngines: SearchEngine[] = [
  { id: 'duckduckgo', label: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=' },
  { id: 'brave', label: 'Brave Search', url: 'https://search.brave.com/search?q=' },
  { id: 'startpage', label: 'Startpage', url: 'https://www.startpage.com/do/search?query=' },
  { id: 'google' as SearchEngineId, label: 'Google', url: 'https://www.google.com/search?q=' },
  { id: 'bing' as SearchEngineId, label: 'Bing', url: 'https://www.bing.com/search?q=' },
  { id: 'yandex' as SearchEngineId, label: 'Yandex', url: 'https://yandex.com/search/?text=' },
  { id: 'qwant' as SearchEngineId, label: 'Qwant', url: 'https://www.qwant.com/?q=' },
];

export const getSearchEngine = (id: SearchEngineId): SearchEngine =>
  searchEngines.find((engine) => engine.id === id) ?? searchEngines[0];
