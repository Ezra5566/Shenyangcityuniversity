import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata, truncateDescription } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = await getTranslations({ locale, namespace: 'chineseLanguage' });
  return buildPageMetadata({
    locale,
    path: 'chinese-language',
    title: `${page('title')} · ${SITE_NAME}`,
    description: truncateDescription(page('description')),
  });
}

export default async function ChineseLanguageLayout({ children }: Props) {
  return children;
}
