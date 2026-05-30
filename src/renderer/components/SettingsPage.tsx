import { useState } from 'react';
import type { FormEvent } from 'react';
import type { StoredBookmark, StoredHistoryEntry, StoredSettings } from '../../main/store';
import { clearBrowsingData } from '../lib/privacy';
import { searchEngines } from '../lib/search';
import { createBookmark } from '../state/bookmarks';
import { Icon } from './Icon';
import { SearchEnginePicker } from './SearchEnginePicker';

interface SettingsPageProps {
  settings: StoredSettings;
  bookmarks: StoredBookmark[];
  quickSites: StoredBookmark[];
  history: StoredHistoryEntry[];
  version: string;
  onSettingsChange: (settings: StoredSettings) => void;
  onBookmarksChange: (bookmarks: StoredBookmark[]) => void;
  onQuickSitesChange: (quickSites: StoredBookmark[]) => void;
  onHistoryCleared: () => void;
  onNavigate: (url: string) => void;
}

export const SettingsPage = ({ settings, bookmarks, quickSites, history, version, onSettingsChange, onBookmarksChange, onQuickSitesChange, onHistoryCleared, onNavigate }: SettingsPageProps) => {
  const [bookmarkTitle, setBookmarkTitle] = useState('');
  const [bookmarkUrl, setBookmarkUrl] = useState('');
  const [siteTitle, setSiteTitle] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [clearState, setClearState] = useState<'idle' | 'done'>('idle');

  const updateSettings = (next: StoredSettings) => onSettingsChange(next);

  const addBookmark = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!bookmarkUrl.trim()) return;
    onBookmarksChange([...bookmarks, createBookmark(bookmarkTitle, bookmarkUrl)]);
    setBookmarkTitle('');
    setBookmarkUrl('');
  };

  const removeBookmark = (id: string) => {
    onBookmarksChange(bookmarks.filter((bookmark) => bookmark.id !== id));
  };

  const addQuickSite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!siteUrl.trim()) return;
    onQuickSitesChange([...quickSites, createBookmark(siteTitle, siteUrl)]);
    setSiteTitle('');
    setSiteUrl('');
  };

  const clearData = async () => {
    await clearBrowsingData();
    await window.zerovex.clearHistory();
    onHistoryCleared();
    setClearState('done');
    window.setTimeout(() => setClearState('idle'), 1800);
  };

  return (
    <main className="settings-page">
      <header className="settings-header">
        <div>
          <p className="eyebrow">Local-first control deck</p>
          <h1>Settings</h1>
        </div>
        <div className="settings-badge">
          <Icon name="shield" />
          <span>No telemetry</span>
        </div>
      </header>

      <section className="settings-grid">
        <article className="settings-panel">
          <h2>Appearance</h2>
          <label className="setting-row">
            <span>Theme</span>
            <select
              value={settings.appearance.theme}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  appearance: { ...settings.appearance, theme: event.currentTarget.value === 'light' ? 'light' : 'dark' },
                })
              }
            >
              <option value="dark">Obsidian dark</option>
              <option value="light">Cold silver light</option>
            </select>
          </label>
          <label className="setting-row">
            <span>Blur intensity</span>
            <input
              type="range"
              min="8"
              max="28"
              value={settings.appearance.blur}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  appearance: { ...settings.appearance, blur: Number(event.currentTarget.value) },
                })
              }
            />
          </label>
          <label className="setting-row">
            <span>Glow intensity</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={settings.appearance.glow}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  appearance: { ...settings.appearance, glow: Number(event.currentTarget.value) },
                })
              }
            />
          </label>
          <label className="switch-row">
            <span>Compact mode</span>
            <input
              type="checkbox"
              checked={settings.appearance.compact}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  appearance: { ...settings.appearance, compact: event.currentTarget.checked },
                })
              }
            />
          </label>
        </article>

        <article className="settings-panel">
          <h2>Privacy</h2>
          <div className="setting-note">
            <strong>History is always local</strong>
            <span>{history.length} saved page entries. You can clear it any time.</span>
          </div>
          <label className="switch-row">
            <span>Tracking protection</span>
            <input
              type="checkbox"
              checked={settings.privacy.trackingProtection}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  privacy: { ...settings.privacy, trackingProtection: event.currentTarget.checked },
                })
              }
            />
          </label>
          <label className="switch-row">
            <span>Ad blocking</span>
            <input
              type="checkbox"
              checked={settings.privacy.adBlockEnabled}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  privacy: { ...settings.privacy, adBlockEnabled: event.currentTarget.checked },
                })
              }
            />
          </label>
          <button className="secondary-button" type="button" onClick={clearData}>
            {clearState === 'done' ? 'History and data cleared' : 'Clear history and browsing data'}
          </button>
          <p className="muted">ZeroVex disables app telemetry. External sites can still set cookies and identify your network.</p>
        </article>

        <article className="settings-panel">
          <h2>Search</h2>
          <SearchEnginePicker
            value={settings.search.engine}
            onChange={(engine) => updateSettings({ ...settings, search: { engine } })}
          />
          <p className="muted">{searchEngines.length} engines available: privacy-first and mainstream options.</p>
        </article>

        <article className="settings-panel">
          <h2>Start page sites</h2>
          <label className="switch-row">
            <span>Show sites on start page</span>
            <input
              type="checkbox"
              checked={settings.startPage.quickSitesEnabled}
              onChange={(event) =>
                updateSettings({
                  ...settings,
                  startPage: { quickSitesEnabled: event.currentTarget.checked },
                })
              }
            />
          </label>
          <form className="bookmark-form" onSubmit={addQuickSite}>
            <input aria-label="Site title" value={siteTitle} placeholder="Title" onChange={(event) => setSiteTitle(event.currentTarget.value)} />
            <input aria-label="Site URL" value={siteUrl} placeholder="https://example.com" onChange={(event) => setSiteUrl(event.currentTarget.value)} />
            <button type="submit">Add</button>
          </form>
          <div className="bookmark-list">
            {quickSites.map((site) => (
              <div key={site.id} className="bookmark-item">
                <button type="button" onClick={() => onNavigate(site.url)}>{site.title}</button>
                <button type="button" aria-label={`Remove ${site.title}`} onClick={() => onQuickSitesChange(quickSites.filter((item) => item.id !== site.id))}>Remove</button>
              </div>
            ))}
          </div>
        </article>

        <article className="settings-panel">
          <h2>Bookmarks bar</h2>
          <form className="bookmark-form" onSubmit={addBookmark}>
            <input aria-label="Bookmark title" value={bookmarkTitle} placeholder="Title" onChange={(event) => setBookmarkTitle(event.currentTarget.value)} />
            <input aria-label="Bookmark URL" value={bookmarkUrl} placeholder="https://example.com" onChange={(event) => setBookmarkUrl(event.currentTarget.value)} />
            <button type="submit">Add</button>
          </form>
          <div className="bookmark-list">
            {bookmarks.map((bookmark) => (
              <div key={bookmark.id} className="bookmark-item">
                <button type="button" onClick={() => onNavigate(bookmark.url)}>{bookmark.title}</button>
                <button type="button" aria-label={`Remove ${bookmark.title}`} onClick={() => removeBookmark(bookmark.id)}>Remove</button>
              </div>
            ))}
          </div>
        </article>

        <article className="settings-panel about-panel">
          <h2>About</h2>
          <p>ZeroVex {version}</p>
          <p className="muted">Fast, minimal, private Chromium browser. No accounts, no sync, no analytics.</p>
          <div className="about-links">
            <button type="button" onClick={() => onNavigate('https://t.me/zerovex1337')}>
              Telegram <Icon name="external" size={14} />
            </button>
            <button type="button" onClick={() => onNavigate('https://github.com/tikzek1337/zerovex')}>
              GitHub <Icon name="external" size={14} />
            </button>
          </div>
        </article>
      </section>
    </main>
  );
};
