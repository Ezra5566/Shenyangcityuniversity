/**
 * System platforms.
 *
 * Replace `null` with the live URL when a platform is ready. Until then,
 * links open the local "will be connected soon" placeholder page.
 */
export type PlatformKey = 'apply' | 'portal';

export type PlatformLink = {
  href: string;
  target?: '_blank';
  rel?: string;
};

export const EXTERNAL_PLATFORM_URLS: Record<PlatformKey, string | null> = {
  apply: null, // Agency application platform
  portal: null, // Student portal (management system)
};

const PLACEHOLDER_PATHS: Record<PlatformKey, string> = {
  apply: '/apply',
  portal: '/portal',
};

export function isPlatformPlaceholder(key: PlatformKey): boolean {
  return EXTERNAL_PLATFORM_URLS[key] === null;
}

export function platformHref(locale: string, key: PlatformKey): string {
  return EXTERNAL_PLATFORM_URLS[key] ?? `/${locale}${PLACEHOLDER_PATHS[key]}`;
}

export function platformLinkProps(locale: string, key: PlatformKey): PlatformLink {
  const url = EXTERNAL_PLATFORM_URLS[key];
  return url
    ? { href: url, target: '_blank', rel: 'noopener noreferrer' }
    : { href: `/${locale}${PLACEHOLDER_PATHS[key]}` };
}
