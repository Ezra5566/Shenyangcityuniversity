'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const locale = useLocale();
  const t = useTranslations('errorState');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[70vh] items-center py-24">
      <div className="max-w-xl">
        <span className="seal">误</span>
        <h1 className="h1 mt-7 max-w-[16ch]">{t('title')}</h1>
        <p className="lead mt-5">{t('description')}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn--primary">
            {t('retry')}
          </button>
          <Link href={`/${locale}`} className="btn btn--ghost">
            {t('home')}
          </Link>
        </div>
      </div>
    </section>
  );
}
