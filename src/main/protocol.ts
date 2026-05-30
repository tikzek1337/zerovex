import { protocol } from 'electron';

export const registerLocalProtocol = (): void => {
  protocol.registerSchemesAsPrivileged([
    {
      scheme: 'zerovex',
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
      },
    },
  ]);
};
