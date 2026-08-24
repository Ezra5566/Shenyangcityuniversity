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
  transition: { staggerChildren: 0.12 },
};



export default function AdmissionsPage() {
  const t = useTranslations('admissions');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const requirements = t.raw('requirementsList') as string[];
  const steps = t.raw('steps') as string[];
  const scholarshipTiers = t.raw('scholarshipTiers') as Array<{level: string; amount: string; quota: string; gpa: string; gradient: string}>;
  const feeStructure = t.raw('feeStructure') as Array<{item: string; amount: string; category: string}>;
  const eligibility = t.raw('scholarshipEligibility') as {title: string; items: string[]};

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/W020220607381355757857.jpg"
            alt="SYCU Campus Building"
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 text-primary text-sm font-medium mb-6 backdrop-blur-sm border border-primary/20">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              International Students Welcome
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

      {/* Important Dates Banner */}
      <section className="py-8 -mt-14 relative z-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="glass rounded-2xl p-6 sm:p-8" {...fadeInUp}>
            <h2 className="text-xl sm:text-2xl font-bold text-text mb-6 text-center">
              {t('importantDates')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                t('fallSemester'),
                t('springSemester'),
                t('applicationDeadlineFall'),
                t('applicationDeadlineSpring'),
              ].map((date, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-sm text-text-secondary">{date}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Requirements & Process with Image */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Image Banner */}
          <motion.div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden mb-12" {...fadeInUp}>
            <Image
              src="/images/students.png"
              alt="International Students at SYCU"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-accent/50 flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-lg sm:text-2xl font-bold">Join 10,000+ Students</p>
                <p className="text-sm sm:text-base opacity-90">From over 30 countries worldwide</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12" {...staggerContainer}>
            {/* Requirements */}
            <motion.div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border" {...fadeInUp}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">{t('requirements')}</h2>
              <ul className="space-y-4">
                {requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>
                    <span className="text-text-secondary text-sm sm:text-base">{req}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Process */}
            <motion.div className="p-8 sm:p-10 rounded-2xl bg-surface border border-border" {...fadeInUp}>
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 010 3.75H5.625a1.875 1.875 0 010-3.75z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text mb-6">{t('process')}</h2>
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-text-secondary text-sm sm:text-base pt-1">{step}</span>
                  </li>
                ))}
              </ol>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">{t('feeStructureTitle')}</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              {t('feeStructureDesc')}
            </p>
          </motion.div>

          <motion.div className="rounded-2xl overflow-hidden border border-border" {...fadeInUp}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text">{feeStructure[0]?.item ? t('feeStructureTitle') : 'Fee Item'}</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text">Category</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {feeStructure.map((fee, index) => (
                    <tr key={index} className="hover:bg-surface-secondary transition-colors">
                      <td className="px-6 py-4 text-sm text-text font-medium">{fee.item}</td>
                      <td className="px-6 py-4 text-sm text-text-secondary">{fee.amount}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                          {fee.category}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scholarship Details */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">{t('scholarships')}</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              {t('scholarshipText')}
            </p>
          </motion.div>

          {/* Scholarship Image */}
          <motion.div className="relative h-48 sm:h-64 rounded-2xl overflow-hidden mb-12" {...fadeInUp}>
            <Image
              src="/images/naturalBeauty.jpg"
              alt="SYCU Campus Scholarship"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/40 to-accent/40 flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-2xl sm:text-4xl font-bold">Earn Up to 2,000 RMB</p>
                <p className="text-sm sm:text-lg opacity-90">Foreign Undergraduate Student Scholarships Available</p>
              </div>
            </div>
          </motion.div>

          {/* Scholarship Tiers */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16"
            {...staggerContainer}
          >
            {scholarshipTiers.map((tier, index) => (
              <motion.div
                key={index}
                className="relative p-6 sm:p-8 rounded-2xl bg-surface border border-border hover-lift hover:border-primary/20 transition-all overflow-hidden group"
                {...fadeInUp}
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${tier.gradient} opacity-5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:opacity-10 transition-opacity`} />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tier.gradient} flex items-center justify-center mb-5 shadow-lg`}>
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-text mb-4">{tier.level}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold gradient-text">{tier.amount}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                      </svg>
                      <span className="text-sm text-text-secondary">{tier.quota}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <svg className="w-4 h-4 text-primary mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                      </svg>
                      <span className="text-sm text-text-secondary">{tier.gpa}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Scholarship Details Card */}
          <motion.div
            className="glass rounded-2xl p-8 sm:p-10"
            {...fadeInUp}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-text mb-2">{eligibility.title}</h3>
                <ul className="space-y-2 text-sm text-text-secondary">
                  {eligibility.items.map((item: string, i: number) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/naturalBeauty1.jpg"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              Questions About Admissions?
            </h2>
            <p className="max-w-xl mx-auto text-text-secondary text-lg mb-10">
              Our International Office team is ready to assist you with the application process, 
              scholarships, and visa guidance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25"
              >
                Contact International Office
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href={`/${locale}/programs`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-border text-text font-semibold hover:bg-surface transition-all hover-lift"
              >
                Explore Programs
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
