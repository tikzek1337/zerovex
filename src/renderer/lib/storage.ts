import type { StoredBookmark, StoredSettings } from '../../main/store';

export const readSettings = (): Promise<StoredSettings> => window.zerovex.getSettings();
export const writeSettings = (settings: StoredSettings): Promise<StoredSettings> => window.zerovex.setSettings(settings);
export const readBookmarks = (): Promise<StoredBookmark[]> => window.zerovex.getBookmarks();
export const writeBookmarks = (bookmarks: StoredBookmark[]): Promise<StoredBookmark[]> => window.zerovex.setBookmarks(bookmarks);
