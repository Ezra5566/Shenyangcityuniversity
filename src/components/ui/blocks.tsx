'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, SplitReveal } from './motion';
import { PhotoTrigger, type LightboxItem } from './lightbox';

/* ------------------------------------------------------------------ */
/* Bilingual identity mark                                             */
/* ------------------------------------------------------------------ */

export function BilingualMark({ className = '' }: { className?: string }) {
  const locale = useLocale();
  const secondary = locale === 'zh' ? 'Shenyang City University' : '沈阳城市学院';
  const isCjk = /[\u4e00-\u9fff]/.test(secondary);
  return (
    <span className={`${className} ${isCjk ? 'not-italic' : 'italic'}`}>{secondary}</span>
  );
}

/* ------------------------------------------------------------------ */
/* Section heading                                                     */
/* ------------------------------------------------------------------ */

export function SectionHead({
  index,
  label,
  title,
  description,
  align = 'start',
  aside,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  description?: string;
  align?: 'start' | 'center';
  aside?: ReactNode;
}) {
  const centered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-8 ${
        centered
          ? 'items-center text-center'
          : 'lg:flex-row lg:items-end lg:justify-between'
      }`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        <Reveal>
          <p className="eyebrow">
            {index && <span className="text-ink-3">{index}</span>}
            {label}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className={`h2 mt-5 ${centered ? '' : 'max-w-[19ch]'}`}>{title}</h2>
        </Reveal>
        {description && (
          <Reveal delay={0.12}>
            <p className="lead mt-5 max-w-xl">{description}</p>
          </Reveal>
        )}
      </div>
      {aside && (
        <Reveal delay={0.18} className={centered ? 'mt-2' : 'shrink-0 pb-1'}>
          {aside}
        </Reveal>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page hero                                                           */
/* ------------------------------------------------------------------ */

export function PageHero({
  index,
  label,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  meta,
  children,
}: {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  meta?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <section className="relative">
      <div className="shell">
        <div className="relative mt-5 overflow-hidden rounded-[calc(var(--radius)+6px)] md:mt-7">
          <div className="absolute inset-0">
            <motion.div
              className="relative h-full w-full"
              initial={reduce ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 90vw"
                className="object-cover"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/92 via-[#060913]/55 to-[#060913]/25" />
            <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_80%_0%,rgba(32,50,118,0.5),transparent_60%)]" />
          </div>

          <div className="relative flex min-h-[26rem] flex-col justify-end px-6 pb-9 pt-28 text-[#f6f2e9] sm:px-10 sm:pb-12 md:min-h-[30rem] md:pt-36 lg:px-14">
            <div className="flex items-center gap-3 font-mono text-[0.74rem] uppercase tracking-[0.2em] text-white/80">
              <span>{index}</span>
              <span className="h-px w-8 bg-white/40" />
              <span>{label}</span>
            </div>

            <SplitReveal
              as="h1"
              text={title}
              className="display mt-5 max-w-[22ch] text-white"
              delay={0.12}
            />

            {subtitle && (
              <p
                className={`soft-in mt-3 font-display text-[1.12rem] text-white/85 sm:text-[1.3rem] ${
                  /[\u4e00-\u9fff]/.test(subtitle) ? 'not-italic tracking-wide' : 'italic'
                }`}
                style={{ animationDelay: '0.45s' }}
              >
                {subtitle}
              </p>
            )}

            {description && (
              <p
                className="soft-in mt-6 max-w-2xl text-[1rem] leading-relaxed text-white/90 sm:text-[1.08rem]"
                style={{ animationDelay: '0.55s' }}
              >
                {description}
              </p>
            )}

            {children && <div className="mt-8">{children}</div>}

            {meta && meta.length > 0 && (
              <dl
                className="soft-in mt-10 grid grid-cols-2 gap-6 border-t border-white/20 pt-6 sm:grid-cols-4"
                style={{ animationDelay: '0.7s' }}
              >
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-white/70">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.95rem] leading-snug text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing call to action                                              */
/* ------------------------------------------------------------------ */

export function ClosingBand({
  eyebrow,
  title,
  description,
  image,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="section pt-0">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[var(--radius)] bg-[#0c1020] text-[#f6f2e9]">
          <Image
            src={image}
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c1020] via-[#0c1020]/85 to-[#0c1020]/40" />
          <div className="relative grid gap-8 px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-16 lg:py-20">
            <div>
              <Reveal>
                <p className="font-mono text-[0.74rem] uppercase tracking-[0.2em] text-white/75">
                  {eyebrow}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="h2 mt-4 max-w-[18ch] text-white">{title}</h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-lg text-[0.98rem] leading-relaxed text-white/80 sm:text-[1.05rem]">
                  {description}
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.18} className="flex flex-wrap gap-3 lg:justify-end">
              <Link href={primary.href} className="btn btn--glass group">
                {primary.label}
                <Arrow />
              </Link>
              {secondary && (
                <Link
                  href={secondary.href}
                  className="btn border border-white/25 text-white hover:bg-white/10"
                >
                  {secondary.label}
                </Link>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Small shared bits                                                   */
/* ------------------------------------------------------------------ */

export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`btn__arrow h-4 w-4 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PhotoStrip({
  items,
  className = '',
  label,
}: {
  items: { src: string; caption: string; detail?: string }[];
  className?: string;
  label?: string;
}) {
  const lightboxItems: LightboxItem[] = items.map((item) => ({
    src: item.src,
    title: item.caption,
    detail: item.detail,
  }));

  return (
    <div className={`grid gap-3 sm:grid-cols-3 sm:gap-4 ${className}`}>
      {items.map((item, i) => (
        <Reveal key={`${item.src}-${i}`} delay={(i % 3) * 0.06}>
          <figure className="media media-zoom relative aspect-[4/3] h-full w-full">
            <Image
              src={item.src}
              alt={item.caption}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-[#060913]/10 to-transparent"
              aria-hidden="true"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pe-4 text-[0.9rem] leading-snug text-[#f6f2e9]">
              <span>{item.caption}</span>
              <span className="font-mono text-[0.68rem] tracking-[0.2em] text-white/65">
                {String(i + 1).padStart(2, '0')}
              </span>
            </figcaption>
            <PhotoTrigger items={lightboxItems} index={i} label={label} />
          </figure>
        </Reveal>
      ))}
    </div>
  );
}

export function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <div
      className="marquee mask-fade-x overflow-hidden border-y border-line py-5"
      aria-hidden="true"
    >
      <div className="marquee-track items-center gap-10">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-display text-xl text-ink-2 sm:text-2xl">{item}</span>
            <span className="h-1 w-1 rounded-full bg-gold/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
