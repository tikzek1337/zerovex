import { BrowserWindow, shell } from 'electron';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StoreSchema } from './store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);

export const createMainWindow = async (store: StoreSchema): Promise<BrowserWindow> => {
  const window = new BrowserWindow({
    width: 1380,
    height: 820,
    minWidth: 1040,
    minHeight: 680,
    title: 'ZeroVex',
    titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'hidden',
    frame: process.platform === 'darwin',
    trafficLightPosition: { x: 16, y: 18 },
    backgroundColor: '#08090c',
    show: false,
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webviewTag: true,
      spellcheck: false,
    },
  });

  window.webContents.setWindowOpenHandler(({ url }) => {
    void shell.openExternal(url);
    return { action: 'deny' };
  });

  window.webContents.on('will-navigate', (event, url) => {
    const allowedLocalUrl = isDev ? url.startsWith(process.env.VITE_DEV_SERVER_URL ?? '') : url.startsWith('file://');
    if (!allowedLocalUrl) {
      event.preventDefault();
      void shell.openExternal(url);
    }
  });

  window.once('ready-to-show', () => {
    window.show();
  });

  if (isDev) {
    await window.loadURL(process.env.VITE_DEV_SERVER_URL as string);
  } else {
    await window.loadFile(path.resolve(__dirname, '../../dist/index.html'));
  }

  const settings = store.settings;
  if (settings.appearance.theme === 'light') {
    window.setBackgroundColor('#e9eaec');
  }

  return window;
};
