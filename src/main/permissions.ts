import type { BrowserWindow } from 'electron';

const safePermissions = new Set(['clipboard-read']);

export const configurePermissions = (window: BrowserWindow): void => {
  window.webContents.session.setPermissionRequestHandler((_webContents, permission, callback) => {
    callback(safePermissions.has(permission));
  });

  window.webContents.session.setPermissionCheckHandler((_webContents, permission, _origin, details) => {
    if (details.embeddingOrigin?.startsWith('file://')) return safePermissions.has(permission);
    return safePermissions.has(permission);
  });
};
