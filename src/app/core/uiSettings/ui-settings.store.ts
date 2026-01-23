import { computed, effect, inject, signal } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';

export type Language = 'en' | 'de' | 'fr';
const supportedLanguages = ['en', 'de', 'fr'] as const;

const translocoService = inject(TranslocoService);
const currentLanguage = signal<Language>(translocoService.getActiveLang() as Language);

translocoService.langChanges$.subscribe((lang) => {
  if (supportedLanguages.includes(lang as Language)) {
    currentLanguage.set(lang as Language);
  }
});

export type ThemeMode = 'light' | 'dark';
const themeMode = signal<ThemeMode>('light');

function updateTheme(mode: ThemeMode) {
  const html = document.documentElement;
  // Tailwind dark mode: toggles 'dark' class
  if (mode === 'dark') {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  // Material color-scheme
  html.style.setProperty('color-scheme', mode);
}

effect(() => {
  updateTheme(themeMode());
});

export const uiSettingsStore = {
  currentLanguage,
  supportedLanguages,
  setLanguage(lang: Language) {
    if (supportedLanguages.includes(lang)) {
      translocoService.setActiveLang(lang);
      currentLanguage.set(lang);
    }
  },
  isLanguage(lang: Language) {
    return computed(() => currentLanguage() === lang);
  },
  themeMode,
  setTheme(mode: ThemeMode) {
    themeMode.set(mode);
  },
  isDark: computed(() => themeMode() === 'dark'),
  isLight: computed(() => themeMode() === 'light'),
};
