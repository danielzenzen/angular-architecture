import type { CanActivateFn } from '@angular/router';
import { type Language, uiSettingsStore } from './ui-settings.store';

function getBrowserLocale(): Language {
  const lang = navigator.language.split('-')[0];
  if (uiSettingsStore.supportedLanguages.includes(lang as Language)) {
    return lang as Language;
  }
  return 'en';
}

export const setLanguageFromBrowser: CanActivateFn = () => {
  const lang = getBrowserLocale();
  uiSettingsStore.setLanguage(lang);
  return true;
};
