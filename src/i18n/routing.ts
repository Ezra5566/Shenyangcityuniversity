import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh', 'ru', 'fr', 'ar', 'es', 'it', 'de', 'pt'],
  defaultLocale: 'en',
  localePrefix: 'always',
});
