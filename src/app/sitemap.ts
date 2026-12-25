import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { CAMPUS_SLUGS } from '@/lib/campus';
import { SITE_URL } from '@/lib/site';
import en from '@/messages/en.json';

const staticPages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: 'about', priority: 0.8, changeFrequency: 'monthly' },
  { path: 'programs', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'admissions', priority: 0.9, changeFrequency: 'monthly' },
  { path: 'chinese-language', priority: 0.8, changeFrequency: 'monthly' },
  { path: 'campus-life', priority: 0.8, changeFrequency: 'monthly' },
  { path: 'contact', priority: 0.7, changeFrequency: 'monthly' },
];

const programSlugs = Object.values(en.programs.faculties).flatMap((faculty) =>
  Object.keys(faculty.programs),
);

const pages = [
  ...staticPages,
  ...programSlugs.map((slug) => ({
    path: `programs/${slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  ...CAMPUS_SLUGS.map((slug) => ({
    path: `campus-life/${slug}`,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
];

function localizedPath(locale: string, path: string) {
  const suffix = path ? `/${path}` : '';
  return `/${locale}${suffix}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const { path, priority, changeFrequency } of pages) {
    const languages = Object.fromEntries(
      routing.locales.map((l) => [l, `${SITE_URL}${localizedPath(l, path)}`]),
    );

    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}${localizedPath(locale, path)}`,
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages },
      });
    }
  }

  return entries;
}
