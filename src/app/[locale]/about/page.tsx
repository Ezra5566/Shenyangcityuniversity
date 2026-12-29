'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingBand, PageHero, SectionHead, Arrow } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { CountUp, Reveal } from '@/components/ui/motion';
import { platformHref } from '@/lib/platforms';

const OFFICIAL_SIE = 'https://www.shenyangcu.edu.cn/gywm/jgsz/jxdw/gjjyxy/';

const SEASONS: { src: string; key: string; home?: boolean }[] = [
  { src: '/images/campus/green-island-lecture-hall.jpg', key: 'season1' },
  { src: '/images/campus/marathon.jpg', key: 'season2' },
  { src: '/images/campus/campus-students-walk.jpg', key: 'season3' },
  { src: '/images/sunset.jpg', key: 'season4' },
  { src: '/images/campus/crystal-palace-dusk.jpg', key: 'gallery8', home: true },
  { src: '/images/campus/baiqing-palace-lawn.jpg', key: 'gallery9', home: true },
  { src: '/images/campus/crystal-palace-day.jpg', key: 'gallery10', home: true },
  { src: '/images/campus/campus-gate-roses.jpg', key: 'gallery13', home: true },
];

export default function AboutPage() {
  const about = useTranslations('about');
  const home = useTranslations('home');
  const nav = useTranslations('nav');
  const locale = useLocale();

  const stats = [
    { value: about('stats.students'), label: about('stats.studentsLabel') },
    { value: about('stats.programs'), label: about('stats.programsLabel') },
    { value: about('stats.faculty'), label: about('stats.facultyLabel') },
    { value: '10', label: about('stats.facultiesLabel') },
  ];

  const globalFacts = [
    { value: '182', label: about('factPartners') },
    { value: '40+', label: about('factCountries') },
    { value: '10', label: about('stats.facultiesLabel') },
  ];

  const seasonItems: LightboxItem[] = SEASONS.map((season) => ({
    src: season.src,
    title: season.home ? home(season.key) : about(season.key),
  }));
  const sieItems: LightboxItem[] = [
    { src: '/images/students.jpg', title: about('sieImageAlt'), detail: about('sieCaption') },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={about('label')}
        title={about('title')}
        subtitle={about('subtitle')}
        description={about('description')}
        image="/images/campus/campus-gate-roses.jpg"
        imageAlt={about('heroAlt')}
        meta={[
          { label: about('metaFounded'), value: '2001' },
          { label: about('metaLocation'), value: 'Shenyang · 沈阳' },
          { label: about('metaType'), value: about('metaTypeValue') },
          { label: about('metaAlliance'), value: about('metaAllianceValue') },
        ]}
      />

      {/* Intro + stats */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow">
                  <span>02</span> {about('introLabel')}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="h1 mt-6 max-w-[20ch]">{about('introTitle')}</h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lead mt-6 max-w-xl">{about('introText')}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={`/${locale}/programs`} className="btn btn--primary group">
                    {nav('programs')}
                    <Arrow />
                  </Link>
                  <Link href={`/${locale}/campus-life`} className="btn btn--ghost">
                    {nav('campusLife')}
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8">
                {stats.map((stat, i) => (
                  <Reveal key={stat.label} delay={i * 0.06}>
                    <dd className="numeral text-[clamp(2.2rem,4vw,3.2rem)] leading-none text-ink">
                      <CountUp value={stat.value} />
                    </dd>
                    <dt className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-3">
                      {stat.label}
                    </dt>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Motto plate */}
      <section className="pb-4">
        <div className="shell">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius)]">
              <div className="relative h-[22rem] sm:h-[26rem]">
                <Image
                  src="/images/campus/green-island-lecture-hall.jpg"
                  alt={about('mottoImageAlt')}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#060913]/80 via-[#060913]/45 to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-7 text-[#f6f2e9] sm:p-12">
                <p className="font-mono text-[0.74rem] uppercase tracking-[0.24em] text-white/80">
                  {about('mottoLabel')}
                </p>
                <p className="mt-4 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-none">
                  我行，我能
                </p>
                <p className="mt-3 max-w-md font-display text-lg italic text-white/80 sm:text-xl">
                  {about('mottoText')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section">
        <div className="shell">
          <SectionHead
            index="03"
            label={about('principlesLabel')}
            title={about('principlesTitle')}
            description={about('principlesDesc')}
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:mt-16">
            {[
              { no: '01', title: about('mission'), text: about('missionText') },
              { no: '02', title: about('vision'), text: about('visionText') },
            ].map((item, i) => (
              <Reveal key={item.no} delay={i * 0.08}>
                <article className="card h-full p-7 sm:p-10">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[0.74rem] tracking-[0.22em] text-ink-3">
                      {item.no}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-jade" aria-hidden="true" />
                  </div>
                  <h3 className="h2 mt-10">{item.title}</h3>
                  <p className="body-copy mt-4">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Four seasons */}
      <section className="section border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="04"
            label={about('seasonsLabel')}
            title={about('seasonsTitle')}
            description={about('seasonsDesc')}
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONS.map((season, i) => {
              const caption = season.home ? home(season.key) : about(season.key);
              return (
                <Reveal key={season.src} delay={(i % 4) * 0.06}>
                  <figure className="group">
                    <div className="media media-zoom aspect-[4/3]">
                      <Image
                        src={season.src}
                        alt={caption}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover"
                      />
                      <PhotoTrigger items={seasonItems} index={i} label={about('seasonsTitle')} />
                    </div>
                    <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-line pt-3">
                      <span className="text-[0.93rem] leading-snug text-ink">{caption}</span>
                      <span className="font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* International education */}
      <section className="section">
        <div className="shell">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="order-2 lg:order-1">
              <Reveal>
                <p className="eyebrow">
                  <span>05</span> {about('sieLabel')}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="mt-5 flex items-center gap-4 sm:gap-5">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line p-1.5 sm:h-[4.5rem] sm:w-[4.5rem]">
                    <Image
                      src="/images/brand/sie-logo.png"
                      alt={home('sieLogoAlt')}
                      width={360}
                      height={360}
                      className="h-full w-full object-contain dark:hidden"
                    />
                    <Image
                      src="/images/brand/sie-logo-light.png"
                      alt=""
                      width={360}
                      height={360}
                      className="hidden h-full w-full object-contain dark:block"
                    />
                  </span>
                  <h2 className="h2 max-w-[18ch]">{about('sieTitle')}</h2>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lead mt-5">{about('sieDesc')}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-[0.97rem] leading-relaxed text-ink-2">{about('sieDesc2')}</p>
              </Reveal>
              <Reveal delay={0.22}>
                <a
                  href={OFFICIAL_SIE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-quiet mt-5 inline-flex items-center gap-2 text-[0.9rem] underline decoration-line-strong underline-offset-4"
                >
                  {about('sieOfficial')}
                  <Arrow />
                </a>
              </Reveal>

              <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-line pt-6">
                {globalFacts.map((fact) => (
                  <div key={fact.label}>
                    <dd className="numeral text-2xl text-ink sm:text-3xl">{fact.value}</dd>
                    <dt className="mt-2 text-[0.85rem] leading-snug text-ink-3">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <Reveal className="order-1 lg:order-2">
              <div className="media media-zoom aspect-[4/3]">
                <Image
                  src="/images/students.jpg"
                  alt={about('sieImageAlt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <PhotoTrigger items={sieItems} index={0} label={about('sieLabel')} />
              </div>
              <p className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-ink-3">
                {about('sieCaption')}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ClosingBand
        eyebrow={home('applyEyebrow')}
        title={about('ctaTitle')}
        description={about('ctaDesc')}
        image="/images/students.jpg"
        primary={{ href: platformHref(locale, 'apply'), label: home('applyNow') }}
        secondary={{ href: `/${locale}/contact`, label: home('contactUs') }}
      />
    </div>
  );
}
