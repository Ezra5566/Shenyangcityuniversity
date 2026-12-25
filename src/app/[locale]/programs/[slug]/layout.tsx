import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildPageMetadata, truncateDescription } from '@/lib/metadata';
import { SITE_NAME } from '@/lib/site';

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
  const programs = await getTranslations({ locale, namespace: 'programs' });
  const faculties = programs.raw('faculties') as Record<
    string,
    { name: string; programs: Record<string, string> }
  >;
  const faculty = Object.values(faculties).find((item) => slug in item.programs);
  const details = faculty
    ? (programs.raw(`courseDetails.${slug}`) as Record<string, unknown> | undefined)
    : undefined;

  if (!details || typeof details !== 'object') {
    return {
      title: { absolute: `${programs('notFound')} · ${SITE_NAME}` },
      robots: { index: false, follow: true },
    };
  }

  const name = faculty?.programs[slug] ?? String(details.name ?? slug);
  const description = truncateDescription(String(details.description ?? ''));
  return buildPageMetadata({
    locale,
    path: `programs/${slug}`,
    title: `${name} · ${SITE_NAME}`,
    description,
  });
}

export default async function ProgramDetailLayout({ children }: Props) {
  return children;
}
