import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata, truncateDescription } from '@/lib/metadata';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const page = await getTranslations({ locale, namespace: 'campusLife' });
  return buildPageMetadata({
    locale,
    path: 'campus-life',
    title: meta('campusLifeTitle'),
    description: truncateDescription(page('description')),
  });
}

export default async function CampusLifeLayout({ children }: Props) {
  return children;
}
