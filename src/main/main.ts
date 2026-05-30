import { app, BrowserWindow, ipcMain, nativeTheme } from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import { createMainWindow } from './window.js';
import { configureAppMenu } from './menu.js';
import { configurePrivacyDefaults } from './privacy.js';
import { configurePermissions } from './permissions.js';
import { registerLocalProtocol } from './protocol.js';
import { registerUpdaterStub } from './updater.js';
import { defaultStore, type StoreSchema, type StoredBookmark, type StoredHistoryEntry, type StoredSettings } from './store.js';

let mainWindow: BrowserWindow | null = null;
let store: StoreSchema | null = null;

const storePath = (): string => path.join(app.getPath('userData'), 'zerovex-preferences.json');

const readStoreFile = (): StoreSchema => {
  try {
    const raw = fs.readFileSync(storePath(), 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreSchema>;
    return {
      ...defaultStore,
      ...parsed,
      settings: {
        ...defaultStore.settings,
        ...parsed.settings,
        appearance: { ...defaultStore.settings.appearance, ...parsed.settings?.appearance },
        privacy: { ...defaultStore.settings.privacy, ...parsed.settings?.privacy },
        search: { ...defaultStore.settings.search, ...parsed.settings?.search },
        startPage: { ...defaultStore.settings.startPage, ...parsed.settings?.startPage },
      },
    };
  } catch {
    return structuredClone(defaultStore);
  }
};

const writeStoreFile = (nextStore: StoreSchema): void => {
  fs.mkdirSync(app.getPath('userData'), { recursive: true });
  fs.writeFileSync(storePath(), JSON.stringify(nextStore, null, 2));
};

const getStore = (): StoreSchema => {
  if (!store) {
    store = readStoreFile();
  }
  return store;
};

const updateStore = (nextStore: StoreSchema): StoreSchema => {
  store = nextStore;
  writeStoreFile(nextStore);
  return nextStore;
};

const createWindow = async (): Promise<void> => {
  const appStore = getStore();
  mainWindow = await createMainWindow(appStore);
  configurePermissions(mainWindow);
};

app.setName('ZeroVex');
app.commandLine.appendSwitch('disable-features', 'InterestFeedContentSuggestions');
app.commandLine.appendSwitch('disable-background-networking');
app.commandLine.appendSwitch('disable-component-update');
app.commandLine.appendSwitch('disable-domain-reliability');
app.commandLine.appendSwitch('disable-sync');
registerLocalProtocol();

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

app.on('second-instance', () => {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
});

app.whenReady().then(async () => {
  store = readStoreFile();
  configureAppMenu();
  configurePrivacyDefaults();
  registerUpdaterStub();
  await createWindow();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    void createWindow();
  }
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('app:get-version', () => app.getVersion());

ipcMain.handle('store:get-settings', () => getStore().settings);

ipcMain.handle('store:set-settings', (_, settings: StoredSettings) => {
  updateStore({ ...getStore(), settings });
  nativeTheme.themeSource = settings.appearance.theme === 'light' ? 'light' : 'dark';
  return settings;
});

ipcMain.handle('store:get-first-run', () => getStore().firstRun);

ipcMain.handle('store:set-first-run', (_, firstRun: boolean) => {
  updateStore({ ...getStore(), firstRun, welcomeVersion: firstRun ? '' : app.getVersion() });
  return firstRun;
});

ipcMain.handle('store:get-bookmarks', () => getStore().bookmarks);

ipcMain.handle('store:set-bookmarks', (_, bookmarks: StoredBookmark[]) => {
  updateStore({ ...getStore(), bookmarks });
  return bookmarks;
});

ipcMain.handle('store:get-quick-sites', () => getStore().quickSites);

ipcMain.handle('store:set-quick-sites', (_, quickSites: StoredBookmark[]) => {
  updateStore({ ...getStore(), quickSites });
  return quickSites;
});

ipcMain.handle('store:get-history', () => getStore().history);

ipcMain.handle('store:record-history', (_, entry: Omit<StoredHistoryEntry, 'visits' | 'lastVisitedAt'>) => {
  const current = getStore();
  const now = Date.now();
  const existing = current.history.find((item) => item.url === entry.url);
  const history = existing
    ? current.history.map((item) => (item.url === entry.url ? { ...item, title: entry.title || item.title, visits: item.visits + 1, lastVisitedAt: now } : item))
    : [{ ...entry, visits: 1, lastVisitedAt: now }, ...current.history];
  updateStore({ ...current, history: history.sort((a, b) => b.lastVisitedAt - a.lastVisitedAt).slice(0, 500) });
  return true;
});

ipcMain.handle('store:clear-history', () => {
  updateStore({ ...getStore(), history: [] });
  return [];
});

ipcMain.handle('privacy:clear-data', async () => {
  const session = mainWindow?.webContents.session;
  if (!session) return false;
  await session.clearStorageData({
    storages: ['cookies', 'filesystem', 'indexdb', 'localstorage', 'shadercache', 'websql', 'serviceworkers', 'cachestorage'],
  });
  await session.clearCache();
  return true;
});

const adBlockPatterns = [
  '*://*.doubleclick.net/*',
  '*://*.googlesyndication.com/*',
  '*://*.google-analytics.com/*',
  '*://*.googletagmanager.com/*',
  '*://*.facebook.net/*',
  '*://*.facebook.com/tr/*',
  '*://*.adnxs.com/*',
  '*://*.adsystem.com/*',
  '*://*.scorecardresearch.com/*',
  '*://*.hotjar.com/*',
  '*://*.taboola.com/*',
  '*://*.outbrain.com/*',
  '*://*.yandex.ru/ads/*',
  '*://*.mc.yandex.ru/*',
];

app.on('browser-window-created', (_, window) => {
  window.webContents.session.webRequest.onBeforeRequest({ urls: adBlockPatterns }, (details, callback) => {
    const enabled = getStore().settings.privacy.adBlockEnabled || getStore().settings.privacy.trackingProtection;
    callback({ cancel: enabled && !details.url.startsWith('zerovex://') });
  });
});
