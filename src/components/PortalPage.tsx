'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { Arrow } from '@/components/ui/blocks';
import { Reveal, SplitReveal } from '@/components/ui/motion';

/**
 * Temporary page for the student portal (management system).
 * Shown until the live URL is set in `src/lib/platforms.ts`.
 */
export default function PortalPage() {
  const t = useTranslations('platforms');
  const locale = useLocale();
  const base = `/${locale}`;

  return (
    <div className="flex flex-col">
      {/* Hero — student portal */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--c-line) 1px, transparent 1px), linear-gradient(to bottom, var(--c-line) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse at 50% 0%, black 30%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 30%, transparent 75%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,var(--c-jade-soft),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="shell relative pt-12 text-center sm:pt-16">
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em]">
            <span className="inline-flex items-center gap-2 rounded-full border border-jade/40 bg-jade-soft px-3 py-1.5 text-jade">
              <span className="h-1.5 w-1.5 rounded-full bg-jade" aria-hidden="true" />
              {t('tempLabel')}
            </span>
            <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1.5 text-ink-3">
              {t('portal.eyebrow')}
            </span>
          </div>

          <SplitReveal
            as="h1"
            text={t('portal.title')}
            className="display mx-auto mt-7 max-w-[14ch]"
            delay={0.1}
          />
          <p
            className="soft-in mx-auto mt-4 font-display text-[1.25rem] italic text-jade sm:text-[1.45rem]"
            style={{ animationDelay: '0.4s' }}
          >
            {t('portal.subtitle')}
          </p>
          <p
            className="soft-in mx-auto mt-5 max-w-xl text-[1rem] leading-relaxed text-ink-2 sm:text-[1.05rem]"
            style={{ animationDelay: '0.5s' }}
          >
            {t('portal.description')}
          </p>

          {/* Decorative preview of the coming portal */}
          <div className="relative mx-auto mt-12 max-w-4xl" aria-hidden="true">
            <div className="overflow-hidden rounded-[18px] border border-white/10 bg-[#0c1020] text-start text-[#f6f2e9] shadow-[var(--shadow-lift)]">
              {/* Window bar */}
              <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                <span className="flex shrink-0 gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#d98c7a]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e0b45f]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#7ccbb6]/80" />
                </span>
                <span className="truncate font-mono text-[0.64rem] uppercase tracking-[0.14em] text-white/60">
                  {t('portal.windowTitle')}
                </span>
                <span className="ms-auto inline-flex shrink-0 items-center gap-2 rounded-full border border-[#7ccbb6]/35 bg-[#7ccbb6]/10 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[#9be0cf]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7ccbb6]" />
                  {t('waiting')}
                </span>
              </div>

              {/* App body */}
              <div className="flex min-h-[15rem]">
                {/* Sidebar */}
                <div className="hidden w-44 shrink-0 space-y-3.5 border-e border-white/10 bg-white/[0.02] p-5 sm:block">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10">
                    <span className="h-3.5 w-3.5 rounded-full bg-[#7ccbb6]/70" />
                  </span>
                  {[0, 1, 2, 3].map((i) => (
                    <span
                      key={i}
                      className={`block h-2 rounded-full ${
                        i === 0 ? 'w-full bg-[#7ccbb6]/50' : 'w-4/5 bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                {/* Main area */}
                <div className="min-w-0 flex-1 p-5 sm:p-6">
                  <span className="block h-2.5 w-36 rounded-full bg-white/20" />
                  <div className="mt-5 grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        className="rounded-[10px] border border-white/10 bg-white/[0.04] p-3 sm:p-4"
                      >
                        <span className="block h-2 w-2/3 rounded-full bg-white/15" />
                        <span
                          className={`mt-3 block h-3.5 w-1/2 rounded-full ${
                            i === 0 ? 'bg-[#7ccbb6]/70' : 'bg-white/15'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 space-y-3 rounded-[10px] border border-white/10 bg-white/[0.02] p-4">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="h-6 w-6 shrink-0 rounded-full bg-white/10" />
                        <span className="h-2 flex-1 rounded-full bg-white/10" />
                        <span className="hidden h-2 w-14 rounded-full bg-white/10 sm:block" />
                        <span className="h-5 w-14 shrink-0 rounded-full border border-[#7ccbb6]/30 bg-[#7ccbb6]/10" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Temporary note */}
      <section className="mt-10 border-y border-line bg-paper-2 sm:mt-14">
        <div className="shell flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:gap-5">
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-jade/40 bg-jade-soft px-3 py-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-jade">
            {t('tempLabel')}
          </span>
          <p className="text-[0.95rem] leading-relaxed text-ink-2">
            <span className="font-medium text-ink">{t('portal.noteTitle')}. </span>
            {t('portal.noteDesc')}
          </p>
        </div>
      </section>

      {/* Help */}
      <section className="section pt-14 sm:pt-16">
        <div className="shell">
          <Reveal>
            <div className="grid gap-7 rounded-[var(--radius)] border border-line bg-paper-2/70 p-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-10">
              <div>
                <h2 className="h2 max-w-[18ch]">{t('helpTitle')}</h2>
                <p className="body-copy mt-4 max-w-xl">{t('helpDesc')}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
                <Link href={`${base}/contact`} className="btn btn--primary group justify-center">
                  {t('contactCta')}
                  <Arrow />
                </Link>
                <Link href={`${base}/admissions`} className="btn btn--ghost justify-center">
                  {t('admissionsCta')}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
