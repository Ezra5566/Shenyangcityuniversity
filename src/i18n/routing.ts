import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'zh', 'ru', 'fr', 'ar'],
  defaultLocale: 'en',
  localePrefix: 'always',
});
