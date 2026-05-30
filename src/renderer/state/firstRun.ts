export const readFirstRun = (): Promise<boolean> => window.zerovex.getFirstRun();
export const markFirstRunComplete = (): Promise<boolean> => window.zerovex.setFirstRun(false);
