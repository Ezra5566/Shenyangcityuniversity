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

const whyIcons = [
  'M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418',
  'M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342',
  'M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5',
  'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25',
];

const whyColors = ['from-blue-500 to-blue-600', 'from-emerald-500 to-emerald-600', 'from-violet-500 to-violet-600', 'from-amber-500 to-orange-600'];

const levelGradients = ['from-blue-400 to-blue-500', 'from-emerald-400 to-emerald-500', 'from-violet-400 to-violet-500', 'from-amber-400 to-orange-500'];

const levelKeys = ['beginner', 'elementary', 'intermediate', 'advanced'] as const;

export default function ChineseLanguagePage() {
  const t = useTranslations('chineseLanguage');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const whyItems = t.raw('whyItems') as Array<{title: string; desc: string}>;
  const levels = t.raw('levels') as Record<string, {name: string; duration: string; hours: string; description: string; topics: string[]; outcome: string}>;
  const howToApply = t.raw('howToApply') as {title: string; steps: string[]; note: string};
  const fees = t.raw('fees') as {title: string; items: Array<{item: string; amount: string}>};

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/students.png"
            alt="Learn Chinese at SYCU"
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
              汉语国际教育 · Chinese International Education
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

      {/* Why Learn Chinese at SYCU */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              {t('whyTitle')}
            </h2>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" {...staggerContainer}>
            {whyItems.map((item, i) => (
              <motion.div
                key={i}
                className="group p-8 rounded-2xl bg-surface border border-border hover-lift hover:border-primary/20 transition-all"
                {...fadeInUp}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${whyColors[i]} flex items-center justify-center mb-5 shadow-lg`}>
                  <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={whyIcons[i]} />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-text mb-3">{item.title}</h3>
                <p className="text-text-secondary leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Course Levels */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              {t('levels.title')}
            </h2>
            <p className="max-w-2xl mx-auto text-text-secondary text-lg">
              {t('levels.desc')}
            </p>
          </motion.div>

          <div className="space-y-8">
            {levelKeys.map((key, i) => {
              const level = levels[key];
              if (!level) return null;
              return (
                <motion.div
                  key={key}
                  className="rounded-2xl bg-surface border border-border overflow-hidden hover-lift"
                  {...fadeInUp}
                >
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                      <div className={`inline-flex px-4 py-2 rounded-xl bg-gradient-to-r ${levelGradients[i]} text-white font-semibold text-sm shadow-lg`}>
                        {level.name}
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-text-secondary">
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {level.duration}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                          </svg>
                          {level.hours}
                        </span>
                      </div>
                    </div>

                    <p className="text-text-secondary mb-6">{level.description}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {level.topics.map((topic: string, j: number) => (
                        <div key={j} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                          <span className="text-sm text-text-secondary">{topic}</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-medium text-text">{level.outcome}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              {howToApply.title}
            </h2>
          </motion.div>

          <motion.div className="rounded-2xl bg-surface border border-border p-8 sm:p-10" {...fadeInUp}>
            <ol className="space-y-4">
              {howToApply.steps.map((step: string, i: number) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-text-secondary text-sm sm:text-base pt-1">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                <p className="text-sm text-text-secondary">{howToApply.note}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              {fees.title}
            </h2>
          </motion.div>

          <motion.div className="rounded-2xl overflow-hidden border border-border" {...fadeInUp}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text">Course</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-text">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {fees.items.map((fee: {item: string; amount: string}, i: number) => (
                    <tr key={i} className="hover:bg-surface-secondary transition-colors">
                      <td className="px-6 py-4 text-sm text-text font-medium">{fee.item}</td>
                      <td className="px-6 py-4 text-sm text-text-secondary">{fee.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/naturalBeauty.jpg"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">
              {t('cta')}
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Link
                href={`/${locale}/admissions`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25"
              >
                {t('enrollNow')}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-border text-text font-semibold hover:bg-surface transition-all hover-lift"
              >
                {t('contactUs')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
