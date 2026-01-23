import { TranslocoGlobalConfig } from '@jsverse/transloco-utils';

const config: TranslocoGlobalConfig = {
  rootTranslationsPath: 'public/i18n/',
  langs: ['en', 'de', 'fr'],
  keysManager: {
    input: ['src/app'],
    output: 'public/i18n/',
    defaultValue: '{{key}}', // Placeholder for new keys
  },
};

export default config;
