import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata, truncateDescription } from '@/lib/metadata';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const meta = await getTranslations({ locale, namespace: 'meta' });
  const page = await getTranslations({ locale, namespace: 'platforms' });
  return {
    ...buildPageMetadata({
      locale,
      path: 'portal',
      title: meta('portalTitle'),
      description: truncateDescription(page('portal.description')),
    }),
    robots: { index: false, follow: true },
  };
}

export default async function PortalLayout({ children }: Props) {
  return children;
}
