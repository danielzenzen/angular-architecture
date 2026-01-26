import { inject, computed } from '@angular/core';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
  withHooks,
} from '@ngrx/signals';
import { TranslocoService } from '@jsverse/transloco';

export type Language = 'en' | 'de' | 'fr';
export type ThemeMode = 'light' | 'dark';

export const UiSettingsStore = signalStore(
  { providedIn: 'root' },
  withState({
    lang: 'en' as Language,
    // We use a regular array here to ensure SignalStore maps it cleanly
    supportedLanguages: ['en', 'de', 'fr'] as Language[],
    themeMode: 'light' as ThemeMode,
  }),
  withComputed((store) => ({
    // Accessing signals using store.property()
    isDark: computed(() => store.themeMode() === 'dark'),
    isLight: computed(() => store.themeMode() === 'light'),
  })),
  withMethods((store, transloco = inject(TranslocoService)) => ({
    setLanguage(newLang: Language) {
      if (store.supportedLanguages().includes(newLang)) {
        transloco.setActiveLang(newLang);
        patchState(store, { lang: newLang });
      }
    },
    setTheme(mode: ThemeMode) {
      patchState(store, { themeMode: mode });
      const html = document.documentElement;
      html.classList.toggle('dark', mode === 'dark');
      html.style.setProperty('color-scheme', mode);
    },
  })),
  withHooks({
    onInit(store, transloco = inject(TranslocoService)) {
      // Sync initial state
      const current = transloco.getActiveLang() as Language;
      patchState(store, { lang: current });

      transloco.langChanges$.subscribe((lang) => {
        if (lang !== store.lang()) {
          patchState(store, { lang: lang as Language });
        }
      });
    },
  }),
);
