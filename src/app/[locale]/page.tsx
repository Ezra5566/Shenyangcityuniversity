'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import {
  Arrow,
  BilingualMark,
  ClosingBand,
  Marquee,
  SectionHead,
} from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { CountUp, Reveal, SplitReveal } from '@/components/ui/motion';
import { platformHref } from '@/lib/platforms';

const EASE = [0.16, 1, 0.3, 1] as const;

const OFFICIAL_ABOUT = 'https://www.shenyangcu.edu.cn/gywm/';
const OFFICIAL_SIE = 'https://www.shenyangcu.edu.cn/gywm/jgsz/jxdw/gjjyxy/';

const FEATURED = [
  { slug: 'cs', faculty: 'engineering', image: '/images/computerscience&technology.jpg' },
  { slug: 'ai', faculty: 'engineering', image: '/images/official/robot-lab.jpg' },
  { slug: 'bizadmin', faculty: 'business', image: '/images/students.jpg' },
  { slug: 'civil', faculty: 'engineering', image: '/images/civilengineering.jpg' },
];

const RECOGNITION_KEYS = [1, 2, 3, 4, 5, 6];
const FIELD_COUNT = 6;
const MILESTONE_COUNT = 8;

const GALLERY = [
  {
    src: '/images/campus/green-island-lecture-hall.jpg',
    key: 'gallery1',
    span: 'sm:col-span-4 sm:row-span-2',
    sizes: '(max-width: 640px) 100vw, 50vw',
  },
  {
    src: '/images/sunset.jpg',
    key: 'gallery2',
    span: 'sm:col-span-2 sm:row-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/W020220607381355757857.jpg',
    key: 'gallery3',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/schooltrip.jpg',
    key: 'gallery4',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/marathon.jpg',
    key: 'gallery5',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/crystal-palace-rose.jpg',
    key: 'gallery6',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/computerscience&technology.jpg',
    key: 'gallery7',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/campus/crystal-palace-dusk.jpg',
    key: 'gallery8',
    span: 'sm:col-span-3 sm:row-span-2',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/campus/baiqing-palace-lawn.jpg',
    key: 'gallery9',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/campus/crystal-palace-day.jpg',
    key: 'gallery10',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/campus/campus-gate-flowers.jpg',
    key: 'gallery11',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/official/robot-lab.jpg',
    key: 'gallery12',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/campus-gate-roses.jpg',
    key: 'gallery13',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/yuanzhongyuan-community.jpg',
    key: 'gallery14',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/hotel-management-college.jpg',
    key: 'gallery15',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/green-island-club.jpg',
    key: 'gallery16',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 30vw',
  },
  {
    src: '/images/campus/robotics-lab.jpg',
    key: 'gallery17',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
  {
    src: '/images/campus/baihuayuan-community-dusk.jpg',
    key: 'gallery18',
    span: 'sm:col-span-3',
    sizes: '(max-width: 640px) 100vw, 40vw',
  },
];

export default function HomePage() {
  const t = useTranslations();
  const home = useTranslations('home');
  const about = useTranslations('about');
  const programs = useTranslations('programs');
  const locale = useLocale();
  const reduce = useReducedMotion();

  const [activeProgram, setActiveProgram] = useState(0);

  const facultyData = programs.raw('faculties') as Record<
    string,
    { name: string; programs: Record<string, string> }
  >;

  const stats = [
    { value: about('stats.students'), label: about('stats.studentsLabel') },
    { value: about('stats.faculty'), label: about('stats.facultyLabel') },
    { value: '182', label: about('factPartners') },
    { value: '40+', label: about('factCountries') },
  ];

  const facts = [
    { value: '2001', label: home('metaFounded') },
    { value: home('factCampusValue'), label: home('factCampusLabel') },
    { value: home('factBuildingsValue'), label: home('factBuildingsLabel') },
    { value: home('factLibraryValue'), label: home('factLibraryLabel') },
  ];

  const fields = Array.from({ length: FIELD_COUNT }, (_, i) => home(`field${i + 1}`));

  const recognition = RECOGNITION_KEYS.map((n) => ({
    value: home(`rec${n}Value`),
    title: home(`rec${n}Title`),
    desc: home(`rec${n}Desc`),
  }));

  const milestones = Array.from({ length: MILESTONE_COUNT }, (_, i) => ({
    year: home(`m${i + 1}Year`),
    title: home(`m${i + 1}Title`),
    desc: home(`m${i + 1}Desc`),
  }));

  const communities = (home.raw('communities') as string[] | undefined) ?? [];

  const gallery = GALLERY.map((item) => ({
    ...item,
    caption: home(item.key),
  }));

  const galleryItems: LightboxItem[] = gallery.map((item) => ({
    src: item.src,
    title: item.caption,
  }));
  const aboutItems: LightboxItem[] = [
    { src: '/images/campus/lotus-dusk.jpg', title: home('aboutImageAlt') },
    { src: '/images/campus/rotunda-reflection.jpg', title: home('aboutImageAlt2') },
  ];
  const campusItems: LightboxItem[] = [
    { src: '/images/official/crystal-palace-lake.jpg', title: home('campusImageAlt') },
    { src: '/images/official/campus-arch.jpg', title: home('campusImageAlt2') },
  ];
  const bannerItems: LightboxItem[] = [
    { src: '/images/students.jpg', title: home('bannerImageAlt') },
  ];
  const mottoItems: LightboxItem[] = [
    { src: '/images/sunset.jpg', title: home('mottoImageAlt') },
  ];

  return (
    <div className="flex flex-col">
      {/* ============================= HERO ============================ */}
      <section className="relative isolate flex min-h-[35rem] flex-col overflow-hidden bg-[#0c0a10] text-[#f6f2e9] sm:min-h-[39rem] md:min-h-[43rem]">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 animate-kenburns">
            <Image
              src="/images/campus/crystal-palace-rose.jpg"
              alt={home('heroImageAlt')}
              fill
              priority
              sizes="(min-width: 768px) 100vw, 0px"
              className="hidden object-cover object-center md:block"
            />
            <Image
              src="/images/campus/campus-gate-roses.jpg"
              alt={home('heroImageAltMobile')}
              fill
              priority
              sizes="(max-width: 767px) 100vw, 0px"
              className="object-cover object-center md:hidden"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/95 via-[#060913]/70 to-[#060913]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/95 via-[#060913]/15 to-[#060913]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_85%_10%,rgba(32,50,118,0.5),transparent_60%)]" />
        </div>

        <div className="shell relative flex flex-1 flex-col justify-end pb-7 pt-16 sm:pb-10 sm:pt-20 md:pt-24">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-[0.74rem] uppercase tracking-[0.2em] text-white/80">
              <span>01</span>
              <span className="h-px w-8 bg-white/40" />
              <span>{home('eyebrow')}</span>
            </p>
          </Reveal>

          <h1 className="mt-6">
            <SplitReveal
              as="span"
              text={t('hero.title')}
              className="display block max-w-[13ch] text-white"
              delay={0.1}
              stagger={0.07}
            />
            <span
              className="soft-in mt-4 block font-display text-[clamp(1.5rem,3.2vw,2.6rem)] leading-tight text-white/85"
              style={{ animationDelay: '0.5s' }}
            >
              <BilingualMark />
            </span>
          </h1>

          <p
            className="soft-in mt-6 max-w-xl text-[1.02rem] leading-relaxed text-white/85 sm:text-[1.12rem]"
            style={{ animationDelay: '0.62s' }}
          >
            {t('hero.description')}
          </p>

          <div
            className="soft-in mt-8 flex flex-wrap items-center gap-3"
            style={{ animationDelay: '0.74s' }}
          >
            <Link
              href={`/${locale}/programs`}
              className="btn group bg-[#f6f2e9] text-[#191420] hover:bg-white"
            >
              {t('hero.cta')}
              <Arrow />
            </Link>
            <Link
              href={`/${locale}/about`}
              className="btn border border-white/30 text-white hover:bg-white/10"
            >
              {t('hero.ctaSecondary')}
            </Link>
          </div>

          <p
            className="soft-in mt-6 inline-flex items-center gap-2.5 text-[0.86rem] text-white/85"
            style={{ animationDelay: '0.84s' }}
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
            </span>
            {programs('englishTaught')}
          </p>

          <dl
            className="soft-in mt-8 grid grid-cols-2 gap-x-6 gap-y-5 rounded-[var(--radius)] border border-white/20 bg-white/[0.08] px-5 py-5 backdrop-blur-xl sm:grid-cols-4 sm:px-7"
            style={{ animationDelay: '0.92s' }}
          >
            {[
              { k: home('metaFounded'), v: '2001' },
              { k: home('metaPrograms'), v: '42' },
              { k: home('metaDisciplines'), v: '9' },
              { k: home('metaLocation'), v: 'Shenyang · 沈阳' },
            ].map((item) => (
              <div key={item.k}>
                <dt className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/70">
                  {item.k}
                </dt>
                <dd className="mt-1.5 numeral text-xl leading-none text-white sm:text-2xl">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============================ MARQUEE ========================== */}
      <Marquee items={[home('marquee1'), home('marquee2'), home('marquee3'), home('marquee4')]} />

      {/* ============================= STATS =========================== */}
      <section className="shell py-12 sm:py-16" aria-label={home('statsLabel')}>
        <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-0">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.07}
              className={`md:px-8 ${i !== 0 ? 'md:border-s md:border-line' : ''} ${
                i === 0 ? 'md:ps-0' : ''
              }`}
            >
              <dd className="numeral text-[clamp(2.4rem,4.6vw,3.7rem)] leading-none text-ink">
                <CountUp value={stat.value} />
              </dd>
              <dt className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-3">
                {stat.label}
              </dt>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* ======================== THE UNIVERSITY ======================= */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHead
            index="02"
            label={home('aboutLabel')}
            title={home('aboutTitle')}
            description={home('aboutLead')}
            aside={
              <a
                href={OFFICIAL_ABOUT}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost group"
              >
                {home('aboutLink')}
                <Arrow />
              </a>
            }
          />

          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col lg:col-span-5">
              <Reveal>
                <p className="body-copy">{home('aboutBody1')}</p>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="body-copy mt-5">{home('aboutBody2')}</p>
              </Reveal>
              <Reveal delay={0.12}>
                <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line-strong pt-7">
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dd className="numeral text-[clamp(1.7rem,2.4vw,2.2rem)] leading-none text-ink">
                        {fact.value}
                      </dd>
                      <dt className="mt-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-3">
                        {fact.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="relative lg:col-span-7">
              <Reveal>
                <figure>
                  <div className="media media-zoom aspect-[16/10] sm:aspect-[16/9]">
                    <Image
                      src="/images/campus/lotus-dusk.jpg"
                      alt={home('aboutImageAlt')}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                    <PhotoTrigger items={aboutItems} index={0} label={home('aboutLabel')} />
                  </div>
                </figure>
              </Reveal>

              <Reveal
                delay={0.12}
                className="mt-5 lg:absolute lg:-bottom-10 lg:-right-6 lg:mt-0 lg:w-[43%] lg:max-w-[17rem]"
              >
                <div className="media media-zoom aspect-[16/10] border-4 border-paper shadow-[var(--shadow-lift)]">
                  <Image
                    src="/images/campus/rotunda-reflection.jpg"
                    alt={home('aboutImageAlt2')}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <PhotoTrigger items={aboutItems} index={1} label={home('aboutLabel')} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STRENGTHS & RECOGNITION ================== */}
      <section className="section border-t border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="03"
            label={home('strengthsLabel')}
            title={home('strengthsTitle')}
            description={home('strengthsDesc')}
          />

          <Reveal delay={0.08}>
            <div className="mt-9 max-w-4xl border-s-2 border-brand ps-5">
              <p className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] leading-snug text-ink">
                {home('accoladeZh')}
              </p>
              {home('accolade') !== home('accoladeZh') && (
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-3">
                  {home('accolade')}
                </p>
              )}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <ul className="border-t border-line-strong lg:col-span-7">
              {fields.map((field, i) => (
                <li key={field} className="border-b border-line">
                  <Reveal delay={(i % 3) * 0.05}>
                    <div className="group flex items-baseline gap-5 py-5 sm:gap-8 sm:py-6">
                      <span className="w-7 shrink-0 font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                        0{i + 1}
                      </span>
                      <span className="font-display text-[clamp(1.4rem,2.3vw,1.95rem)] leading-snug text-ink transition-colors duration-300 group-hover:text-brand">
                        {field}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative h-full overflow-hidden rounded-[var(--radius)] bg-[#0c1020] p-7 text-[#f6f2e9] sm:p-9">
                <Image
                  src="/images/official/robot-lab.jpg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover opacity-20"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-b from-[#0c1020]/85 via-[#0c1020]/92 to-[#0c1020]"
                  aria-hidden="true"
                />
                <div className="relative">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.2em] text-white/70">
                    {home('recognitionLabel')}
                  </p>
                  <ul className="mt-6">
                    {recognition.map((item) => (
                      <li
                        key={item.title}
                        className="border-t border-white/15 py-5 first:border-t-0 first:pt-0 last:pb-0"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          {item.value && (
                            <span className="numeral shrink-0 text-3xl leading-none text-white sm:text-4xl">
                              {item.value}
                            </span>
                          )}
                          <span className="h3 text-white">{item.title}</span>
                        </div>
                        <p className="mt-2.5 text-[0.92rem] leading-relaxed text-white/80">
                          {item.desc}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <p className="mt-8 text-[0.82rem] text-ink-3">
              <a
                href={OFFICIAL_ABOUT}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet underline decoration-line-strong underline-offset-4"
              >
                {home('aboutSource')}
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ============================= STORY =========================== */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHead
            index="04"
            label={home('historyLabel')}
            title={home('historyTitle')}
            description={home('historyDesc')}
          />

          <ol className="mt-12 border-t border-line-strong lg:mt-16">
            {milestones.map((item, i) => (
              <li key={item.year} className="border-b border-line">
                <Reveal
                  delay={(i % 4) * 0.04}
                  className="grid gap-2 py-6 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[8rem_minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-baseline lg:gap-10"
                >
                  <span className="numeral text-[clamp(2rem,3.2vw,2.8rem)] leading-none text-ink">
                    {item.year}
                  </span>
                  <h3 className="h3 text-ink">{item.title}</h3>
                  <p className="body-copy text-[0.98rem] sm:col-start-2 lg:col-start-3">
                    {item.desc}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ========================= CAMPUS LIFE ========================= */}
      <section className="section border-t border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="05"
            label={home('campusLabel')}
            title={home('campusTitle')}
            description={home('campusDesc')}
            aside={
              <Link href={`/${locale}/campus-life`} className="btn btn--ghost group">
                {home('galleryCta')}
                <Arrow />
              </Link>
            }
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col gap-6 lg:col-span-6">
              <Reveal>
                <figure>
                  <div className="media media-zoom aspect-[16/10]">
                    <Image
                      src="/images/official/crystal-palace-lake.jpg"
                      alt={home('campusImageAlt')}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <PhotoTrigger items={campusItems} index={0} label={home('campusLabel')} />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-3">
                    <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                    {home('campusImageAlt')}
                  </figcaption>
                </figure>
              </Reveal>
              <Reveal delay={0.08}>
                <figure>
                  <div className="media media-zoom aspect-[16/9]">
                    <Image
                      src="/images/official/campus-arch.jpg"
                      alt={home('campusImageAlt2')}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <PhotoTrigger items={campusItems} index={1} label={home('campusLabel')} />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-3">
                    <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                    {home('campusImageAlt2')}
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal>
                <h3 className="h3">{home('communitiesTitle')}</h3>
                <p className="body-copy mt-3">{home('communitiesDesc')}</p>
                {communities.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {communities.map((name) => (
                      <li
                        key={name}
                        className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.82rem] leading-snug text-ink-2"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>

              <Reveal delay={0.06}>
                <div className="mt-8 border-t border-line pt-7">
                  <h3 className="h3">{home('roomsTitle')}</h3>
                  <p className="body-copy mt-3">{home('roomsDesc')}</p>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-8 border-t border-line pt-7">
                  <h3 className="h3">{home('clubsTitle')}</h3>
                  <p className="body-copy mt-3">{home('clubsDesc')}</p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <dl className="mt-8 grid grid-cols-3 gap-5 border-t border-line-strong pt-7">
                  {[
                    { v: '8', l: home('campusStat1Label') },
                    { v: '21', l: home('campusStat2Label') },
                    { v: '11', l: home('campusStat3Label') },
                  ].map((item) => (
                    <div key={item.l}>
                      <dd className="numeral text-[clamp(2rem,3vw,2.6rem)] leading-none text-ink">
                        {item.v}
                      </dd>
                      <dt className="mt-2 text-[0.8rem] leading-snug text-ink-3">{item.l}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= INTERNATIONAL BAND ==================== */}
      <section className="section border-t border-line">
        <div className="shell">
          <div className="grid items-stretch gap-0 overflow-hidden rounded-[var(--radius)] border border-line bg-paper lg:grid-cols-2">
            <div className="relative min-h-[18rem] lg:min-h-[30rem]">
              <Image
                src="/images/students.jpg"
                alt={home('bannerImageAlt')}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/45 to-transparent lg:bg-gradient-to-r" />
              <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-3 rounded-2xl border border-white/25 bg-[#060913]/65 py-2 pe-4 ps-2 backdrop-blur-md">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/10 p-1.5">
                    <Image
                      src="/images/brand/sie-logo-light.png"
                      alt={home('sieLogoAlt')}
                      width={360}
                      height={360}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="text-[0.78rem] leading-tight text-white">
                    School of International Education
                    <span className="mt-0.5 block text-[0.72rem] text-white/75">
                      国际教育学院
                    </span>
                  </span>
                </span>
                <span className="rounded-full border border-white/25 bg-[#060913]/65 px-4 py-2 text-[0.78rem] text-white backdrop-blur-md">
                  {home('bannerBadge')}
                </span>
              </div>
              <PhotoTrigger items={bannerItems} index={0} label={home('globalLabel')} />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <Reveal>
                <p className="eyebrow">
                  <span>06</span> {home('globalLabel')}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="h2 mt-5 max-w-[18ch]">{home('bannerTitle')}</h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="body-copy mt-5 max-w-lg">{home('bannerDesc')}</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 max-w-lg text-[0.86rem] leading-relaxed text-ink-3">
                  {home('bannerPartners')}
                </p>
              </Reveal>
              <Reveal delay={0.17}>
                <a
                  href={OFFICIAL_SIE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet mt-4 inline-flex items-center gap-2 text-[0.88rem] underline decoration-line-strong underline-offset-4"
                >
                  {home('sieOfficial')}
                  <Arrow />
                </a>
              </Reveal>
              <Reveal delay={0.18}>
                <dl className="mt-7 grid grid-cols-3 gap-4 border-t border-line pt-6">
                  {[
                    { v: '182', l: about('factPartners') },
                    { v: '40+', l: home('statCountries') },
                    { v: '595+', l: home('statIntlStudents') },
                  ].map((item) => (
                    <div key={item.l}>
                      <dd className="numeral text-[clamp(1.7rem,2.4vw,2.2rem)] leading-none text-ink">
                        {item.v}
                      </dd>
                      <dt className="mt-2 text-[0.76rem] leading-snug text-ink-3">{item.l}</dt>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.22}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/${locale}/admissions`} className="btn btn--primary group">
                    {home('viewAdmissions')}
                    <Arrow />
                  </Link>
                  <Link href={`/${locale}/chinese-language`} className="btn btn--ghost">
                    {t('nav.language')}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =========================== PROGRAMS ========================== */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHead
            index="07"
            label={programs('subtitle')}
            title={home('featuredTitle')}
            description={home('featuredDesc')}
            aside={
              <Link href={`/${locale}/programs`} className="btn btn--ghost group">
                {home('allPrograms')}
                <Arrow />
              </Link>
            }
          />

          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            {/* Image that follows the hovered program */}
            <div className="relative hidden min-h-[26rem] lg:block">
              <div className="media sticky top-28 h-[30rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={FEATURED[activeProgram].image}
                    initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={FEATURED[activeProgram].image}
                      alt={
                        facultyData[FEATURED[activeProgram].faculty]?.programs[
                          FEATURED[activeProgram].slug
                        ] ?? ''
                      }
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-[#f6f2e9]">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-white/60">
                    {facultyData[FEATURED[activeProgram].faculty]?.name}
                  </p>
                  <p className="mt-2 font-display text-2xl">
                    {facultyData[FEATURED[activeProgram].faculty]?.programs[
                      FEATURED[activeProgram].slug
                    ]}
                  </p>
                </div>
              </div>
            </div>

            {/* Program rows */}
            <ul className="border-t border-line">
              {FEATURED.map((program, i) => {
                const faculty = facultyData[program.faculty];
                const name = faculty?.programs[program.slug] ?? program.slug;
                return (
                  <li key={program.slug} className="border-b border-line">
                    <Link
                      href={`/${locale}/programs/${program.slug}`}
                      onMouseEnter={() => setActiveProgram(i)}
                      onFocus={() => setActiveProgram(i)}
                      className="group flex items-center gap-5 py-7 sm:py-8"
                    >
                      <span className="w-8 font-mono text-[0.74rem] tracking-[0.2em] text-ink-3">
                        0{i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight text-ink transition-colors duration-300 group-hover:text-brand">
                          {name}
                        </span>
                        <span className="mt-1.5 block font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-3">
                          {faculty?.name} · {programs('degree')}
                        </span>
                      </span>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-all duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-paper">
                        <Arrow />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ============================ GALLERY ========================== */}
      <section className="section border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="08"
            label={home('galleryLabel')}
            title={home('galleryTitle')}
            description={home('galleryDesc')}
            aside={
              <Link href={`/${locale}/campus-life`} className="btn btn--ghost group">
                {home('galleryCta')}
                <Arrow />
              </Link>
            }
          />

          <div className="mt-12 grid auto-rows-[11rem] grid-cols-1 gap-3 sm:auto-rows-[12rem] sm:grid-flow-row-dense sm:grid-cols-6 sm:gap-4">
            {gallery.map((item, i) => (
              <Reveal
                key={item.key}
                delay={(i % 3) * 0.06}
                className={`${item.span} group relative`}
              >
                <figure className="media media-zoom h-full w-full">
                  <Image
                    src={item.src}
                    alt={item.caption}
                    fill
                    sizes={item.sizes}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-[#060913]/10 to-transparent transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pe-4 text-[#f6f2e9] transition-all duration-500 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    <span className="text-[0.92rem] font-medium">{item.caption}</span>
                    <span className="font-mono text-[0.7rem] tracking-[0.2em] text-white/60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </figcaption>
                  <PhotoTrigger items={galleryItems} index={i} label={home('galleryLabel')} />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= MOTTO =========================== */}
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="media media-zoom aspect-[4/5] max-h-[34rem]">
                  <Image
                    src="/images/sunset.jpg"
                    alt={home('mottoImageAlt')}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <PhotoTrigger items={mottoItems} index={0} label={home('mottoLabel')} />
                </div>
                <div className="absolute -bottom-6 -right-4 hidden rounded-[4px] border border-line bg-paper px-5 py-4 shadow-[var(--shadow-soft)] sm:block">
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.22em] text-ink-3">
                    {home('mottoLabel')}
                  </p>
                  <p className="mt-1 font-display text-lg text-ink">2001 — 2026</p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow">
                  <span>09</span> {home('mottoEyebrow')}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-7 font-display text-[clamp(2.6rem,5.6vw,4.5rem)] leading-[1.08] text-ink">
                  我行，我能
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-3 font-display text-xl italic text-ink-2 sm:text-2xl">
                  “I can do it — I am capable.”
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="lead mt-7 max-w-xl">{home('mottoDesc')}</p>
              </Reveal>
              <Reveal delay={0.22}>
                <p className="mt-6 max-w-xl border-l-2 border-gold/70 pl-4 text-[0.95rem] leading-relaxed text-ink-2">
                  {home('mottoEthos')}
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-3">
                  {[
                    { v: '182', l: about('factPartners') },
                    { v: '40+', l: home('statCountries') },
                    { v: '10', l: home('metaFaculties') },
                  ].map((item) => (
                    <div key={item.l}>
                      <p className="numeral text-2xl text-ink">{item.v}</p>
                      <p className="mt-1.5 text-xs leading-snug text-ink-3">{item.l}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== CTA =========================== */}
      <ClosingBand
        eyebrow={home('applyEyebrow')}
        title={home('ctaTitle')}
        description={home('ctaDesc')}
        image="/images/naturalBeauty.jpg"
        primary={{ href: platformHref(locale, 'apply'), label: home('applyNow') }}
        secondary={{ href: `/${locale}/contact`, label: home('contactUs') }}
      />
    </div>
  );
}
