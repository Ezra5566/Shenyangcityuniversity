import { MetadataRoute } from 'next';

const locales = ['en', 'fr', 'zh', 'ar'];
const baseUrl = 'https://www.shenyangcu.edu.cn';

const pages = [
  '',           // home
  'about',
  'programs',
  'admissions',
  'chinese-language',
  'campus-life',
  'contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const page of pages) {
      const path = locale === 'en' ? page : `${locale}/${page}`;
      const url = `${baseUrl}/${path}`;

      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: page === '' ? 'weekly' : 'monthly',
        priority: page === '' ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [
              l,
              `${baseUrl}/${l === 'en' ? page : `${l}/${page}`}`,
            ])
          ),
        },
      });
    }
  }

  return entries;
}
