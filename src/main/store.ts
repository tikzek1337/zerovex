export type ThemeMode = 'dark' | 'light';
export type SearchEngineId = 'duckduckgo' | 'brave' | 'startpage' | 'google' | 'bing' | 'yandex' | 'qwant';

export interface StoredBookmark {
  id: string;
  title: string;
  url: string;
}

export interface StoredSettings {
  appearance: {
    theme: ThemeMode;
    blur: number;
    glow: number;
    compact: boolean;
  };
  privacy: {
    trackingProtection: boolean;
    adBlockEnabled: boolean;
  };
  search: {
    engine: SearchEngineId;
  };
  startPage: {
    quickSitesEnabled: boolean;
  };
}

export interface StoreSchema {
  firstRun: boolean;
  welcomeVersion: string;
  settings: StoredSettings;
  bookmarks: StoredBookmark[];
  quickSites: StoredBookmark[];
  history: StoredHistoryEntry[];
}

export interface StoredHistoryEntry {
  id: string;
  title: string;
  url: string;
  visits: number;
  lastVisitedAt: number;
}

export const defaultStore: StoreSchema = {
  firstRun: true,
  welcomeVersion: '',
  settings: {
    appearance: {
      theme: 'dark',
      blur: 18,
      glow: 0.72,
      compact: false,
    },
    privacy: {
      trackingProtection: true,
      adBlockEnabled: true,
    },
    search: {
      engine: 'duckduckgo',
    },
    startPage: {
      quickSitesEnabled: false,
    },
  },
  bookmarks: [
    { id: 'apps', title: 'Apps', url: 'zerovex://start' },
    { id: 'behance', title: 'Behance', url: 'https://www.behance.net' },
    { id: 'dribbble', title: 'Dribbble', url: 'https://dribbble.com' },
    { id: 'awwwards', title: 'Awwwards', url: 'https://www.awwwards.com' },
    { id: 'github', title: 'GitHub', url: 'https://github.com/tikzek1337/zerovex' },
  ],
  quickSites: [],
  history: [],
};
