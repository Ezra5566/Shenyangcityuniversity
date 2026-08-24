'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 },
};

const facilities = [
  {
    key: 'accommodation',
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    key: 'dining',
    icon: 'M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0A2.701 2.701 0 003 15.546M21 15.546v-2.146A1.463 1.463 0 0019.537 12h-15.5A1.463 1.463 0 003 13.4v2.146m18 0v2.145a1.463 1.463 0 01-1.463 1.463h-15.5A1.463 1.463 0 013 17.69v-2.145',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    key: 'library',
    icon: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
    gradient: 'from-emerald-500 to-emerald-600',
  },
  {
    key: 'sports',
    icon: 'M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z',
    gradient: 'from-cyan-500 to-cyan-600',
  },
  {
    key: 'activities',
    icon: 'M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z',
    gradient: 'from-violet-500 to-violet-600',
  },
  {
    key: 'location',
    icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z',
    gradient: 'from-rose-500 to-pink-600',
  },
];

const campusGallery = [
  { src: '/images/naturalBeauty.jpg', alt: 'Campus Natural Beauty', span: 'lg:col-span-2 lg:row-span-2' },
  { src: '/images/sports&recreation1.png', alt: 'Sports & Recreation Center', span: '' },
  { src: '/images/sunset.png', alt: 'Campus at Sunset', span: '' },
  { src: '/images/schooltrip.png', alt: 'Student Cultural Trip', span: 'lg:col-span-2' },
  { src: '/images/naturalBeauty1.jpg', alt: 'Campus Greenery', span: '' },
  { src: '/images/civilengineering.jpg', alt: 'Engineering Building', span: '' },
  { src: '/images/computerscience&technology.jpg', alt: 'Technology Center', span: '' },
];

const lifeMoments = [
  {
    title: 'International Culture Festival',
    description: 'Annual celebration showcasing diverse cultures through food, performances, and exhibitions.',
    image: '/images/students.png',
  },
  {
    title: 'Sports Day',
    description: 'Inter-university sports competitions promoting teamwork and healthy lifestyle.',
    image: '/images/sports&recreation1.png',
  },
  {
    title: 'Study Tours',
    description: 'Educational trips to historical sites and cultural landmarks across China.',
    image: '/images/schooltrip.png',
  },
];

export default function CampusLifePage() {
  const t = useTranslations('campusLife');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/naturalBeauty1.jpg"
            alt="SYCU Campus"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-surface/90 via-surface/70 to-surface/50" />
        </div>
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <motion.div {...fadeInUp}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
              {t('title')}
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Campus Gallery */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Campus Gallery</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Explore our beautiful campus through these stunning visuals.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 auto-rows-[200px] lg:auto-rows-[280px]"
            {...staggerContainer}
          >
            {campusGallery.map((img, index) => (
              <motion.div
                key={index}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.span || ''}`}
                {...fadeInUp}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-semibold text-sm">{img.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Campus Facilities</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              World-class facilities designed for an exceptional student experience.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8" {...staggerContainer}>
            {facilities.map((facility) => (
              <motion.div
                key={facility.key}
                className="group p-6 sm:p-8 rounded-2xl bg-surface border border-border hover-lift hover:border-primary/20 transition-all"
                {...fadeInUp}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${facility.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={facility.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-text mb-3">
                  {t(`${facility.key}` as any)}
                </h3>
                <p className="text-text-secondary leading-relaxed text-sm sm:text-base">
                  {t(`${facility.key}Text` as any)}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Life at SYCU */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Life at SYCU</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Memorable experiences that shape your university journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {lifeMoments.map((moment, index) => (
              <motion.div
                key={index}
                className="group rounded-2xl overflow-hidden bg-surface border border-border hover-lift hover:border-primary/20 transition-all"
                {...fadeInUp}
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={moment.image}
                    alt={moment.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-text mb-2">{moment.title}</h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{moment.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/sunset.png"
                alt="SYCU Life"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Experience SYCU Life
            </h2>
            <p className="max-w-xl mx-auto text-text-secondary text-lg mb-10">
              Ready to become part of our vibrant community? Start your journey today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/${locale}/admissions`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25"
              >
                Apply Now
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-border text-text font-semibold hover:bg-surface transition-all hover-lift"
              >
                Schedule a Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
