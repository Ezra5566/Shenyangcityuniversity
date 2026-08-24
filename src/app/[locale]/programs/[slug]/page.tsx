'use client';

import { useTranslations, useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';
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

const programColors: Record<string, { gradient: string; badge: string }> = {
  engineering: { gradient: 'from-blue-500 to-indigo-600', badge: 'bg-blue-500/10 text-blue-600' },
  architecture: { gradient: 'from-teal-500 to-teal-600', badge: 'bg-teal-500/10 text-teal-600' },
  medicine: { gradient: 'from-emerald-500 to-emerald-600', badge: 'bg-emerald-500/10 text-emerald-600' },
  humanities: { gradient: 'from-violet-500 to-violet-600', badge: 'bg-violet-500/10 text-violet-600' },
  arts: { gradient: 'from-pink-500 to-rose-600', badge: 'bg-pink-500/10 text-pink-600' },
  business: { gradient: 'from-amber-500 to-orange-600', badge: 'bg-amber-500/10 text-amber-600' },
  sports: { gradient: 'from-cyan-500 to-cyan-600', badge: 'bg-cyan-500/10 text-cyan-600' },
};

const programImages: Record<string, string> = {
  ai: '/images/computerscience&technology.jpg',
  cs: '/images/computerscience&technology.jpg',
  robot: '/images/computerscience&technology.jpg',
  intelligent: '/images/computerscience&technology.jpg',
  data: '/images/computerscience&technology.jpg',
  vr: '/images/computerscience&technology.jpg',
  civil: '/images/civilengineering.jpg',
  architecture: '/images/civilengineering.jpg',
  environmental: '/images/naturalBeauty.jpg',
  elec: '/images/civilengineering.jpg',
  energy: '/images/civilengineering.jpg',
  cost: '/images/civilengineering.jpg',
  chineseintl: '/images/students.png',
  english: '/images/students.png',
  chinese: '/images/students.png',
  law: '/images/students.png',
  journalism: '/images/students.png',
  newmedia: '/images/students.png',
  fm: '/images/naturalBeauty1.jpg',
  finance: '/images/naturalBeauty1.jpg',
  accounting: '/images/naturalBeauty1.jpg',
  econ: '/images/naturalBeauty1.jpg',
  bizadmin: '/images/naturalBeauty1.jpg',
  pe: '/images/sports&recreation1.png',
  socialpe: '/images/sports&recreation1.png',
};

export default function ProgramDetailPage() {
  const t = useTranslations('programs');
  const locale = useLocale();
  const pathname = usePathname();
  const slug = pathname.split('/').pop() || '';

  const isRtl = locale === 'ar';

  const details = t.raw(`courseDetails.${slug}`) as Record<string, unknown>;

  if (!details || typeof details !== 'object') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-20 px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text mb-3">{t('notFound')}</h1>
          <p className="text-text-secondary mb-8">{t('notFoundDesc')}</p>
          <Link
            href={`/${locale}/programs`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-dark transition-all"
          >
            {t('notFoundCta')}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  const faculty = String(details.faculty || 'engineering');
  const colors = programColors[faculty] || programColors.engineering;
  const features = (details.features as string[]) || [];
  const requirements = (details.requirements as string[]) || [];
  const courses = (details.courses as Array<{ year: string; subjects: string[] }>) || [];
  const abilities = (details.abilities as string[]) || [];
  const nameStr = String(details.name || '');
  const chineseNameStr = String(details.chineseName || '');
  const schoolStr = String(details.school || '');
  const degreeStr = String(details.degree || '');
  const durationStr = String(details.duration || '');
  const typeStr = String(details.type || '');
  const descriptionStr = String(details.description || '');
  const careersStr = String(details.careers || '');
  const contactStr = String(details.contact || '');
  const facultyData = t.raw(`faculties.${faculty}`) as { name: string; programs: Record<string, string> } | undefined;
  const similarProgramKeys = facultyData?.programs ? Object.keys(facultyData.programs).filter(k => k !== slug) : [];
  const facultyName = facultyData?.name || faculty;

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero Section with Image */}
      <section className="relative min-h-[55vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={programImages[slug] || '/images/W020220607381355757857.jpg'}
            alt={nameStr || slug}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <motion.div {...fadeInUp}>
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-text-secondary mb-6" aria-label="Breadcrumb">
              <Link href={`/${locale}`} className="hover:text-primary transition-colors">Home</Link>
              <span className="mx-1">/</span>
              <Link href={`/${locale}/programs`} className="hover:text-primary transition-colors">{t('subtitle')}</Link>
              <span className="mx-1">/</span>
              <span className="text-text">{nameStr}</span>
            </nav>

            <div className="flex flex-wrap gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
                {degreeStr}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                {durationStr}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent">
                {typeStr}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text mb-2">
              {nameStr}
            </h1>
            {chineseNameStr && (
              <p className="text-lg sm:text-xl text-text-secondary mb-4">{chineseNameStr}</p>
            )}
            <p className="text-primary font-medium">{schoolStr}</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Overview */}
            <motion.section {...fadeInUp}>
              <h2 className="text-2xl font-bold text-text mb-4 flex items-center gap-3">
                <span className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.gradient}`} />
                {t('overview')}
              </h2>
              <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
                {descriptionStr}
              </p>
            </motion.section>

            {/* Program Image */}
            <motion.div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden" {...fadeInUp}>
              <Image
                src={programImages[slug] || '/images/naturalBeauty.jpg'}
                alt={nameStr || slug}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-semibold">{nameStr}</p>
                <p className="text-sm opacity-90">{schoolStr}</p>
              </div>
            </motion.div>

            {/* Features */}
            {features.length > 0 && (
              <motion.section {...fadeInUp}>
                <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-3">
                  <span className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.gradient}`} />
                  {t('features')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-surface-secondary hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </div>
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Curriculum */}
            {courses.length > 0 && (
              <motion.section {...fadeInUp}>
                <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-3">
                  <span className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.gradient}`} />
                  {t('curriculum')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {courses.map((yearData) => (
                    <div key={yearData.year} className="p-5 rounded-xl bg-surface border border-border hover-lift hover:border-primary/20 transition-all">
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${colors.gradient} text-white mb-4`}>
                        {yearData.year}
                      </div>
                      <ul className="space-y-2">
                        {yearData.subjects.map((subject, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                            {subject}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Abilities */}
            {abilities.length > 0 && (
              <motion.section {...fadeInUp}>
                <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-3">
                  <span className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.gradient}`} />
                  {t('abilities')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {abilities.map((ability, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 rounded-xl border border-border bg-surface">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colors.gradient} flex items-center justify-center shrink-0`}>
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <span className="text-sm sm:text-base text-text font-medium">{ability}</span>
                    </div>
                  ))}
                </div>
              </motion.section>
            )}

            {/* Careers */}
            {(careersStr) && (
              <motion.section {...fadeInUp}>
                <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-3">
                  <span className={`w-1 h-8 rounded-full bg-gradient-to-b ${colors.gradient}`} />
                  {t('careers')}
                </h2>
                <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center shrink-0`}>
                      <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                      </svg>
                    </div>
                    <p className="text-text-secondary leading-relaxed">{careersStr}</p>
                  </div>
                </div>
              </motion.section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Facts */}
            <motion.div className="p-6 rounded-2xl bg-surface border border-border" {...fadeInUp}>
              <h3 className="font-semibold text-text mb-4">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-text-secondary">Degree</span>
                  <span className="text-sm font-medium text-text">{degreeStr}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-text-secondary">Duration</span>
                  <span className="text-sm font-medium text-text">{durationStr}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border">
                  <span className="text-sm text-text-secondary">Type</span>
                  <span className="text-sm font-medium text-text">{typeStr}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-text-secondary">School</span>
                  <span className="text-sm font-medium text-text text-right">{schoolStr}</span>
                </div>
              </div>
            </motion.div>

            {/* Requirements */}
            {requirements.length > 0 && (
              <motion.div className="p-6 rounded-2xl bg-surface border border-border" {...fadeInUp}>
                <h3 className="font-semibold text-text mb-4">{t('requirements')}</h3>
                <ul className="space-y-3">
                  {requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                      <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {req}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Sidebar Image */}
            <motion.div className="relative h-48 rounded-2xl overflow-hidden" {...fadeInUp}>
              <Image
                src="/images/students.png"
                alt="Students at SYCU"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <p className="font-semibold text-sm">International Students</p>
                <p className="text-xs opacity-90">Join our global community</p>
              </div>
            </motion.div>

            {/* Contact */}
            {contactStr && (
              <motion.div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10" {...fadeInUp}>
                <h3 className="font-semibold text-text mb-3">{t('contact')}</h3>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                  <p className="text-sm text-text-secondary">{contactStr}</p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Similar Programs */}
      {similarProgramKeys.length > 0 && (
        <section className="py-20 bg-surface-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeInUp}>
              <h2 className="text-2xl font-bold text-text mb-2">{t('similarPrograms')}</h2>
              <p className="text-text-secondary mb-8">Explore more programs in {facultyName}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {similarProgramKeys.slice(0, 8).map((progKey) => {
                  const progName = facultyData?.programs[progKey] || progKey;
                  return (
                    <Link key={progKey} href={`/${locale}/programs/${progKey}`}>
                      <div className="p-4 rounded-xl bg-surface border border-border hover-lift hover:border-primary/20 transition-all group">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-sm font-medium text-text group-hover:text-primary transition-colors">{progName}</span>
                        </div>
                        <p className="text-xs text-text-secondary">{durationStr} · {degreeStr}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/sunset.png"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Interested in This Program?
            </h2>
            <p className="max-w-xl mx-auto text-text-secondary text-lg mb-10">
              Contact our admissions team to learn more about entry requirements, 
              scholarships, and how to apply as an international student.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/${locale}/admissions`} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25">
                View Admission Requirements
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
