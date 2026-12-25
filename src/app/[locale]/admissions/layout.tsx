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
  const page = await getTranslations({ locale, namespace: 'admissions' });
  return buildPageMetadata({
    locale,
    path: 'admissions',
    title: meta('admissionsTitle'),
    description: truncateDescription(page('description')),
  });
}

export default async function AdmissionsLayout({ children }: Props) {
  return children;
}
