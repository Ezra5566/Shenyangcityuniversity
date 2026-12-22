/**
 * Public origin of the portal, used for canonical URLs, Open Graph, sitemap
 * and robots.txt. Set NEXT_PUBLIC_SITE_URL in production (for example
 * https://portal.example.edu.cn) so search engines index the real host.
 */
const platformUrl =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (platformUrl ? `https://${platformUrl}` : 'http://localhost:3000')
).replace(/\/+$/, '');

export const SITE_NAME = 'Shenyang City University';
export const OFFICIAL_SITE_URL = 'https://www.shenyangcu.edu.cn';
