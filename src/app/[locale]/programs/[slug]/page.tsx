'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { PhotoStrip } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';

export default function ProgramDetailPage() {
  const params = useParams<{ slug: string | string[] }>();
  const locale = useLocale();
  const slug = Array.isArray(params?.slug) ? params.slug.join('/') : (params?.slug ?? '');

  const t = useTranslations('programs');
  const detail = useTranslations('programDetail');
  const home = useTranslations('home');
  const nav = useTranslations('nav');
  const photoDetails = useTranslations('photoDetails');

  const allFaculties = t.raw('faculties') as Record<
    string,
    { name: string; programs: Record<string, string> }
  >;
  const slugExists = Object.values(allFaculties).some((faculty) => slug in faculty.programs);
  const details = slugExists
    ? (t.raw(`courseDetails.${slug}`) as Record<string, unknown> | undefined)
    : undefined;
  const isMissing = !details || typeof details !== 'object';

  if (isMissing) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="seal">专</span>
        <h1 className="h2 mt-6">{t('notFound')}</h1>
        <p className="lead mt-3 max-w-md">{t('notFoundDesc')}</p>
        <Link href={`/${locale}/programs`} className="btn btn--primary mt-8">
          {t('notFoundCta')}
        </Link>
      </div>
    );
  }

  const facultyKey = String(details.faculty ?? 'engineering');
  const name = String(details.name ?? slug);
  const chineseName = String(details.chineseName ?? '');
  const school = String(details.school ?? '');
  const degree = String(details.degree ?? '');
  const duration = String(details.duration ?? '');
  const type = String(details.type ?? '');
  const description = String(details.description ?? '');
  const careers = String(details.careers ?? '');
  const contact = String(details.contact ?? '');
  const features = (details.features as string[]) ?? [];
  const requirements = (details.requirements as string[]) ?? [];
  const abilities = (details.abilities as string[]) ?? [];
  const courses = (details.courses as { year: string; subjects: string[] }[]) ?? [];

  const facultyData = t.raw(`faculties.${facultyKey}`) as
    | { name: string; programs: Record<string, string> }
    | undefined;
  const siblings = Object.entries(facultyData?.programs ?? {}).filter(([key]) => key !== slug);

  const facultyImage: Record<string, string> = {
    engineering: '/images/official/robot-lab.jpg',
    medicine: '/images/naturalBeauty.jpg',
    humanities: '/images/students.jpg',
    arts: '/images/sunset.jpg',
    business: '/images/naturalBeauty1.jpg',
    hospitality: '/images/official/crystal-palace-lake.jpg',
    general: '/images/sports-recreation.jpg',
    marxism: '/images/official/campus-rotunda.jpg',
    international: '/images/official/campus-arch.jpg',
    continuous: '/images/official/campus-gate.jpg',
  };
  const image = facultyImage[facultyKey] ?? '/images/W020220607381355757857.jpg';

  const sideItems: LightboxItem[] = [
    { src: '/images/campus/staff-student-talk.jpg', title: photoDetails('staffTalk') },
    { src: '/images/campus/crystal-palace-dusk.jpg', title: home('gallery8') },
  ];

  const yearLabel = (raw: string) => {
    const match = raw.match(/^Year\s*(\d)$/i);
    return match ? detail('yearShort', { n: Number(match[1]) }) : raw;
  };

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="shell mt-5 md:mt-7">
        <div className="relative overflow-hidden rounded-[calc(var(--radius)+6px)] bg-[#060913]">
          <div className="absolute inset-0">
            <Image src={image} alt={name} fill priority sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/95 via-[#060913]/60 to-[#060913]/25" />
          </div>

          <div className="relative flex min-h-[25rem] flex-col justify-between p-6 pt-16 text-[#f6f2e9] sm:p-10 sm:pt-20 lg:min-h-[28rem] lg:p-14">
            <nav
              aria-label={detail('breadcrumb')}
              className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-white/75"
            >
              <Link href={`/${locale}`} className="transition-colors hover:text-white">
                {nav('home')}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={`/${locale}/programs`} className="transition-colors hover:text-white">
                {nav('programs')}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/85">{facultyData?.name ?? facultyKey}</span>
            </nav>

            <div>
              <div className="flex flex-wrap gap-2">
                {[degree, duration, type].filter(Boolean).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/25 px-3 py-1 text-[0.68rem] text-white/85 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h1 className="display mt-5 max-w-[20ch] text-white">{name}</h1>
              {chineseName && (
                <p className="mt-3 font-display text-2xl text-white/75">{chineseName}</p>
              )}
              <p className="mt-4 font-mono text-[0.74rem] uppercase tracking-[0.16em] text-white/80">
                {school}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 space-y-14 lg:col-span-8">
            <section aria-labelledby="overview">
              <p className="eyebrow" id="overview">
                {detail('overviewLabel')}
              </p>
              <h2 className="h2 mt-4">{t('overview')}</h2>
              <p className="lead mt-5 max-w-2xl">{description}</p>
            </section>

            {features.length > 0 && (
              <section aria-labelledby="features">
                <p className="eyebrow" id="features">
                  {detail('featuresLabel')}
                </p>
                <h2 className="h2 mt-4">{t('features')}</h2>
                <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3 border-t border-line py-4 text-[0.96rem] leading-relaxed text-ink-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-jade" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {courses.length > 0 && (
              <section aria-labelledby="curriculum">
                <p className="eyebrow" id="curriculum">
                  {detail('curriculumLabel')}
                </p>
                <h2 className="h2 mt-4">{t('curriculum')}</h2>
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {courses.map((yearData) => (
                    <div key={yearData.year} className="card p-6">
                      <p className="numeral text-lg text-ink">{yearLabel(yearData.year)}</p>
                      <ul className="mt-4 space-y-2.5">
                        {yearData.subjects.map((subject) => (
                          <li
                            key={subject}
                            className="flex items-start gap-2.5 text-[0.94rem] leading-snug text-ink-2"
                          >
                            <span className="mt-[0.55rem] h-px w-3 shrink-0 bg-line-strong" />
                            {subject}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {abilities.length > 0 && (
              <section aria-labelledby="abilities">
                <p className="eyebrow" id="abilities">
                  {detail('abilitiesLabel')}
                </p>
                <h2 className="h2 mt-4">{t('abilities')}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {abilities.map((ability) => (
                    <li
                      key={ability}
                      className="flex items-center gap-3 rounded-[4px] border border-line px-4 py-3.5 text-[0.95rem] text-ink"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {ability}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {careers && (
              <section aria-labelledby="careers">
                <p className="eyebrow" id="careers">
                  {detail('careersLabel')}
                </p>
                <h2 className="h2 mt-4">{t('careers')}</h2>
                <p className="body-copy mt-5 max-w-2xl">{careers}</p>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="card p-6">
                <h2 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-3">
                  {detail('quickFacts')}
                </h2>
                <dl className="mt-4 divide-y divide-line">
                  {[
                    [detail('degree'), degree],
                    [detail('duration'), duration],
                    [detail('type'), type],
                    [detail('school'), school],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value]) => (
                      <div key={label} className="flex items-start justify-between gap-4 py-3">
                        <dt className="text-[0.86rem] text-ink-3">{label}</dt>
                        <dd className="text-end text-[0.92rem] text-ink">{value}</dd>
                      </div>
                    ))}
                </dl>
              </div>

              <div className="rounded-[6px] border border-brand/30 bg-brand-soft p-6">
                <p className="text-[0.94rem] leading-relaxed text-ink-2">{detail('intlNote')}</p>
                <Link
                  href={`/${locale}/admissions`}
                  className="link-quiet mt-3 inline-block text-[0.92rem] font-medium text-ink"
                >
                  {detail('intlLink')}
                </Link>
              </div>

              {requirements.length > 0 && (
                <div className="card p-6">
                  <h2 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-3">
                    {t('requirements')}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {requirements.map((req) => (
                      <li
                        key={req}
                        className="flex gap-2.5 text-[0.92rem] leading-relaxed text-ink-2"
                      >
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-jade"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 12.5l4.5 4.5L19.5 6.5"
                          />
                        </svg>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {contact && (
                <div className="rounded-[6px] border border-line bg-paper-2 p-6">
                  <h2 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-3">
                    {t('contact')}
                  </h2>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{contact}</p>
                  <Link
                    href={`/${locale}/contact`}
                    className="btn btn--ghost mt-4 w-full py-2.5 text-[0.88rem]"
                  >
                    {detail('contactOffice')}
                  </Link>
                </div>
              )}

              <div className="media media-zoom aspect-[4/3]">
                <Image
                  src="/images/campus/staff-student-talk.jpg"
                  alt={detail('studentsAlt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <PhotoTrigger items={sideItems} index={0} label={nav('campusLife')} />
              </div>

              <figure className="media media-zoom aspect-[4/3]">
                <Image
                  src="/images/campus/crystal-palace-dusk.jpg"
                  alt={home('gallery8')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060913]/80 to-transparent p-3.5 pe-3.5 text-[0.82rem] text-[#f6f2e9]">
                  {home('gallery8')}
                </figcaption>
                <PhotoTrigger items={sideItems} index={1} label={nav('campusLife')} />
              </figure>
            </div>
          </aside>
        </div>
      </div>

      {/* Campus gallery */}
      <section className="shell pb-14 sm:pb-20" aria-label={home('galleryLabel')}>
        <PhotoStrip
          label={photoDetails('groupPractice')}
          items={[
            { src: '/images/campus/media-training.jpg', caption: photoDetails('mediaTraining') },
            { src: '/images/campus/documentary-shoot.jpg', caption: photoDetails('documentaryShoot') },
            { src: '/images/campus/library-students.jpg', caption: photoDetails('libraryStudents') },
          ]}
        />
      </section>

      {/* Siblings */}
      {siblings.length > 0 && (
        <section className="section border-t border-line bg-paper-2/60">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{detail('moreLabel')}</p>
                <h2 className="h2 mt-4">{t('similarPrograms')}</h2>
              </div>
              <Link href={`/${locale}/programs`} className="link-quiet text-[0.92rem]">
                {t('backToPrograms')}
              </Link>
            </div>

            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.slice(0, 6).map(([key, label]) => (
                <li key={key} className="border-t border-line">
                  <Link
                    href={`/${locale}/programs/${key}`}
                    className="group flex items-center justify-between gap-3 py-4 text-[0.95rem] text-ink-2 transition-colors hover:text-brand"
                  >
                    {label}
                    <svg
                      className="h-3.5 w-3.5 opacity-40 transition-transform group-hover:translate-x-1 group-hover:opacity-100"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
