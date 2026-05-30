import type { SearchEngineId } from '../../main/store';
import { getSearchEngine } from './search';

const protocolPattern = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//;
const localhostPattern = /^(localhost|127\.0\.0\.1)(:\d+)?(\/.*)?$/;
const domainPattern = /^(?=.{1,253}$)(?!-)[a-zA-Z0-9-]{1,63}(?<!-)(\.(?!-)[a-zA-Z0-9-]{1,63}(?<!-))+(?::\d+)?(\/.*)?$/;

export const isInternalUrl = (url: string): boolean => url === 'zerovex://start' || url === 'zerovex://settings';

export const normalizeInputToUrl = (rawInput: string, searchEngine: SearchEngineId): string => {
  const input = rawInput.trim();
  if (!input) return 'zerovex://start';
  if (input === 'zvx:settings') return 'zerovex://settings';
  if (input === 'zvx:start') return 'zerovex://start';
  if (protocolPattern.test(input)) return input;
  if (localhostPattern.test(input)) return `http://${input}`;
  if (domainPattern.test(input) && !input.includes(' ')) return `https://${input}`;
  return `${getSearchEngine(searchEngine).url}${encodeURIComponent(input)}`;
};

export const displayUrl = (url: string): string => {
  if (url === 'zerovex://start') return 'Start Page';
  if (url === 'zerovex://settings') return 'Settings';
  return url;
};
