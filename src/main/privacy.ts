import { app, session } from 'electron';

export const configurePrivacyDefaults = (): void => {
  app.commandLine.appendSwitch('disable-crash-reporter');
  app.commandLine.appendSwitch('disable-breakpad');

  app.on('session-created', (createdSession) => {
    createdSession.webRequest.onBeforeSendHeaders((details, callback) => {
      const headers = { ...details.requestHeaders };
      delete headers['DNT'];
      headers.DNT = '1';
      callback({ requestHeaders: headers });
    });
  });

  session.defaultSession.setPreloads([]);
};
