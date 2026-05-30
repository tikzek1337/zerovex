import type { StoredSettings } from '../../main/store';

export const applySettingsToDocument = (settings: StoredSettings): void => {
  document.documentElement.dataset.theme = settings.appearance.theme;
  document.documentElement.style.setProperty('--zvx-blur', `${settings.appearance.blur}px`);
  document.documentElement.style.setProperty('--zvx-glow-strength', String(settings.appearance.glow));
  document.documentElement.dataset.compact = String(settings.appearance.compact);
};
