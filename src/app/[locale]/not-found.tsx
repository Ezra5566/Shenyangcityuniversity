'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1] as const;

export default function NotFoundPage() {
  const t = useTranslations('notFound');
  const nav = useTranslations('nav');
  const locale = useLocale();

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden">
      <div className="guides" aria-hidden="true" />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[34vw] leading-none text-ink opacity-[0.05]"
      >
        404
      </p>

      <div className="shell relative py-24">
        <div className="max-w-xl">
          <motion.span
            initial={{ opacity: 0, rotate: -8 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="seal"
          >
            寻
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="h1 mt-7 max-w-[15ch]"
          >
            {t('title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="lead mt-5"
          >
            {t('description')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href={`/${locale}`} className="btn btn--primary">
              {t('cta')}
            </Link>
            <Link href={`/${locale}/programs`} className="btn btn--ghost">
              {t('browse')}
            </Link>
            <Link href={`/${locale}/contact`} className="btn btn--ghost">
              {nav('contact')}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
