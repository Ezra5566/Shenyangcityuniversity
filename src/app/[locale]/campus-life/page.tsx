'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingBand, PageHero, SectionHead, Arrow } from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';
import { platformHref } from '@/lib/platforms';

const FACILITIES = [
  {
    key: 'accommodation',
    icon: 'M4 20V9.5L12 4l8 5.5V20M9.5 20v-5h5v5',
  },
  {
    key: 'dining',
    icon: 'M5 3v7a2 2 0 002 2h0a2 2 0 002-2V3M7 12v9M17 3c-1.6 1.6-2 3.8-2 6s.4 4.4 2 6v6',
  },
  {
    key: 'library',
    icon: 'M12 6.5C10.5 5.2 8.5 4.5 6.5 4.5H4v14h2.5c2 0 4 .7 5.5 2 1.5-1.3 3.5-2 5.5-2H20v-14h-2.5c-2 0-4 .7-5.5 2Zm0 0v14',
  },
  {
    key: 'sports',
    icon: 'M12 3a9 9 0 100 18 9 9 0 000-18Zm-9 9h18M12 3c2.5 2.6 2.5 15.4 0 18M12 3c-2.5 2.6-2.5 15.4 0 18',
  },
  {
    key: 'activities',
    icon: 'M12 3.5l2.6 5.4 6 .8-4.4 4.2 1.1 5.9L12 17l-5.3 2.8 1.1-5.9L3.4 9.7l6-.8L12 3.5Z',
  },
  {
    key: 'location',
    icon: 'M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11Zm0-8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5Z',
  },
];

const GALLERY: { src: string; key: string; span: string; home?: boolean }[] = [
  { src: '/images/campus/green-island-lecture-hall.jpg', key: 'gallery1', span: 'sm:col-span-4 sm:row-span-2' },
  { src: '/images/campus/marathon.jpg', key: 'gallery2', span: 'sm:col-span-2 sm:row-span-2' },
  { src: '/images/sunset.jpg', key: 'gallery3', span: 'sm:col-span-2 sm:row-span-2' },
  { src: '/images/schooltrip.jpg', key: 'gallery4', span: 'sm:col-span-2 sm:row-span-1' },
  { src: '/images/campus/crystal-palace-rose.jpg', key: 'gallery5', span: 'sm:col-span-2 sm:row-span-1' },
  { src: '/images/civilengineering.jpg', key: 'gallery6', span: 'sm:col-span-3 sm:row-span-1' },
  { src: '/images/computerscience&technology.jpg', key: 'gallery7', span: 'sm:col-span-3 sm:row-span-1' },
  { src: '/images/campus/crystal-palace-dusk.jpg', key: 'gallery8', span: 'sm:col-span-3 sm:row-span-2', home: true },
  { src: '/images/campus/baiqing-palace-lotus.jpg', key: 'gallery9', span: 'sm:col-span-3', home: true },
  { src: '/images/campus/crystal-palace-day.jpg', key: 'gallery10', span: 'sm:col-span-3', home: true },
  { src: '/images/campus/campus-gate-flowers.jpg', key: 'gallery11', span: 'sm:col-span-2', home: true },
  { src: '/images/official/robot-lab.jpg', key: 'gallery12', span: 'sm:col-span-2', home: true },
  { src: '/images/campus/campus-gate-roses.jpg', key: 'gallery13', span: 'sm:col-span-2', home: true },
  { src: '/images/campus/hotel-management-college.jpg', key: 'gallery14', span: 'sm:col-span-3' },
  { src: '/images/campus/green-island-club.jpg', key: 'gallery15', span: 'sm:col-span-3' },
  { src: '/images/campus/green-island-club-inside.jpg', key: 'gallery16', span: 'sm:col-span-3' },
  { src: '/images/campus/robotics-lab.jpg', key: 'gallery17', span: 'sm:col-span-3' },
];

