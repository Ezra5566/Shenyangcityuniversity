'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import {
  Arrow,
  ClosingBand,
  PageHero,
  PhotoStrip,
  SectionHead,
} from '@/components/ui/blocks';
import { PhotoTrigger, type LightboxItem } from '@/components/ui/lightbox';
import { Reveal } from '@/components/ui/motion';
import { CAMPUS_IMAGES, CAMPUS_SLUGS, isCampusSlug, type CampusSlug } from '@/lib/campus';
import { platformHref } from '@/lib/platforms';

type MetaItem = { label: string; value: string };
type Fact = { value: string; label: string };
type Block = { title: string; text: string };
type Place = { name: string; text: string };
type ListGroup = { title: string; items: string[] };
type ImagesText = { hero: string; intro?: string[]; gallery?: string[] };

type CategoryText = {
  label: string;
  title: string;
  subtitle: string;
  description: string;
  images: ImagesText;
  meta: MetaItem[];
  intro: { label: string; title: string; text: string };
  facts: Fact[];
  blocksLabel?: string;
  blocksTitle?: string;
  blocks?: Block[];
  placesLabel?: string;
  placesTitle?: string;
  placesDesc?: string;
  places?: Place[];
  listsLabel?: string;
  listsTitle?: string;
  listsDesc?: string;
  lists?: ListGroup[];
  galleryLabel?: string;
  galleryTitle?: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

export default function CampusCategoryPage() {
  const params = useParams<{ slug: string | string[] }>();
  const locale = useLocale();
  const t = useTranslations('campusCategories');
  const common = useTranslations('campusCategories.common');
  const campus = useTranslations('campusLife');
  const home = useTranslations('home');

  const rawSlug = Array.isArray(params?.slug) ? params.slug[0] : params?.slug;

  if (!rawSlug || !isCampusSlug(rawSlug)) {
    return (
      <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <span className="seal">园</span>
        <h1 className="h2 mt-6">{common('notFound')}</h1>
        <p className="lead mt-3 max-w-md">{common('notFoundDesc')}</p>
        <Link href={`/${locale}/campus-life`} className="btn btn--primary mt-8">
          {common('notFoundCta')}
        </Link>
      </div>
    );
  }

  const slug: CampusSlug = rawSlug;
  const item = t.raw(`items.${slug}`) as CategoryText;
  const media = CAMPUS_IMAGES[slug];
  const imagesText = item.images;
  const introImages = media.intro
    .slice(0, imagesText.intro?.length ?? 0)
    .map((src, i) => ({ src, caption: imagesText.intro?.[i] ?? item.title }));
  const galleryItems = media.gallery
    .slice(0, imagesText.gallery?.length ?? 0)
    .map((src, i) => ({ src, caption: imagesText.gallery?.[i] ?? item.title }));

  const introLightbox: LightboxItem[] = introImages.map((image) => ({
    src: image.src,
    title: image.caption,
  }));

  const others = CAMPUS_SLUGS.filter((s) => s !== slug);

  let counter = 2;
  const introIndex = pad(counter++);
  const blocksIndex = item.blocks?.length ? pad(counter++) : undefined;
  const placesIndex = item.places?.length ? pad(counter++) : undefined;
  const listsIndex = item.lists?.length ? pad(counter++) : undefined;
  const galleryIndex = galleryItems.length > 0 ? pad(counter++) : undefined;
  const relatedIndex = pad(counter++);

  return (
    <div className="flex flex-col">
      <PageHero
        index="01"
        label={item.label}
        title={item.title}
        subtitle={item.subtitle}
        description={item.description}
        image={media.hero}
        imageAlt={imagesText.hero}
        meta={item.meta}
      >
        <Link
          href={`/${locale}/campus-life`}
          className="inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-[0.82rem] text-white/90 transition-colors hover:bg-white/10"
        >
          <Arrow className="rotate-180 rtl:rotate-0" />
          {common('back')}
        </Link>
      </PageHero>

      {/* Overview */}
      <section className="section">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow">
                  <span>{introIndex}</span> {item.intro.label}
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="h2 mt-5 max-w-[18ch]">{item.intro.title}</h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="lead mt-5 max-w-xl">{item.intro.text}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-line-strong pt-7">
                  {item.facts.map((fact) => (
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

            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {introImages.map((image, i) => {
                  const full = i === 0 || introImages.length === 2;
                  const ratio =
                    i === 0
                      ? 'aspect-[16/10]'
                      : introImages.length === 2
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]';
                  return (
                    <Reveal
                      key={image.src}
                      delay={(i % 3) * 0.06}
                      className={full ? 'sm:col-span-2' : 'sm:col-span-1'}
                    >
                      <figure>
                        <div className={`media media-zoom ${ratio}`}>
                          <Image
                            src={image.src}
                            alt={image.caption}
                            fill
                            sizes="(max-width: 1024px) 100vw, 45vw"
                            className="object-cover"
                          />
                          <PhotoTrigger items={introLightbox} index={i} label={item.title} />
                        </div>
                        <figcaption className="mt-3 flex items-baseline gap-3 border-t border-line pt-3 text-[0.88rem] leading-snug text-ink-2">
                          <span className="font-mono text-[0.68rem] tracking-[0.2em] text-ink-3">
                            {pad(i + 1)}
                          </span>
                          <span>{image.caption}</span>
                        </figcaption>
                      </figure>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      {item.blocks?.length ? (
        <section className="section border-t border-line bg-paper-2/60">
          <div className="shell">
            <SectionHead
              index={blocksIndex}
              label={item.blocksLabel ?? ''}
              title={item.blocksTitle ?? ''}
            />

            <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3 lg:mt-16">
              {item.blocks.map((block, i) => (
                <Reveal key={block.title} delay={(i % 3) * 0.06}>
                  <article className="border-t border-line-strong pt-6">
                    <span className="font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                      {pad(i + 1)}
                    </span>
                    <h3 className="h3 mt-4">{block.title}</h3>
                    <p className="body-copy mt-3 text-[0.96rem]">{block.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Named places */}
      {item.places?.length ? (
        <section className="section border-t border-line">
          <div className="shell">
            <SectionHead
              index={placesIndex}
              label={item.placesLabel ?? ''}
              title={item.placesTitle ?? ''}
              description={item.placesDesc}
            />

            <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
              {item.places.map((place, i) => (
                <li key={place.name} className="border-t border-line py-6">
                  <Reveal delay={(i % 2) * 0.05}>
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[0.72rem] tracking-[0.2em] text-ink-3">
                        {pad(i + 1)}
                      </span>
                      <h3 className="h3 flex-1">{place.name}</h3>
                    </div>
                    <p className="body-copy mt-2 text-[0.96rem]">{place.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* Clubs and groups */}
      {item.lists?.length ? (
        <section className="section border-t border-line bg-paper-2/60">
          <div className="shell">
            <SectionHead
              index={listsIndex}
              label={item.listsLabel ?? ''}
              title={item.listsTitle ?? ''}
              description={item.listsDesc}
            />

            <div className="mt-10 space-y-10">
              {item.lists.map((group) => (
                <Reveal key={group.title}>
                  <h3 className="font-mono text-[0.74rem] uppercase tracking-[0.16em] text-ink-3">
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2.5">
                    {group.items.map((label) => (
                      <li
                        key={label}
                        className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.86rem] leading-snug text-ink-2"
                      >
                        {label}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Gallery */}
      {galleryItems.length > 0 ? (
        <section className="section border-t border-line">
          <div className="shell">
            <SectionHead
              index={galleryIndex}
              label={item.galleryLabel ?? common('galleryLabel')}
              title={item.galleryTitle ?? item.title}
            />
            <div className="mt-10">
              <PhotoStrip
                items={galleryItems}
                label={item.galleryTitle ?? item.title}
              />
            </div>
          </div>
        </section>
      ) : null}

      {/* Related sections */}
      <section className="section border-t border-line bg-paper-2/60">
        <div className="shell">
          <SectionHead
            index={relatedIndex}
            label={common('relatedLabel')}
            title={common('relatedTitle')}
          />

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other}>
                <Reveal>
                  <Link href={`/${locale}/campus-life/${other}`} className="group block">
                    <figure className="media media-zoom aspect-[16/10]">
                      <Image
                        src={CAMPUS_IMAGES[other].hero}
                        alt={campus(other)}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    </figure>
                    <span className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <span className="font-display text-[clamp(1.2rem,1.7vw,1.45rem)] leading-tight text-ink transition-colors group-hover:text-brand">
                        {campus(other)}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-paper">
                        <Arrow />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand
        eyebrow={campus('ctaEyebrow')}
        title={campus('ctaTitle')}
        description={campus('ctaDesc')}
        image="/images/campus/green-island-lake.jpg"
        primary={{ href: platformHref(locale, 'apply'), label: home('applyNow') }}
        secondary={{ href: `/${locale}/contact`, label: home('contactUs') }}
      />
    </div>
  );
}
