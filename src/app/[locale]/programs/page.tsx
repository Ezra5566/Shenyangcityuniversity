'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';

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

const facultyIcons: Record<string, string> = {
  engineering: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
  architecture: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
  medicine: 'M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342',
  humanities: 'M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25',
  arts: 'M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z',
  business: 'M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605',
  sports: 'M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z',
};

const facultyGradients: Record<string, string> = {
  engineering: 'from-blue-500 to-blue-600',
  architecture: 'from-teal-500 to-teal-600',
  medicine: 'from-emerald-500 to-emerald-600',
  humanities: 'from-violet-500 to-violet-600',
  arts: 'from-pink-500 to-rose-600',
  business: 'from-amber-500 to-orange-600',
  sports: 'from-cyan-500 to-cyan-600',
};

const facultyImages: Record<string, string> = {
  engineering: '/images/computerscience&technology.jpg',
  architecture: '/images/civilengineering.jpg',
  medicine: '/images/naturalBeauty.jpg',
  humanities: '/images/students.png',
  arts: '/images/W020220607381355757857.jpg',
  business: '/images/naturalBeauty1.jpg',
  sports: '/images/sports&recreation1.png',
};

export default function ProgramsPage() {
  const t = useTranslations('programs');
  const locale = useLocale();
  const [activeFaculty, setActiveFaculty] = useState<string | null>(null);
  const [hoveredFaculty, setHoveredFaculty] = useState<string | null>(null);

  const isRtl = locale === 'ar';
  const faculties = ['engineering', 'architecture', 'medicine', 'humanities', 'arts', 'business', 'sports'] as const;

  const toggleFaculty = (faculty: string) => {
    setActiveFaculty(prev => prev === faculty ? null : faculty);
  };

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/W020220607381355757857.jpg"
            alt="SYCU Academic Building"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-surface/90 via-surface/70 to-surface/50" />
        </div>
        <div className="absolute top-1/3 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary text-sm font-medium mb-6 backdrop-blur-sm border border-primary/20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              {t('englishTaught')}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-6">
              {t('title')}
            </h1>
            <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-8 -mt-10 relative z-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="glass rounded-2xl p-6 grid grid-cols-3 gap-4 sm:gap-8" {...fadeInUp}>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">7</div>
              <div className="text-xs sm:text-sm text-text-secondary mt-1">Faculties</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">52+</div>
              <div className="text-xs sm:text-sm text-text-secondary mt-1">Programs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold gradient-text">{t('duration')}</div>
              <div className="text-xs sm:text-sm text-text-secondary mt-1">{t('degree')}</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Faculty Accordion with Images */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="space-y-6" {...staggerContainer}>
            {faculties.map((faculty) => {
              const facultyData = t.raw(`faculties.${faculty}`) as {
                name: string;
                programs: Record<string, string>;
              };
              const isOpen = activeFaculty === faculty;
              const isHovered = hoveredFaculty === faculty;
              const programKeys = Object.keys(facultyData?.programs || {});
              const gradient = facultyGradients[faculty] || 'from-primary to-accent';
              const imgSrc = facultyImages[faculty];

              return (
                <motion.div
                  key={faculty}
                  className="rounded-2xl border border-border overflow-hidden bg-surface transition-all duration-300 hover-lift"
                  {...fadeInUp}
                >
                  <button
                    onClick={() => toggleFaculty(faculty)}
                    onMouseEnter={() => setHoveredFaculty(faculty)}
                    onMouseLeave={() => setHoveredFaculty(null)}
                    className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus-visible:outline-2 focus-visible:outline-primary"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-4">
                      {/* Faculty Image Thumbnail */}
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 shadow-lg">
                        {imgSrc && (
                          <Image
                            src={imgSrc}
                            alt={facultyData?.name || faculty}
                            fill
                            className={`object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
                            sizes="64px"
                          />
                        )}
                        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-40`} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d={facultyIcons[faculty]} />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-semibold text-text">
                          {facultyData?.name || faculty}
                        </h2>
                        <span className="text-sm text-text-secondary">
                          {programKeys.length} Programs
                        </span>
                      </div>
                    </div>
                    <svg
                      className={`w-5 h-5 text-text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div className={`transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 border-t border-border pt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {programKeys.map((progKey) => {
                          const progName = facultyData?.programs[progKey] || progKey;
                          return (
                            <Link
                              key={progKey}
                              href={`/${locale}/programs/${progKey}`}
                              className="flex items-center gap-3 p-3 rounded-xl bg-surface-secondary hover:bg-primary/5 transition-colors group"
                            >
                              <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                              <span className="text-sm text-text group-hover:text-primary transition-colors flex-1">
                                {progName}
                              </span>
                              <svg className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                              </svg>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center" {...fadeInUp}>
            <div className="relative w-16 h-16 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-primary/20">
              <Image
                src="/images/sunset.png"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <p className="text-text-secondary text-sm sm:text-base">
              All programs have a standard duration of 4 years and lead to a Bachelor&apos;s degree. 
              English-taught programs are available for international students. 
              For detailed curriculum information, please contact the International Office.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/naturalBeauty.jpg"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Ready to Apply?
            </h2>
            <p className="max-w-xl mx-auto text-text-secondary text-lg mb-10">
              Take the first step toward your future at SYCU. Our admissions team is here to guide you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/${locale}/admissions`} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25">
                Admission Requirements
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href={`/${locale}/contact`} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-border text-text font-semibold hover:bg-surface transition-all hover-lift">
                Contact International Office
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
