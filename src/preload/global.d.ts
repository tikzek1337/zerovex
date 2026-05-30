import type { ZeroVexApi } from './preload';

declare global {
  interface Window {
    zerovex: ZeroVexApi;
  }
}

export {};
