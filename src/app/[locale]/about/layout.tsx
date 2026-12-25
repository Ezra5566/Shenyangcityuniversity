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
  const about = await getTranslations({ locale, namespace: 'about' });
  return buildPageMetadata({
    locale,
    path: 'about',
    title: meta('aboutTitle'),
    description: truncateDescription(about('description')),
  });
}

export default async function AboutLayout({ children }: Props) {
  return children;
}
