import type { Metadata } from 'next';
import { routing } from '@/i18n/routing';
import { SITE_NAME } from '@/lib/site';

type PageMetadataArgs = {
  locale: string;
  path?: string;
  title: string;
  description: string;
};

export function truncateDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–-]+$/, '')}…`;
}

export function buildPageMetadata({
  locale,
  path = '',
  title,
  description,
}: PageMetadataArgs): Metadata {
  const suffix = path ? `/${path.replace(/^\/+/, '')}` : '';
  const canonical = `/${locale}${suffix}`;
  const languages = Object.fromEntries([
    ...routing.locales.map((l) => [l, `/${l}${suffix}`]),
    ['x-default', `/${routing.defaultLocale}${suffix}`],
  ]);

  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale,
      url: canonical,
      title,
      description,
      images: [
        {
          url: '/images/og.jpg',
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — International Student Portal`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/og.jpg'],
    },
  };
}
