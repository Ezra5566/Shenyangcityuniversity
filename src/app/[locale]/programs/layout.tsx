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
  const programs = await getTranslations({ locale, namespace: 'programs' });
  return buildPageMetadata({
    locale,
    path: 'programs',
    title: meta('programsTitle'),
    description: truncateDescription(programs('description')),
  });
}

export default async function ProgramsLayout({ children }: Props) {
  return children;
}
