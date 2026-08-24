'use client';

import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.15 },
};

const timelineEvents = [
  { year: '2001', title: 'Founded', description: 'Shenyang City University was established as a private higher education institution in Shenyang, Liaoning Province.' },
  { year: '2015', title: 'Rapid Growth', description: 'Expanded to 7 faculties with over 50 undergraduate programs and modern campus facilities.' },
  { year: '2020', title: 'National Recognition', description: 'Ranked among the top 5 private universities in China by iResearch Alumni Association.' },
  { year: '2024', title: 'Global Expansion', description: 'Launched comprehensive international student programs, welcoming students from over 30 countries.' },
  { year: '2026', title: 'Continued Excellence', description: 'Maintaining top-tier rankings with expanded research initiatives and global partnerships.' },
];

const leadershipTeam = [
  { name: 'Professor Xu Wei', role: 'President', chineseName: '徐伟教授' },
  { name: 'Professor Li Ming', role: 'Vice President - Academic Affairs', chineseName: '李明教授' },
  { name: 'Professor Wang Fang', role: 'Vice President - International Relations', chineseName: '王芳教授' },
];

export default function AboutPage() {
  const t = useTranslations('about');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  return (
    <div className="flex flex-col" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Hero with Image */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/W020220607381355757857.jpg"
            alt="Shenyang City University Building"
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
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              {t('description')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="py-12 -mt-10 relative z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="glass rounded-2xl p-8 grid grid-cols-3 gap-6 lg:gap-8" {...fadeInUp}>
            {[
              { stat: t('stats.students'), label: t('stats.studentsLabel') },
              { stat: t('stats.programs'), label: t('stats.programsLabel') },
              { stat: t('stats.faculty'), label: t('stats.facultyLabel') },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{item.stat}</div>
                <div className="text-sm text-text-secondary">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Image Banner */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="relative h-48 sm:h-72 rounded-2xl overflow-hidden" {...fadeInUp}>
            <Image
              src="/images/naturalBeauty.jpg"
              alt="SYCU Campus Landscape"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <p className="text-xl sm:text-3xl font-bold">Motto:&rdquo;我行 我能&rdquo;</p>
                <p className="text-sm sm:text-lg opacity-90 mt-2">I Can Do It — I Am Capable</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12" {...staggerContainer}>
            <motion.div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10" {...fadeInUp}>
              <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">{t('mission')}</h2>
              <p className="text-text-secondary leading-relaxed text-base sm:text-lg">{t('missionText')}</p>
            </motion.div>

            <motion.div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-accent/5 to-accent/10 border border-accent/10" {...fadeInUp}>
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">{t('vision')}</h2>
              <p className="text-text-secondary leading-relaxed text-base sm:text-lg">{t('visionText')}</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Our Journey</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              From our founding to becoming one of China&apos;s top private universities.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent transform md:-translate-x-1/2" />
            <motion.div className="space-y-12" {...staggerContainer}>
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={index}
                  className={`relative flex items-start gap-6 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  {...fadeInUp}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-surface transform -translate-x-1/2 z-10 mt-1.5" />
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-2">{event.year}</span>
                    <h3 className="text-xl font-semibold text-text mb-2">{event.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{event.description}</p>
                  </div>
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">University Leadership</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Dedicated leaders guiding SYCU towards academic excellence and global recognition.
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8" {...staggerContainer}>
            {leadershipTeam.map((member, index) => (
              <motion.div key={index} className="group p-6 sm:p-8 rounded-2xl bg-surface border border-border hover-lift hover:border-primary/20 text-center" {...fadeInUp}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <span className="text-2xl font-bold text-white">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <h3 className="text-lg font-semibold text-text">{member.name}</h3>
                <p className="text-sm text-text-secondary mt-1">{member.chineseName}</p>
                <p className="text-sm text-primary font-medium mt-2">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA with Image */}
      <section className="py-20 sm:py-28 bg-surface-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div className="glass rounded-3xl p-12 sm:p-16" {...fadeInUp}>
            <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto mb-6 ring-4 ring-primary/20">
              <Image
                src="/images/naturalBeauty1.jpg"
                alt="SYCU"
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text mb-4">Ready to Join SYCU?</h2>
            <p className="max-w-xl mx-auto text-text-secondary text-lg mb-10">
              Explore our programs and begin your academic journey at one of China&apos;s top private universities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={`/${locale}/programs`} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover-lift shadow-lg shadow-primary/25">
                Explore Programs
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href={`/${locale}/admissions`} className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border border-border text-text font-semibold hover:bg-surface transition-all hover-lift">
                View Admissions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
