import type { CanActivateFn } from '@angular/router';
import { type Language, UiSettingsStore } from './ui-settings.store';
import { inject } from '@angular/core';

function getBrowserLocale(): Language {
  const uiSettingsStore = inject(UiSettingsStore);

  const lang = navigator.language.split('-')[0];
  if (uiSettingsStore.supportedLanguages().includes(lang as Language)) {
    return lang as Language;
  }
  return 'en';
}

export const setLanguageFromBrowser: CanActivateFn = () => {
  const lang = getBrowserLocale();
  const uiSettingsStore = inject(UiSettingsStore);
  uiSettingsStore.setLanguage(lang);
  return true;
};
