import type { StoredBookmark } from '../../main/store';

export const createBookmark = (title: string, url: string): StoredBookmark => ({
  id: crypto.randomUUID(),
  title: title.trim() || 'Untitled',
  url: url.trim(),
});
