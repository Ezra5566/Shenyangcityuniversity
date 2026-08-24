import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';
import { hasLocale } from 'next-intl';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  // Load locale messages with English fallback for missing keys
  const messages = (await import(`../messages/${locale}.json`)).default;
  
  if (locale !== 'en') {
    const enMessages = (await import(`../messages/en.json`)).default;
    const deepMerge = (target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> => {
      const result = { ...target };
      for (const key of Object.keys(source)) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          result[key] = deepMerge(
            (target[key] as Record<string, unknown>) || {},
            source[key] as Record<string, unknown>
          );
        } else if (result[key] === undefined) {
          result[key] = source[key];
        }
      }
      return result;
    };
    return {
      locale,
      messages: deepMerge(messages, enMessages),
    };
  }

  return {
    locale,
    messages,
  };
});
