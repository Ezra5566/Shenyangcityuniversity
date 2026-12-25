import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif, PT_Serif } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LightboxProvider } from '@/components/ui/lightbox';
import { ScrollProgress } from '@/components/ui/motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { OFFICIAL_SITE_URL, SITE_NAME, SITE_URL } from '@/lib/site';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-display',
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

// Cyrillic display face for the Russian locale (Instrument Serif has no Cyrillic).
const ptSerif = PT_Serif({
  variable: '--font-display-ru',
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const defaultDescription =
  'Shenyang City University (SYCU) — an applied university in Shenyang, China, welcoming international students across ten disciplines and 42 undergraduate programmes.';

const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Shenyang City University · 沈阳城市学院',
    template: '%s · Shenyang City University',
  },
  description: defaultDescription,
  applicationName: 'SYCU International Portal',
  authors: [{ name: SITE_NAME, url: OFFICIAL_SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  formatDetection: { telephone: false, email: false, address: false },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: 'Shenyang City University · 沈阳城市学院',
    description:
      'Ten disciplines, 42 undergraduate programmes and one green campus in Shenyang, Liaoning — built for students from around the world.',
    images: [
      {
        url: '/images/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Shenyang City University — International Student Portal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shenyang City University · 沈阳城市学院',
    description:
      'Ten disciplines, 42 undergraduate programmes and one green campus in Shenyang, Liaoning — built for students from around the world.',
    images: ['/images/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f2e9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0c15' },
  ],
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  const canonical = `/${locale}`;
  const languages = Object.fromEntries([
    ...routing.locales.map((l) => [l, `/${l}`]),
    ['x-default', `/${routing.defaultLocale}`],
  ]);

  return {
    ...baseMetadata,
    title: { absolute: t('homeTitle') },
    description: t('homeDescription'),
    alternates: { canonical, languages },
    openGraph: {
      ...baseMetadata.openGraph,
      locale,
      url: canonical,
      title: t('homeTitle'),
      description: t('homeDescription'),
    },
    twitter: {
      ...baseMetadata.twitter,
      title: t('homeTitle'),
      description: t('homeDescription'),
    },
  };
}

const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`;

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: 'accessibility' });
  const meta = await getTranslations({ locale, namespace: 'meta' });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: 'Shenyang City University',
    alternateName: ['沈阳城市学院', 'SYCU'],
    description: meta('homeDescription'),
    url: OFFICIAL_SITE_URL,
    logo: `${SITE_URL}/icons/icon-512.png`,
    foundingDate: '2001',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 2 Wutong Street, Sujiatun District',
      addressLocality: 'Shenyang',
      addressRegion: 'Liaoning',
      addressCountry: 'CN',
    },
    sameAs: [OFFICIAL_SITE_URL],
  };

  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${ptSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <LightboxProvider>
              <ScrollProgress />
              <a href="#main-content" className="skip-link">
                {t('skipToContent')}
              </a>
              <Header />
              <main id="main-content" className="flex-1 pb-0 pt-[4.75rem] md:pt-[5.25rem]">
                {children}
              </main>
              <Footer />
            </LightboxProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
