'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Arrow } from '@/components/ui/blocks';
import { Reveal, SplitReveal } from '@/components/ui/motion';

/**
 * Temporary page for the agency application platform.
 * Shown until the live URL is set in `src/lib/platforms.ts`.
 */
export default function ApplyPlatformPage() {
  const t = useTranslations('platforms');
  const locale = useLocale();
  const base = `/${locale}`;

  const links = [
    { href: `${base}/admissions`, title: t('apply.link1Title'), desc: t('apply.link1Desc') },
    { href: `${base}/programs`, title: t('apply.link2Title'), desc: t('apply.link2Desc') },
    { href: `${base}/contact`, title: t('apply.link3Title'), desc: t('apply.link3Desc') },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero — agency application platform */}
      <section className="relative overflow-hidden bg-[#0f1a46] text-[#f6f2e9]">
        <Image
          src="/images/students.jpg"
          alt={t('apply.heroAlt')}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a1234] via-[#0a1234]/92 to-[#16255e]/70"
          aria-hidden="true"
        />
        <div className="shell relative grid gap-12 py-14 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e2c079]/45 bg-[#e2c079]/10 px-3 py-1.5 text-[#f2d79f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e2c079]" aria-hidden="true" />
                {t('tempLabel')}
              </span>
              <span className="inline-flex items-center rounded-full border border-white/20 px-3 py-1.5 text-white/75">
                {t('apply.eyebrow')}
              </span>
            </div>

            <SplitReveal
              as="h1"
              text={t('apply.title')}
              className="display mt-7 max-w-[15ch] text-white"
              delay={0.1}
            />
            <p
              className="soft-in mt-4 font-display text-[1.25rem] italic text-[#f2d79f] sm:text-[1.45rem]"
              style={{ animationDelay: '0.4s' }}
            >
              {t('apply.subtitle')}
            </p>
            <p
              className="soft-in mt-5 max-w-xl text-[1rem] leading-relaxed text-white/85 sm:text-[1.05rem]"
              style={{ animationDelay: '0.5s' }}
            >
              {t('apply.description')}
            </p>

            <div
              className="soft-in mt-8 flex flex-wrap gap-3"
              style={{ animationDelay: '0.6s' }}
            >
              <Link href={`${base}/admissions`} className="btn btn--glass group">
                {t('admissionsCta')}
                <Arrow />
              </Link>
              <Link
                href={`${base}/contact`}
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                {t('contactCta')}
              </Link>
            </div>
          </div>

          {/* Decorative preview of the coming platform */}
          <div
            className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none"
            aria-hidden="true"
          >
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[#33499a]/30 blur-2xl" />
            <div className="relative rotate-[1.2deg] overflow-hidden rounded-[18px] border border-white/15 bg-[#f7f3ea] text-[#141a2e] shadow-[0_36px_80px_-28px_rgba(0,0,0,0.65)]">
              <div className="flex items-center gap-2 border-b border-black/10 bg-[#ece5d6] px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#d98c7a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e0b45f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7fb59a]" />
                <span className="ms-1 min-w-0 flex-1 truncate font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#5c6479] sm:text-[0.66rem]">
                  {t('apply.windowTitle')}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="h-2.5 w-28 rounded-full bg-[#141a2e]/15" />
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#203276]/20 bg-[#203276]/5 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-[#203276] sm:text-[0.6rem]">
                    <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#203276]" />
                    {t('waiting')}
                  </span>
                </div>
                <div className="mt-5 space-y-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 rounded-[10px] border border-black/10 bg-white/70 p-3"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#203276] font-mono text-[0.62rem] text-white">
                        0{i + 1}
                      </span>
                      <span className="flex-1 space-y-2">
                        <span
                          className={`block h-2 rounded-full bg-[#141a2e]/15 ${
                            i === 0 ? 'w-2/3' : i === 1 ? 'w-1/2' : 'w-3/5'
                          }`}
                        />
                        <span className="block h-1.5 w-1/3 rounded-full bg-[#141a2e]/10" />
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-[10px] border border-dashed border-[#a9791f]/50 bg-[#a9791f]/10 p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#a9791f]/50 text-[0.8rem] text-[#8a6116]">
                    …
                  </span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#8a6116]">
                    {t('soonTag')}
                  </span>
                </div>
              </div>
            </div>
            <span className="absolute -end-3 -top-3 rounded-full border border-[#e2c079]/60 bg-[#0a1234] px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#f2d79f] shadow-lg">
              {t('soonTag')}
            </span>
          </div>
        </div>
      </section>

      {/* Temporary note */}
      <section className="border-b border-line bg-paper-2">
        <div className="shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:gap-5">
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-gold/45 bg-gold/10 px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-gold">
            {t('tempLabel')}
          </span>
          <p className="text-[0.95rem] leading-relaxed text-ink-2">
            <span className="font-medium text-ink">{t('apply.noteTitle')}. </span>
            {t('apply.noteDesc')}
          </p>
        </div>
      </section>

      {/* What you can do now */}
      <section className="section">
        <div className="shell">
          <Reveal>
            <h2 className="h2 max-w-[18ch]">{t('apply.readyTitle')}</h2>
            <p className="lead mt-4 max-w-xl">{t('apply.readyDesc')}</p>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {links.map((link, i) => (
              <Reveal key={link.href} delay={i * 0.06}>
                <Link
                  href={link.href}
                  className="card card-hover group flex h-full flex-col p-6 sm:p-7"
                >
                  <span className="font-mono text-[0.72rem] tracking-[0.16em] text-gold">
                    0{i + 1}
                  </span>
                  <h3 className="h3 mt-4">{link.title}</h3>
                  <p className="body-copy mt-2.5">{link.desc}</p>
                  <span className="mt-auto pt-7 text-brand">
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
