'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';
import { isPlatformPlaceholder, platformLinkProps } from '@/lib/platforms';

const languages = [
  { code: 'en', label: 'English', sub: 'EN' },
  { code: 'zh', label: '中文', sub: '简体' },
  { code: 'ru', label: 'Русский', sub: 'RU' },
  { code: 'fr', label: 'Français', sub: 'FR' },
  { code: 'ar', label: 'العربية', sub: 'AR' },
  { code: 'es', label: 'Español', sub: 'ES' },
  { code: 'it', label: 'Italiano', sub: 'IT' },
  { code: 'de', label: 'Deutsch', sub: 'DE' },
  { code: 'pt', label: 'Português', sub: 'PT' },
  { code: 'ja', label: '日本語', sub: 'JA' },
  { code: 'hi', label: 'हिन्दी', sub: 'HI' },
] as const;

// Languages hidden from the language menus for now (kept in the system).
const hiddenLanguageCodes = new Set<string>(['zh']);
const visibleLanguages = languages.filter((l) => !hiddenLanguageCodes.has(l.code));

const localePattern = new RegExp(
  `^/(${languages.map((l) => l.code).join('|')})(?=/|$)`,
);

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const t = useTranslations('nav');
  const tp = useTranslations('platforms');
  const locale = useLocale();
  const pathname = usePathname();
  const { toggleTheme } = useTheme();

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const isRtl = locale === 'ar';
  const currentLang = languages.find((l) => l.code === locale) ?? languages[0];

  const navLinks = [
    { path: '', label: t('home') },
    { path: '/about', label: t('about') },
    { path: '/programs', label: t('programs') },
    { path: '/chinese-language', label: t('language') },
    { path: '/campus-life', label: t('campusLife') },
    { path: '/contact', label: t('contact') },
  ];

  const stripLocale = pathname.replace(localePattern, '') || '/';
  const applyLink = platformLinkProps(locale, 'apply');
  const portalLink = platformLinkProps(locale, 'portal');
  const applySoon = isPlatformPlaceholder('apply');
  const portalSoon = isPlatformPlaceholder('portal');

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      setHidden(y > 220 && y > lastY && !menuOpen && !langOpen);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen, langOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [menuOpen]);

  const pathHref = (code: string, path: string) => `/${code}${path === '/' ? '' : path}`;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden ? '-102%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled
            ? 'border-line bg-paper/90 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/75'
            : 'border-transparent bg-paper/80 backdrop-blur-md'
        }`}
        role="banner"
      >
        {/* System platforms */}
        <div className="border-b border-white/10 bg-[#0c1020] text-[#f6f2e9] dark:bg-[#10131f]">
          <div className="shell flex flex-wrap items-center gap-x-2 gap-y-1.5 py-1.5">
            <span className="hidden font-mono text-[0.66rem] uppercase tracking-[0.16em] text-white/55 lg:inline">
              {t('platforms')}
            </span>
            <Link
              href={applyLink.href}
              target={applyLink.target}
              rel={applyLink.rel}
              onClick={() => {
                setMenuOpen(false);
                setLangOpen(false);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#8fa5f5]/40 bg-[#203276] px-3 py-1 text-[0.72rem] font-medium leading-none text-white transition-colors hover:border-[#8fa5f5]/80 hover:bg-[#2c4299] sm:text-[0.78rem]"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a9bcff] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#c3d0ff]" />
              </span>
              <span>{t('applyPlatform')}</span>
              {applySoon && (
                <span className="hidden rounded-sm bg-white/15 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/85 sm:inline">
                  {tp('soonTag')}
                </span>
              )}
            </Link>
            <Link
              href={portalLink.href}
              target={portalLink.target}
              rel={portalLink.rel}
              onClick={() => {
                setMenuOpen(false);
                setLangOpen(false);
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#7ccbb6]/40 bg-[#1d5f53] px-3 py-1 text-[0.72rem] font-medium leading-none text-white transition-colors hover:border-[#7ccbb6]/80 hover:bg-[#247565] sm:text-[0.78rem]"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9be0cf] opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#bff0e3]" />
              </span>
              <span>{t('portal')}</span>
              {portalSoon && (
                <span className="hidden rounded-sm bg-white/15 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-white/85 sm:inline">
                  {tp('soonTag')}
                </span>
              )}
            </Link>
          </div>
        </div>

        <div className="shell">
          <div
            className={`flex items-center justify-between transition-[height] duration-500 ${
              scrolled ? 'h-16' : 'h-[4.75rem] md:h-[5.25rem]'
            }`}
          >
            {/* Wordmark */}
            <Link
              href={pathHref(locale, '/')}
              className="group flex shrink-0 items-center"
              aria-label="Shenyang City University — 沈阳城市学院"
            >
              <span className="inline-flex items-center">
                <Image
                  src="/images/brand/sycu-logo-maroon.png"
                  alt=""
                  width={1800}
                  height={352}
                  priority
                  sizes="(min-width: 768px) 190px, 145px"
                  className="h-6 w-auto transition-transform duration-500 group-hover:-rotate-2 dark:hidden sm:h-8 md:h-9"
                />
                <Image
                  src="/images/brand/sycu-logo-light.png"
                  alt=""
                  width={1800}
                  height={352}
                  priority
                  sizes="(min-width: 768px) 190px, 145px"
                  className="hidden h-6 w-auto transition-transform duration-500 group-hover:-rotate-2 dark:block sm:h-8 md:h-9"
                />
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 xl:flex" aria-label={t('main')}>
              {navLinks.map((link) => {
                const href = pathHref(locale, link.path);
                const active =
                  link.path === ''
                    ? stripLocale === '/'
                    : stripLocale === link.path || stripLocale.startsWith(`${link.path}/`);
                return (
                  <Link
                    key={link.path}
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative px-3 py-2 text-[0.9rem] tracking-tight transition-colors duration-300 ${
                      active ? 'text-ink' : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-brand"
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-1.5">
              {/* Language */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLangOpen((v) => !v);
                    setMenuOpen(false);
                  }}
                  aria-expanded={langOpen}
                  aria-haspopup="menu"
                  aria-label={t('selectLanguage')}
                  className="flex h-10 items-center gap-2 rounded-full border border-line px-3.5 text-[0.82rem] text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
                  </svg>
                  <span className="font-mono tracking-[0.12em]">{currentLang.sub}</span>
                </button>

                <AnimatePresence>
                  {langOpen && (
                    <>
                      <button
                        type="button"
                        aria-label={t('closeLanguageMenu')}
                        className="fixed inset-0 z-10 cursor-default"
                        onClick={() => setLangOpen(false)}
                      />
                      <motion.div
                        role="menu"
                        aria-label={t('languageMenu')}
                        initial={{ opacity: 0, y: -8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.28, ease: EASE }}
                        className={`absolute z-20 mt-2 w-52 overflow-hidden rounded-[6px] border border-line bg-paper p-1.5 shadow-[var(--shadow-lift)] ${
                          isRtl ? 'left-0' : 'right-0'
                        }`}
                      >
                        {visibleLanguages.map((lang) => {
                          const active = locale === lang.code;
                          return (
                            <Link
                              key={lang.code}
                              href={pathHref(lang.code, stripLocale)}
                              onClick={() => setLangOpen(false)}
                              role="menuitem"
                              aria-current={active ? 'true' : undefined}
                              className={`flex items-center justify-between rounded-[3px] px-3 py-2.5 text-sm transition-colors ${
                                active
                                  ? 'bg-brand-soft text-ink'
                                  : 'text-ink-2 hover:bg-paper-2 hover:text-ink'
                              }`}
                            >
                              <span>{lang.label}</span>
                              <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-3">
                                {active ? '•' : lang.sub}
                              </span>
                            </Link>
                          );
                        })}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t('toggleTheme')}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-2 transition-colors hover:border-ink-3 hover:text-ink"
              >
                <svg
                  className="h-4 w-4 dark:hidden"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12.8A8.5 8.5 0 1111.2 3a6.6 6.6 0 009.8 9.8z"
                  />
                </svg>
                <svg
                  className="hidden h-4 w-4 dark:block"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4l1.4 1.4m0-14.2l-1.4 1.4M6.3 17.7l-1.4 1.4"
                  />
                </svg>
              </button>

              <Link
                href={applyLink.href}
                target={applyLink.target}
                rel={applyLink.rel}
                className="btn btn--primary ml-1 hidden min-h-10 py-2.5 text-[0.86rem] md:inline-flex"
              >
                {t('apply')}
              </Link>

              {/* Mobile trigger */}
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
                className="ml-0.5 flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink xl:hidden"
              >
                <span className="relative block h-3 w-4">
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                    className="absolute left-0 top-0 block h-px w-4 bg-current"
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="absolute left-0 top-[5px] block h-px w-4 bg-current"
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                    className="absolute bottom-0 left-0 block h-px w-4 bg-current"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile / tablet sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-paper px-6 pb-12 pt-[7.5rem] md:pt-[8.25rem] xl:hidden"
          >
            <nav aria-label={t('mobileMenu')}>
              <ul className="divide-y divide-line">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.55, ease: EASE }}
                  >
                    <Link
                      href={pathHref(locale, link.path)}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className="display text-[2rem] leading-none">{link.label}</span>
                      <span className="font-mono text-[0.72rem] tracking-[0.16em] text-ink-3">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="mt-10 flex flex-wrap gap-2">
              {visibleLanguages.map((lang) => (
                <Link
                  key={lang.code}
                  href={pathHref(lang.code, stripLocale)}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-full border px-3.5 py-2 text-sm transition-colors ${
                    locale === lang.code
                      ? 'border-transparent bg-ink text-paper'
                      : 'border-line text-ink-2'
                  }`}
                >
                  {lang.label}
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link
                href={applyLink.href}
                target={applyLink.target}
                rel={applyLink.rel}
                onClick={() => setMenuOpen(false)}
                className="btn btn--primary w-full"
              >
                {t('apply')}
              </Link>
              <Link
                href={portalLink.href}
                target={portalLink.target}
                rel={portalLink.rel}
                onClick={() => setMenuOpen(false)}
                className="btn btn--ghost w-full"
              >
                {t('portal')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
