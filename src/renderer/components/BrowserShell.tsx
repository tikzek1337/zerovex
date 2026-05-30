import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { WebviewTag } from 'electron';
import type { StoredBookmark, StoredHistoryEntry, StoredSettings } from '../../main/store';
import { displayUrl, isInternalUrl, normalizeInputToUrl } from '../lib/url';
import { type BrowserTab, createTab } from '../state/tabs';
import { AddressBar } from './AddressBar';
import { BookmarkBar } from './BookmarkBar';
import { BrowserMenu } from './BrowserMenu';
import { ErrorPage } from './ErrorPage';
import { Icon } from './Icon';
import { NavControls } from './NavControls';
import { SettingsPage } from './SettingsPage';
import { StartPage } from './StartPage';
import { TabStrip } from './TabStrip';

interface BrowserShellProps {
  settings: StoredSettings;
  bookmarks: StoredBookmark[];
  quickSites: StoredBookmark[];
  history: StoredHistoryEntry[];
  version: string;
  onSettingsChange: (settings: StoredSettings) => void;
  onBookmarksChange: (bookmarks: StoredBookmark[]) => void;
  onQuickSitesChange: (quickSites: StoredBookmark[]) => void;
  onHistoryChange: () => void;
}

export const BrowserShell = ({ settings, bookmarks, quickSites, history, version, onSettingsChange, onBookmarksChange, onQuickSitesChange, onHistoryChange }: BrowserShellProps) => {
  const [tabs, setTabs] = useState<BrowserTab[]>([createTab()]);
  const [activeTabId, setActiveTabId] = useState<string>(() => tabs[0].id);
  const [menuOpen, setMenuOpen] = useState(false);
  const webviews = useRef(new Map<string, WebviewTag>());

  const activeTab = useMemo(() => tabs.find((tab) => tab.id === activeTabId) ?? tabs[0], [activeTabId, tabs]);

  const updateTab = useCallback((id: string, patch: Partial<BrowserTab>) => {
    setTabs((current) => current.map((tab) => (tab.id === id ? { ...tab, ...patch } : tab)));
  }, []);

  const navigateTab = useCallback(
    (id: string, rawInput: string) => {
      const url = normalizeInputToUrl(rawInput, settings.search.engine);
      const kind = url === 'zerovex://settings' ? 'settings' : url === 'zerovex://start' ? 'start' : 'web';
      updateTab(id, {
        url,
        kind,
        title: displayUrl(url),
        error: undefined,
        isLoading: kind === 'web',
      });
      const webview = webviews.current.get(id);
      if (kind === 'web' && webview) {
        webview.src = url;
      }
    },
    [settings.search.engine, updateTab],
  );

  const navigateActive = useCallback((input: string) => navigateTab(activeTab.id, input), [activeTab.id, navigateTab]);

  useEffect(() => {
    const listener = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) navigateActive(detail);
    };
    window.addEventListener('zerovex-welcome-navigate', listener);
    return () => window.removeEventListener('zerovex-welcome-navigate', listener);
  }, [navigateActive]);

  const newTab = useCallback(() => {
    const tab = createTab();
    setTabs((current) => [...current, tab]);
    setActiveTabId(tab.id);
  }, []);

  const closeTab = useCallback(
    (id: string) => {
      if (tabs.length === 1) {
        navigateTab(id, 'zerovex://start');
        return;
      }
      const index = tabs.findIndex((tab) => tab.id === id);
      const nextTabs = tabs.filter((tab) => tab.id !== id);
      setTabs(nextTabs);
      webviews.current.delete(id);
      if (activeTabId === id) {
        setActiveTabId(nextTabs[Math.max(0, index - 1)].id);
      }
    },
    [activeTabId, navigateTab, tabs],
  );

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const key = event.key.toLowerCase();
      if (key === 't') {
        event.preventDefault();
        newTab();
      }
      if (key === 'w') {
        event.preventDefault();
        closeTab(activeTabId);
      }
      if (key === 'r') {
        event.preventDefault();
        const webview = webviews.current.get(activeTabId);
        if (webview && activeTab.kind === 'web') webview.reload();
      }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [activeTab.kind, activeTabId, closeTab, newTab]);

  const attachWebview = (id: string) => (node: WebviewTag | null) => {
    if (!node || webviews.current.has(id)) return;
    webviews.current.set(id, node);
    node.addEventListener('did-start-loading', () => updateTab(id, { isLoading: true }));
    node.addEventListener('did-stop-loading', () => updateTab(id, { isLoading: false, canGoBack: node.canGoBack(), canGoForward: node.canGoForward() }));
    node.addEventListener('page-title-updated', (event) => updateTab(id, { title: event.title || displayUrl(node.getURL()) }));
    node.addEventListener('did-navigate', () => {
      const url = node.getURL();
      updateTab(id, { url, canGoBack: node.canGoBack(), canGoForward: node.canGoForward() });
      if (url.startsWith('http')) {
        void window.zerovex.recordHistory({ id: crypto.randomUUID(), title: node.getTitle() || displayUrl(url), url }).then(onHistoryChange);
      }
    });
    node.addEventListener('did-navigate-in-page', () => updateTab(id, { url: node.getURL(), canGoBack: node.canGoBack(), canGoForward: node.canGoForward() }));
    node.addEventListener('did-fail-load', (event) => {
      if (event.errorCode === -3) return;
      updateTab(id, { kind: 'error', isLoading: false, error: event.errorDescription, title: 'Load error' });
    });
  };

  const goBack = () => webviews.current.get(activeTabId)?.goBack();
  const goForward = () => webviews.current.get(activeTabId)?.goForward();
  const reload = () => {
    if (activeTab.kind === 'web') webviews.current.get(activeTabId)?.reload();
    if (activeTab.kind === 'error') navigateActive(activeTab.url);
  };

  const clearData = async () => {
    await window.zerovex.clearHistory();
    await window.zerovex.clearBrowsingData();
    onHistoryChange();
    setMenuOpen(false);
  };

  return (
    <div className="browser-shell">
      <header className="browser-chrome">
        <TabStrip tabs={tabs} activeTabId={activeTabId} onActivate={setActiveTabId} onClose={closeTab} onNewTab={newTab} />
        <div className="toolbar">
          <NavControls
            canGoBack={activeTab.canGoBack}
            canGoForward={activeTab.canGoForward}
            isLoading={activeTab.isLoading}
            onBack={goBack}
            onForward={goForward}
            onReload={reload}
            onHome={() => navigateActive('zerovex://start')}
          />
          <AddressBar value={isInternalUrl(activeTab.url) ? '' : activeTab.url} onSubmit={navigateActive} />
          <div className="toolbar-actions">
            <button className="chrome-button" type="button" aria-label="Appearance" onClick={() => onSettingsChange({
              ...settings,
              appearance: { ...settings.appearance, theme: settings.appearance.theme === 'dark' ? 'light' : 'dark' },
            })}>
              <Icon name="moon" />
            </button>
            <button className="chrome-button" type="button" aria-label="Settings" onClick={() => navigateActive('zerovex://settings')}>
              <Icon name="settings" />
            </button>
            <button className="chrome-button" type="button" aria-label="Menu" onClick={() => setMenuOpen((next) => !next)}>
              <Icon name="menu" />
            </button>
            {menuOpen ? (
              <BrowserMenu
                onNewTab={newTab}
                onHome={() => navigateActive('zerovex://start')}
                onSettings={() => {
                  navigateActive('zerovex://settings');
                  setMenuOpen(false);
                }}
                onClearData={clearData}
                onPrint={() => webviews.current.get(activeTabId)?.print()}
                onFind={() => {
                  const query = window.prompt('Find on page');
                  if (query) webviews.current.get(activeTabId)?.findInPage(query);
                  setMenuOpen(false);
                }}
                onZoomIn={() => webviews.current.get(activeTabId)?.setZoomFactor(1.1)}
                onZoomOut={() => webviews.current.get(activeTabId)?.setZoomFactor(0.9)}
              />
            ) : null}
          </div>
        </div>
        <BookmarkBar bookmarks={bookmarks} onOpen={navigateActive} />
      </header>

      <section className="content-deck">
        {tabs.map((tab) => (
          <div key={tab.id} className={`tab-page ${tab.id === activeTabId ? 'active' : ''}`}>
            {tab.kind === 'start' ? (
              <StartPage
                onNavigate={navigateActive}
                onOpenSettings={() => navigateActive('zerovex://settings')}
                quickSitesEnabled={settings.startPage.quickSitesEnabled}
                quickSites={quickSites}
                history={history}
              />
            ) : null}
            {tab.kind === 'settings' ? (
              <SettingsPage
                settings={settings}
                bookmarks={bookmarks}
                quickSites={quickSites}
                history={history}
                version={version}
                onSettingsChange={onSettingsChange}
                onBookmarksChange={onBookmarksChange}
                onQuickSitesChange={onQuickSitesChange}
                onHistoryCleared={onHistoryChange}
                onNavigate={navigateActive}
              />
            ) : null}
            {tab.kind === 'error' ? <ErrorPage url={tab.url} message={tab.error ?? 'Unknown network error'} onRetry={() => navigateTab(tab.id, tab.url)} /> : null}
            <webview
              ref={attachWebview(tab.id)}
              className={`webview ${tab.kind === 'web' ? 'visible' : ''}`}
              src={tab.kind === 'web' ? tab.url : 'about:blank'}
              partition="persist:zerovex"
              webpreferences="contextIsolation=yes,nodeIntegration=no,sandbox=yes"
            />
          </div>
        ))}
      </section>
    </div>
  );
};
