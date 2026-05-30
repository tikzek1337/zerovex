import { contextBridge, ipcRenderer } from 'electron';
import type { StoredBookmark, StoredHistoryEntry, StoredSettings } from '../main/store.js';

export interface ZeroVexApi {
  getVersion: () => Promise<string>;
  getSettings: () => Promise<StoredSettings>;
  setSettings: (settings: StoredSettings) => Promise<StoredSettings>;
  getFirstRun: () => Promise<boolean>;
  setFirstRun: (firstRun: boolean) => Promise<boolean>;
  getBookmarks: () => Promise<StoredBookmark[]>;
  setBookmarks: (bookmarks: StoredBookmark[]) => Promise<StoredBookmark[]>;
  getQuickSites: () => Promise<StoredBookmark[]>;
  setQuickSites: (quickSites: StoredBookmark[]) => Promise<StoredBookmark[]>;
  getHistory: () => Promise<StoredHistoryEntry[]>;
  recordHistory: (entry: Omit<StoredHistoryEntry, 'visits' | 'lastVisitedAt'>) => Promise<boolean>;
  clearHistory: () => Promise<StoredHistoryEntry[]>;
  clearBrowsingData: () => Promise<boolean>;
}

const api: ZeroVexApi = {
  getVersion: () => ipcRenderer.invoke('app:get-version') as Promise<string>,
  getSettings: () => ipcRenderer.invoke('store:get-settings') as Promise<StoredSettings>,
  setSettings: (settings) => ipcRenderer.invoke('store:set-settings', settings) as Promise<StoredSettings>,
  getFirstRun: () => ipcRenderer.invoke('store:get-first-run') as Promise<boolean>,
  setFirstRun: (firstRun) => ipcRenderer.invoke('store:set-first-run', firstRun) as Promise<boolean>,
  getBookmarks: () => ipcRenderer.invoke('store:get-bookmarks') as Promise<StoredBookmark[]>,
  setBookmarks: (bookmarks) => ipcRenderer.invoke('store:set-bookmarks', bookmarks) as Promise<StoredBookmark[]>,
  getQuickSites: () => ipcRenderer.invoke('store:get-quick-sites') as Promise<StoredBookmark[]>,
  setQuickSites: (quickSites) => ipcRenderer.invoke('store:set-quick-sites', quickSites) as Promise<StoredBookmark[]>,
  getHistory: () => ipcRenderer.invoke('store:get-history') as Promise<StoredHistoryEntry[]>,
  recordHistory: (entry) => ipcRenderer.invoke('store:record-history', entry) as Promise<boolean>,
  clearHistory: () => ipcRenderer.invoke('store:clear-history') as Promise<StoredHistoryEntry[]>,
  clearBrowsingData: () => ipcRenderer.invoke('privacy:clear-data') as Promise<boolean>,
};

contextBridge.exposeInMainWorld('zerovex', api);
