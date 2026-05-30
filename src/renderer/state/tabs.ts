export type TabKind = 'start' | 'settings' | 'web' | 'error';

export interface BrowserTab {
  id: string;
  title: string;
  url: string;
  kind: TabKind;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  error?: string;
}

export const createTab = (url = 'zerovex://start'): BrowserTab => ({
  id: crypto.randomUUID(),
  title: url === 'zerovex://settings' ? 'Settings' : url === 'zerovex://start' ? 'Start Page' : 'Loading',
  url,
  kind: url === 'zerovex://settings' ? 'settings' : url === 'zerovex://start' ? 'start' : 'web',
  isLoading: false,
  canGoBack: false,
  canGoForward: false,
});
