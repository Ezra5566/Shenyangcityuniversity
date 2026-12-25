'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ClosingBand, PageHero, PhotoStrip, SectionHead, Arrow } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';

const EASE = [0.16, 1, 0.3, 1] as const;

const FACULTY_IMAGES: Record<string, string> = {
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

const FACULTY_LOGOS: Record<string, string> = {
  engineering: '/images/schools/engineering.png',
  medicine: '/images/schools/health.png',
  humanities: '/images/schools/culture.png',
  arts: '/images/schools/arts.png',
  business: '/images/schools/business.png',
  hospitality: '/images/schools/hospitality.png',
  general: '/images/schools/general.png',
  marxism: '/images/schools/marxism.png',
  international: '/images/schools/international.png',
  continuous: '/images/schools/continuous.png',
};

const FACULTY_ORDER = [
  'engineering',
  'medicine',
  'humanities',
  'arts',
  'business',
  'hospitality',
  'general',
  'marxism',
  'international',
  'continuous',
] as const;

export default function ProgramsPage() {
  const t = useTranslations('programs');
  const home = useTranslations('home');
  const photoDetails = useTranslations('photoDetails');
  const locale = useLocale();
  const reduce = useReducedMotion();

  const [active, setActive] = useState<string>('engineering');

  const faculties = t.raw('faculties') as Record<
    string,
    { name: string; programs: Record<string, string>; note?: string }
  >;

  const activeFaculty = faculties[active];
  const activePrograms = Object.entries(activeFaculty?.programs ?? {});
  const hasPrograms = activePrograms.length > 0;
  const intlPrograms = t.raw('intlPrograms') as { name: string; slug: string }[];
  const previewItems: LightboxItem[] = [
    {
      src: FACULTY_IMAGES[active] ?? '/images/naturalBeauty.jpg',
      title: activeFaculty?.name ?? '',
    },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={t('label')}
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        image="/images/computerscience&technology.jpg"
        imageAlt={t('heroAlt')}
        meta={[
          { label: t('metaFaculties'), value: '10' },
          { label: t('metaPrograms'), value: t('metaProgramsValue') },
          { label: t('metaDuration'), value: t('duration') },
          { label: t('metaDegree'), value: t('degree') },
        ]}
      />

      {/* International admissions */}
      <section className="shell pt-14 sm:pt-20" aria-labelledby="intl-programmes">
        <Reveal>
          <div className="rounded-[var(--radius)] border border-line bg-paper-2/70 p-6 sm:p-9 lg:p-11">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="eyebrow">{t('intlLabel')}</p>
                <h2 id="intl-programmes" className="h2 mt-4 max-w-[18ch]">
                  {t('intlTitle')}
                </h2>
                <p className="body-copy mt-4">{t('intlDesc')}</p>
                <p className="mt-5 text-[0.88rem] leading-relaxed text-ink-3">
                  {t('intlNote')}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="border-t border-line-strong">
                  <li className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <Link
                      href={`/${locale}/chinese-language`}
                      className="font-display text-[1.2rem] leading-snug text-ink transition-colors hover:text-brand sm:text-[1.35rem]"
                    >
                      {t('intlLanguage')}
                    </Link>
                    <span className="shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-3">
                      {t('intlLanguageMeta')}
                    </span>
                  </li>
                  {intlPrograms.map((program) => (
                    <li
                      key={program.slug}
                      className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <Link
                        href={`/${locale}/programs/${program.slug}`}
                        className="font-display text-[1.2rem] leading-snug text-ink transition-colors hover:text-brand sm:text-[1.35rem]"
                      >
                        {program.name}
                      </Link>
                      <span className="shrink-0 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-3">
                        {t('intlMeta')}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href={`/${locale}/admissions`} className="btn btn--primary group">
                    {t('intlCta')}
                    <Arrow />
                  </Link>
                  <Link href={`/${locale}/chinese-language`} className="btn btn--ghost">
                    {t('intlLanguageCta')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Faculty explorer */}
      <section className="section">
        <div className="shell">
          <SectionHead
            index="02"
            label={t('explorerLabel')}
            title={t('explorerTitle')}
            description={t('explorerDesc')}
            aside={
              <span className="font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ink-3">
                {t('explorerHint')}
              </span>
            }
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            {/* Faculty list */}
            <div className="min-w-0 lg:col-span-6">
              <ul className="border-t border-line">
                {FACULTY_ORDER.map((key, i) => {
                  const faculty = faculties[key];
                  if (!faculty) return null;
                  const isActive = key === active;
                  return (
                    <li key={key} className="border-b border-line">
                      <button
                        type="button"
                        onClick={() => setActive(key)}
                        aria-pressed={isActive}
                        className="group flex w-full items-center gap-4 py-5 text-start sm:gap-6 sm:py-6"
                      >
                        <span className="w-7 shrink-0 font-mono text-[0.73rem] tracking-[0.18em] text-ink-3">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {FACULTY_LOGOS[key] && (
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line">
                            <Image
                              src={FACULTY_LOGOS[key]}
                              alt=""
                              width={44}
                              height={44}
                              className="h-full w-full object-cover"
                            />
                          </span>
                        )}
                        <span className="flex-1">
                          <span
                            className={`block break-keep font-display text-[clamp(1.2rem,2.2vw,1.75rem)] leading-tight transition-colors duration-300 ${
                              isActive ? 'text-brand' : 'text-ink group-hover:text-ink-2'
                            }`}
                          >
                            {faculty.name}
                          </span>
                          <span className="mt-1 block font-mono text-[0.74rem] uppercase tracking-[0.14em] text-ink-3">
                            {Object.keys(faculty.programs).length > 0
                              ? `${Object.keys(faculty.programs).length} ${t('programCount')}`
                              : t('noPrograms')}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-500 ${
                            isActive
                              ? 'border-brand bg-brand text-paper'
                              : 'border-line text-ink-3 group-hover:border-ink-3'
                          }`}
                        >
                          <Arrow />
                        </span>
                      </button>
                      {/* Mobile inline programs */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={reduce ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={reduce ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="overflow-hidden lg:hidden"
                          >
                            <div className="grid gap-1 pb-6 ps-11">
                              {hasPrograms ? (
                                activePrograms.map(([slug, name]) => (
                                  <Link
                                    key={slug}
                                    href={`/${locale}/programs/${slug}`}
                                    className="flex items-center justify-between gap-3 border-b border-line/60 py-2.5 text-sm text-ink-2 last:border-0 hover:text-brand"
                                  >
                                    {name}
                                    <Arrow className="h-3.5 w-3.5 opacity-40" />
                                  </Link>
                                ))
                              ) : (
                                <p className="py-2 text-sm leading-relaxed text-ink-2">
                                  {activeFaculty?.note}
                                </p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Sticky preview */}
            <div className="hidden min-w-0 lg:col-span-6 lg:block">
              <div className="sticky top-28">
                <div className="media relative h-[20rem]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active}
                      initial={reduce ? false : { opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={FACULTY_IMAGES[active] ?? '/images/naturalBeauty.jpg'}
                        alt={activeFaculty?.name ?? ''}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6 text-[#f6f2e9]">
                    {FACULTY_LOGOS[active] && (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-white/40">
                        <Image
                          src={FACULTY_LOGOS[active]}
                          alt=""
                          width={48}
                          height={48}
                          className="h-full w-full object-cover"
                        />
                      </span>
                    )}
                    <div>
                      <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-white/80">
                        {t('facultyLabel')}
                      </p>
                      <p className="mt-2 break-keep font-display text-2xl">{activeFaculty?.name}</p>
                    </div>
                  </div>
                  <PhotoTrigger items={previewItems} index={0} label={t('facultyLabel')} />
                </div>

                <div className="mt-6">
                  {hasPrograms ? (
                    <>
                      <div className="flex items-baseline justify-between">
                        <p className="font-mono text-[0.73rem] uppercase tracking-[0.2em] text-ink-3">
                          {t('programsInFaculty')}
                        </p>
                        <span className="numeral text-lg text-ink">
                          {String(activePrograms.length).padStart(2, '0')}
                        </span>
                      </div>
                      <ul className="mt-4 grid grid-cols-2 gap-x-5">
                        {activePrograms.map(([slug, name], i) => (
                          <motion.li
                            key={slug}
                            initial={reduce ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.025, duration: 0.4, ease: EASE }}
                            className="border-b border-line/70"
                          >
                            <Link
                              href={`/${locale}/programs/${slug}`}
                              className="group flex items-center justify-between gap-2 py-2.5 text-[0.95rem] leading-snug text-ink-2 transition-colors hover:text-brand"
                            >
                              {name}
                              <Arrow className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                            </Link>
                          </motion.li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="rounded-[6px] border border-line bg-paper-2/70 p-5">
                      <p className="font-mono text-[0.73rem] uppercase tracking-[0.2em] text-ink-3">
                        {t('noPrograms')}
                      </p>
                      <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                        {activeFaculty?.note}
                      </p>
                      {active === 'international' && (
                        <div className="mt-5 flex flex-wrap gap-3">
                          <Link
                            href={`/${locale}/chinese-language`}
                            className="btn btn--ghost py-2.5 text-[0.88rem]"
                          >
                            {t('intlLanguage')}
                          </Link>
                          <Link
                            href={`/${locale}/admissions`}
                            className="btn btn--ghost py-2.5 text-[0.88rem]"
                          >
                            {t('intlCta')}
                          </Link>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus gallery */}
      <section className="shell pb-12 sm:pb-16" aria-label={home('galleryLabel')}>
        <PhotoStrip
          label={photoDetails('groupPractice')}
          items={[
            { src: '/images/campus/robot-soccer.jpg', caption: photoDetails('robotSoccer') },
            { src: '/images/campus/media-studio.jpg', caption: photoDetails('mediaStudio') },
            { src: '/images/campus/culinary-training.jpg', caption: photoDetails('culinaryTraining') },
          ]}
        />
      </section>

      {/* Facts strip */}
      <section className="border-y border-line bg-paper-2/60 py-12">
        <div className="shell">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { v: '10', l: t('metaFaculties'), d: t('factFaculties') },
              { v: t('duration'), l: t('metaDuration'), d: t('factDuration') },
              { v: t('degree'), l: t('metaDegree'), d: t('factDegree') },
            ].map((item, i) => (
              <Reveal key={item.l} delay={i * 0.07}>
                <p className="numeral text-3xl text-ink sm:text-4xl">{item.v}</p>
                <p className="mt-2 font-mono text-[0.73rem] uppercase tracking-[0.2em] text-ink-3">
                  {item.l}
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{item.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand
        eyebrow={home('applyEyebrow')}
        title={t('ctaTitle')}
        description={t('ctaDesc')}
        image="/images/naturalBeauty1.jpg"
        primary={{ href: `/${locale}/admissions`, label: t('ctaPrimary') }}
        secondary={{ href: `/${locale}/contact`, label: home('contactUs') }}
      />
    </div>
  );
}
