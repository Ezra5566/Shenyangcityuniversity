import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { platformLinkProps } from '@/lib/platforms';

function Column({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-3">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  );
}

function Item({
  href,
  target,
  rel,
  children,
}: {
  href: string;
  target?: '_blank';
  rel?: string;
  children: ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        target={target}
        rel={rel}
        className="link-quiet inline-block text-[0.96rem] text-ink-2"
      >
        {children}
      </Link>
    </li>
  );
}

export default function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const year = new Date().getFullYear();
  const base = `/${locale}`;
  const portalLink = platformLinkProps(locale, 'portal');

  return (
    <footer className="border-t border-line bg-paper-2" role="contentinfo">
      <div className="shell pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-line">
                <Image
                  src="/images/brand/sycu-logo.png"
                  alt=""
                  width={320}
                  height={320}
                  className="h-full w-full object-cover"
                />
              </span>
              <div className="leading-none">
                <p className="text-sm font-medium text-ink">Shenyang City University</p>
                <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-ink-3">
                  沈阳城市学院
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-[0.96rem] leading-relaxed text-ink-2">
              {t('description')}
            </p>
            <a
              href="https://www.shenyangcu.edu.cn"
              target="_blank"
              rel="noreferrer noopener"
              className="link-quiet mt-7 inline-block text-[0.92rem]"
            >
              {t('website')} · shenyangcu.edu.cn ↗
            </a>
          </div>

          <Column title={t('quickLinks')}>
            <Item href={`${base}/about`}>{tNav('about')}</Item>
            <Item href={`${base}/programs`}>{tNav('programs')}</Item>
            <Item href={`${base}/admissions`}>{tNav('admissions')}</Item>
            <Item href={portalLink.href} target={portalLink.target} rel={portalLink.rel}>
              {tNav('portal')}
            </Item>
          </Column>

          <Column title={t('study')}>
            <Item href={`${base}/chinese-language`}>{tNav('language')}</Item>
            <Item href={`${base}/campus-life`}>{tNav('campusLife')}</Item>
            <Item href={`${base}/contact`}>{tNav('contact')}</Item>
          </Column>

          <div>
            <h3 className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-3">
              {t('contactInfo')}
            </h3>
            <address className="mt-5 space-y-4 text-[0.96rem] not-italic leading-relaxed text-ink-2">
              <p>{t('address')}</p>
              <p>
                <a
                  href={`tel:${t('phone').replace(/[^\d+]/g, '')}`}
                  className="link-quiet"
                >
                  {t('phone')}
                </a>
              </p>
              <p>
                <a href={`mailto:${t('email')}`} className="link-quiet break-all">
                  {t('email')}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Oversized wordmark */}
        <div className="mt-16 overflow-hidden border-t border-line pt-10">
          <p
            aria-hidden="true"
            className="display whitespace-nowrap text-[clamp(2.6rem,11.5vw,9.5rem)] leading-none text-ink opacity-[0.16]"
          >
            沈阳城市学院 <span className="italic">SYCU</span>
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.82rem] text-ink-3">
            © {year} Shenyang City University. {t('rights')}
          </p>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[0.72rem] tracking-[0.08em] text-ink-3">
            <span>辽ICP备17002622号-1</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.shenyangcu.edu.cn"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-ink"
            >
              shenyangcu.edu.cn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
