'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingBand, PageHero, PhotoStrip, SectionHead, Arrow } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';

const FACT_ICONS = [
  'M12 21a9 9 0 100-18 9 9 0 000 18Zm0 0c2.5 0 4.5-4 4.5-9S14.5 3 12 3m0 18c-2.5 0-4.5-4-4.5-9S9.5 3 12 3M3.6 9h16.8M3.6 15h16.8',
  'M12 6.5a4 4 0 100-8 4 4 0 000 8Zm-7 14a7 7 0 1114 0',
  'M4 5h7v15H4zM13 5h7v15h-7M7.5 9h0M7.5 13h0M16.5 9h0M16.5 13h0',
  'M3 20l6-16 6 16M6.5 14h5M15 20l3-7 3 7',
];

type Fact = { title: string; desc: string };
type Pathway = {
  name: string;
  type: string;
  duration: string;
  language: string;
  point: string;
  cta: string;
};
type ApplyItem = { label: string; value: string; note: string };
type FeeRow = { program: string; tuition: string; scholarship: string; payable: string };

export default function ChineseLanguagePage() {
  const t = useTranslations('chineseLanguage');
  const home = useTranslations('home');
  const photoDetails = useTranslations('photoDetails');
  const locale = useLocale();

  const facts = t.raw('facts') as Fact[];
  const pathways = t.raw('pathways') as Pathway[];
  const applyItems = t.raw('applyItems') as ApplyItem[];
  const feeHeads = t.raw('feesHeads') as {
    program: string;
    tuition: string;
    scholarship: string;
    payable: string;
  };
  const fees = t.raw('fees') as FeeRow[];
  const feesImageItems: LightboxItem[] = [
    { src: '/images/schooltrip.jpg', title: t('feesImageAlt') },
  ];

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={t('label')}
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        image="/images/students.jpg"
        imageAlt={t('heroAlt')}
        meta={[
          { label: t('metaTypeLabel'), value: t('metaTypeValue') },
          { label: t('metaDurationLabel'), value: t('metaDurationValue') },
          { label: t('metaLanguageLabel'), value: t('metaLanguageValue') },
          { label: t('metaIntakeLabel'), value: t('metaIntakeValue') },
        ]}
      />

      {/* Facts */}
      <section className="section">
        <div className="shell">
          <SectionHead
            index="02"
            label={t('factsLabel')}
            title={t('factsTitle')}
            description={t('factsDesc')}
          />

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-14">
            {facts.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="flex gap-5 border-t border-line pt-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.4}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d={FACT_ICONS[i]} />
                    </svg>
                  </span>
                  <div>
                    <h3 className="h3">{item.title}</h3>
                    <p className="body-copy mt-2 max-w-md">{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="section border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="03"
            label={t('pathwaysLabel')}
            title={t('pathwaysTitle')}
            description={t('pathwaysDesc')}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {pathways.map((pathway, i) => (
              <Reveal key={pathway.name} delay={i * 0.06}>
                <article className="card flex h-full flex-col p-7 sm:p-9">
                  <p className="font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                    0{i + 1}
                  </p>
                  <h3 className="h2 mt-3 text-[clamp(1.5rem,2.4vw,1.9rem)]">{pathway.name}</h3>
                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                    {[
                      [t('metaTypeLabel'), pathway.type],
                      [t('metaDurationLabel'), pathway.duration],
                      [t('metaLanguageLabel'), pathway.language],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-3">
                          {label}
                        </dt>
                        <dd className="mt-1.5 text-[0.95rem] text-ink">{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="body-copy mt-5">{pathway.point}</p>
                  <div className="mt-auto pt-7">
                    <Link href={`/${locale}/admissions`} className="btn btn--ghost group">
                      {pathway.cta}
                      <Arrow />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Campus gallery */}
      <section className="shell pt-12 sm:pt-16" aria-label={home('galleryLabel')}>
        <PhotoStrip
          label={photoDetails('groupCampus')}
          items={[
            {
              src: '/images/campus/crystal-palace-sunset.jpg',
              caption: photoDetails('crystalSunset'),
            },
            { src: '/images/campus/study-hall.jpg', caption: photoDetails('quietStudy') },
            {
              src: '/images/campus/campus-gate-flowers.jpg',
              caption: photoDetails('whiteArch'),
            },
          ]}
        />
      </section>

      {/* Apply + fees */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-6">
              <p className="eyebrow">
                <span>04</span> {t('applyLabel')}
              </p>
              <h2 className="h2 mt-5">{t('applyTitle')}</h2>

              <dl className="mt-8">
                {applyItems.map((item, i) => (
                  <Reveal key={item.label} delay={i * 0.05}>
                    <div className="border-t border-line py-5">
                      <dt className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3">
                        {item.label}
                      </dt>
                      <dd className="numeral mt-2 text-[1.35rem] leading-tight text-ink">
                        {item.value}
                      </dd>
                      <dd className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                        {item.note}
                      </dd>
                    </div>
                  </Reveal>
                ))}
              </dl>

              <p className="mt-6 border-s-2 border-brand ps-4 text-[0.94rem] leading-relaxed text-ink-2">
                {t('documentsNote')}
              </p>
              <Link href={`/${locale}/admissions#documents`} className="btn btn--ghost group mt-6">
                {t('documentsCta')}
                <Arrow />
              </Link>
            </div>

            <div className="min-w-0 lg:col-span-6">
                              <div className="media media-zoom relative mb-8 h-52 sm:h-60">
                  <Image
                    src="/images/schooltrip.jpg"
                    alt={t('feesImageAlt')}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/25 bg-[#060913]/65 py-2 pe-4 ps-2 backdrop-blur-md">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1">
                      <Image
                        src="/images/brand/sie-logo.png"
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
                  </div>
                  <PhotoTrigger items={feesImageItems} index={0} label={t('feesTitle')} />
                </div>

              <div className="overflow-hidden rounded-[6px] border border-line bg-paper">
                <div className="border-b border-line px-5 py-5 sm:px-6">
                  <h2 className="h3">{t('feesTitle')}</h2>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-2">
                    {t('feesDesc')}
                  </p>
                </div>
                <div
                  role="region"
                  aria-label={t('feesTitle')}
                  tabIndex={0}
                  className="overflow-x-auto"
                >
                  <table className="w-full min-w-[34rem] border-collapse text-start">
                    <thead>
                      <tr className="border-b border-line">
                        <th
                          scope="col"
                          className="px-5 py-3.5 text-start font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                        >
                          {feeHeads.program}
                        </th>
                        {[feeHeads.tuition, feeHeads.scholarship, feeHeads.payable].map(
                          (head) => (
                            <th
                              key={head}
                              scope="col"
                              className="px-5 py-3.5 text-end font-mono text-[0.72rem] font-normal uppercase tracking-[0.12em] text-ink-3 sm:px-6"
                            >
                              {head}
                            </th>
                          ),
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {fees.map((row) => (
                        <tr key={row.program} className="border-b border-line last:border-0">
                          <th
                            scope="row"
                            className="px-5 py-4 text-start text-[0.96rem] font-medium text-ink sm:px-6"
                          >
                            {row.program}
                          </th>
                          <td className="whitespace-nowrap px-5 py-4 text-end text-[0.93rem] tabular-nums text-ink-2 sm:px-6">
                            {row.tuition}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-end text-[0.93rem] tabular-nums text-ink-2 sm:px-6">
                            {row.scholarship}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-end text-[0.95rem] font-medium tabular-nums text-ink sm:px-6">
                            {row.payable}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="border-t border-line px-5 py-4 text-[0.9rem] leading-relaxed text-ink-2 sm:px-6">
                  {t('feesNote')}
                </p>
              </div>

              <Link href={`/${locale}/admissions`} className="btn btn--primary group mt-7">
                {t('enrollNow')}
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ClosingBand
        eyebrow={t('ctaEyebrow')}
        title={t('ctaTitle')}
        description={t('ctaDesc')}
        image="/images/naturalBeauty.jpg"
        primary={{ href: `/${locale}/admissions`, label: t('enrollNow') }}
        secondary={{ href: `/${locale}/contact`, label: t('contactUs') }}
      />
    </div>
  );
}
