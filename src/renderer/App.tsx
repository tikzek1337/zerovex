import { useEffect, useState } from 'react';
import type { StoredBookmark, StoredHistoryEntry, StoredSettings } from '../main/store';
import { readBookmarks, readSettings, writeBookmarks, writeSettings } from './lib/storage';
import { normalizeInputToUrl } from './lib/url';
import { readFirstRun } from './state/firstRun';
import { applySettingsToDocument } from './state/settings';
import { BrowserShell } from './components/BrowserShell';
import { WelcomeModal } from './components/WelcomeModal';

const fallbackSettings: StoredSettings = {
  appearance: { theme: 'dark', blur: 18, glow: 0.72, compact: false },
  privacy: { trackingProtection: true, adBlockEnabled: true },
  search: { engine: 'duckduckgo' },
  startPage: { quickSitesEnabled: false },
};

const fallbackBookmarks: StoredBookmark[] = [
  { id: 'apps', title: 'Apps', url: 'zerovex://start' },
  { id: 'behance', title: 'Behance', url: 'https://www.behance.net' },
  { id: 'dribbble', title: 'Dribbble', url: 'https://dribbble.com' },
  { id: 'awwwards', title: 'Awwwards', url: 'https://www.awwwards.com' },
  { id: 'github', title: 'GitHub', url: 'https://github.com/tikzek1337/zerovex' },
];

const App = () => {
  const [settings, setSettings] = useState<StoredSettings>(fallbackSettings);
  const [bookmarks, setBookmarks] = useState<StoredBookmark[]>([]);
  const [quickSites, setQuickSites] = useState<StoredBookmark[]>([]);
  const [history, setHistory] = useState<StoredHistoryEntry[]>([]);
  const [version, setVersion] = useState('0.1.0');
  const [showWelcome, setShowWelcome] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const boot = async () => {
      try {
        const [nextSettings, nextBookmarks, firstRun, appVersion] = await Promise.all([
          readSettings(),
          readBookmarks(),
          readFirstRun(),
          window.zerovex.getVersion(),
        ]);
        const [nextQuickSites, nextHistory] = await Promise.all([window.zerovex.getQuickSites(), window.zerovex.getHistory()]);
        setSettings(nextSettings);
        setBookmarks(nextBookmarks);
        setQuickSites(nextQuickSites);
        setHistory(nextHistory);
        setShowWelcome(firstRun);
        setVersion(appVersion);
        applySettingsToDocument(nextSettings);
      } catch (error) {
        console.error('ZeroVex boot bridge failed', error);
        setSettings(fallbackSettings);
        setBookmarks(fallbackBookmarks);
        setQuickSites([]);
        setHistory([]);
        applySettingsToDocument(fallbackSettings);
      }
      setReady(true);
    };
    void boot();
  }, []);

  const updateSettings = async (next: StoredSettings) => {
    setSettings(next);
    applySettingsToDocument(next);
    await writeSettings(next);
  };

  const updateBookmarks = async (next: StoredBookmark[]) => {
    setBookmarks(next);
    await writeBookmarks(next);
  };

  const updateQuickSites = async (next: StoredBookmark[]) => {
    setQuickSites(next);
    await window.zerovex.setQuickSites(next);
  };

  const refreshHistory = async () => {
    setHistory(await window.zerovex.getHistory());
  };

  const navigateExternalFromWelcome = (rawUrl: string) => {
    const url = normalizeInputToUrl(rawUrl, settings.search.engine);
    const event = new CustomEvent('zerovex-welcome-navigate', { detail: url });
    window.dispatchEvent(event);
  };

  if (!ready) {
    return <div className="boot-screen"><span>Z</span></div>;
  }

  return (
    <>
      <BrowserShell
        settings={settings}
        bookmarks={bookmarks}
        quickSites={quickSites}
        history={history}
        version={version}
        onSettingsChange={updateSettings}
        onBookmarksChange={updateBookmarks}
        onQuickSitesChange={updateQuickSites}
        onHistoryChange={refreshHistory}
      />
      {showWelcome ? <WelcomeModal onClose={() => setShowWelcome(false)} onNavigate={navigateExternalFromWelcome} /> : null}
    </>
  );
};

export default App;
