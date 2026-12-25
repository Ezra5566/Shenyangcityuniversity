import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata, truncateDescription } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';
import { isCampusSlug } from '@/lib/campus';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'campusCategories' });

  if (!isCampusSlug(slug)) {
    return {
      title: { absolute: `${t('common.notFound')} · ${SITE_NAME}` },
      robots: { index: false, follow: true },
    };
  }

  const item = t.raw(`items.${slug}`) as { title: string; description: string };
  return buildPageMetadata({
    locale,
    path: `campus-life/${slug}`,
    title: `${item.title} · ${SITE_NAME}`,
    description: truncateDescription(item.description),
  });
}

export default async function CampusDetailLayout({ children }: Props) {
  return children;
}