const COMMUNITIES: { src: string; key: string; span: string; sizes: string }[] = [
  {
    src: '/images/campus/baiheyuan-community.jpg',
    key: 'community1',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
  {
    src: '/images/campus/baihuayuan-community-dusk.jpg',
    key: 'community2',
    span: 'sm:col-span-4 sm:row-span-2',
    sizes: '(max-width: 640px) 100vw, 66vw',
  },
  {
    src: '/images/campus/yuanzhongyuan-community.jpg',
    key: 'community3',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
  {
    src: '/images/campus/baihuayuan-community.jpg',
    key: 'community5',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
  {
    src: '/images/campus/jinjuyuan-community.jpg',
    key: 'community4',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
  {
    src: '/images/campus/ziweiyuan-community.jpg',
    key: 'community6',
    span: 'sm:col-span-2',
    sizes: '(max-width: 640px) 100vw, 33vw',
  },
];

const INTERIORS = [
  {
    src: '/images/campus/yuanzhongyuan-community-inside.jpg',
    key: 'communityLifeCaption',
    width: 900,
    height: 1200,
  },
  {
    src: '/images/campus/community-dorm-interior.jpg',
    key: 'communityDormCaption',
    width: 1200,
    height: 900,
  },
  {
    src: '/images/campus/community-office-inside.jpg',
    key: 'communityOfficeCaption',
    width: 800,
    height: 1132,
  },
];

const MOMENTS = [
  { key: 'moment1', image: '/images/campus/gala-stage.jpg' },
  { key: 'moment2', image: '/images/campus/marathon.jpg' },
  { key: 'moment3', image: '/images/schooltrip.jpg' },
];

export default function CampusLifePage() {
  const t = useTranslations('campusLife');
  const home = useTranslations('home');
  const common = useTranslations('campusCategories.common');
  const locale = useLocale();

  const communityItems: LightboxItem[] = COMMUNITIES.map((item) => ({
    src: item.src,
    title: t(item.key),
  }));
  const interiorItems: LightboxItem[] = INTERIORS.map((item) => ({
    src: item.src,
    title: t(item.key),
  }));
  const galleryItems: LightboxItem[] = GALLERY.map((item) => ({
    src: item.src,
    title: item.home ? home(item.key) : t(item.key),
  }));
  const momentItems: LightboxItem[] = MOMENTS.map((moment) => ({
    src: moment.image,
    title: t(`${moment.key}Title`),
    detail: t(`${moment.key}Desc`),
  }));

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={t('label')}
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        image="/images/campus/marathon.jpg"
        imageAlt={t('heroAlt')}
        meta={[
          { label: t('metaCampus'), value: t('metaCampusValue') },
          { label: t('metaClubs'), value: '50+' },
          { label: t('metaHousing'), value: t('metaHousingValue') },
          { label: t('metaSecurity'), value: '24/7' },
        ]}
      />

      {/* Facilities */}
      <section className="section">
        <div className="shell">
          <SectionHead
            index="02"
            label={t('facilitiesLabel')}
            title={t('facilitiesTitle')}
            description={t('facilitiesDesc')}
          />

          <div className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {FACILITIES.map((facility, i) => (
              <Reveal key={facility.key} delay={(i % 3) * 0.06}>
                <Link
                  href={`/${locale}/campus-life/${facility.key}`}
                  className="group block border-t border-line py-7"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-500 group-hover:border-brand group-hover:text-brand">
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
                        <path d={facility.icon} />
                      </svg>
                    </span>
                    <span className="font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="h3 mt-6">{t(facility.key)}</h3>
                  <p className="body-copy mt-3 text-[0.96rem]">{t(`${facility.key}Text`)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[0.84rem] font-medium text-ink-2 transition-colors group-hover:text-brand">
                    {common('explore')}
                    <Arrow />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Communities */}
      <section className="section border-t border-line">
        <div className="shell">
          <SectionHead
            index="03"
            label={t('communitiesLabel')}
            title={t('communitiesTitle')}
            description={t('communitiesDesc')}
          />

          <div className="mt-12 grid auto-rows-[11rem] grid-cols-1 gap-3 sm:auto-rows-[12rem] sm:grid-cols-6 sm:gap-4 lg:mt-16">
            {COMMUNITIES.map((item, i) => (
              <Reveal key={item.key} delay={(i % 3) * 0.05} className={item.span}>
                <figure className="media media-zoom group relative h-full w-full">
                  <Image
                    src={item.src}
                    alt={t(item.key)}
                    fill
                    sizes={item.sizes}
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-[#060913]/10 to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 pe-4 text-[0.9rem] leading-snug text-[#f6f2e9]">
                    <span>{t(item.key)}</span>
                    <span className="font-mono text-[0.68rem] tracking-[0.2em] text-white/65">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </figcaption>
                  <PhotoTrigger items={communityItems} index={i} label={t('communitiesLabel')} />
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 gap-4 sm:mt-5 sm:columns-3">
            {INTERIORS.map((item, i) => (
              <Reveal
                key={item.key}
                delay={(i % 3) * 0.05}
                className="mb-4 break-inside-avoid sm:mb-5"
              >
                <figure>
                  <div className="media media-zoom">
                    <Image
                      src={item.src}
                      alt={t(item.key)}
                      width={item.width}
                      height={item.height}
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="h-auto w-full"
                    />
                    <PhotoTrigger items={interiorItems} index={i} label={t('communitiesTitle')} />
                  </div>
                  <figcaption className="mt-3 flex items-baseline gap-3 border-t border-line pt-3 text-[0.9rem] leading-snug text-ink-2">
                    <span className="font-mono text-[0.68rem] tracking-[0.2em] text-ink-3">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{t(item.key)}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section border-y border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index="04"
            label={t('galleryLabel')}
            title={t('galleryTitle')}
            description={t('galleryDesc')}
          />

          <div className="mt-12 grid auto-rows-[10rem] grid-cols-1 gap-3 sm:auto-rows-[12rem] sm:grid-flow-row-dense sm:grid-cols-6 sm:gap-4">
            {GALLERY.map((item, i) => {
              const caption = item.home ? home(item.key) : t(item.key);
              return (
                <Reveal key={item.key} delay={(i % 3) * 0.05} className={`${item.span} group relative`}>
                  <figure className="media media-zoom h-full w-full">
                    <Image
                      src={item.src}
                      alt={caption}
                      fill
                      sizes="(max-width: 640px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-[#060913]/10 to-transparent transition-opacity duration-500 sm:opacity-0 sm:group-hover:opacity-100" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-4 pe-4 text-[0.9rem] text-[#f6f2e9] transition-opacity duration-500 sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                      {caption}
                    </figcaption>
                    <PhotoTrigger items={galleryItems} index={i} label={t('galleryLabel')} />
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Moments */}
      <section className="section">
        <div className="shell">
          <SectionHead
            index="05"
            label={t('momentsLabel')}
            title={t('momentsTitle')}
            description={t('momentsDesc')}
            aside={
              <Link href={platformHref(locale, 'apply')} className="btn btn--ghost group">
                {home('applyNow')}
                <Arrow />
              </Link>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {MOMENTS.map((moment, i) => (
              <Reveal key={moment.key} delay={i * 0.07}>
                <article className="group">
                  <div className="media media-zoom aspect-[4/5]">
                    <Image
                      src={moment.image}
                      alt={t(`${moment.key}Title`)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <PhotoTrigger items={momentItems} index={i} label={t('momentsTitle')} />
                  </div>
                  <div className="mt-5 flex items-baseline gap-4">
                    <span className="font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                      0{i + 1}
                    </span>
                    <h3 className="h3 flex-1">{t(`${moment.key}Title`)}</h3>
                  </div>
                  <p className="body-copy mt-2 text-[0.96rem]">{t(`${moment.key}Desc`)}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand
        eyebrow={t('ctaEyebrow')}
        title={t('ctaTitle')}
        description={t('ctaDesc')}
        image="/images/naturalBeauty1.jpg"
        primary={{ href: platformHref(locale, 'apply'), label: home('applyNow') }}
        secondary={{ href: `/${locale}/contact`, label: home('contactUs') }}
      />
    </div>
  );
}
