# SYCU International Student Portal

International student portal for Shenyang City University in five languages: English, Chinese, Russian, French and Arabic.

- **Stack:** Next.js 16 (App Router), next-intl, Tailwind CSS v4, TypeScript (strict), framer-motion.
- **Source of truth:** facts come from the official university website, https://www.shenyangcu.edu.cn. Missing facts must stay `null` or "Information not yet available".

## Languages

| Locale | Prefix | Content |
| --- | --- | --- |
| `en` | `/en` (`/` redirects to `/en`) | Full |
| `zh` | `/zh` | Full page content; programme course details fall back to English |
| `ru` | `/ru` | Full page content; programme course details fall back to English |
| `fr` | `/fr` | Full page content; programme course details fall back to English |
| `ar` | `/ar` | Full page content (RTL); programme course details fall back to English |

Messages live in `src/messages/<locale>.json`. `src/i18n/request.ts` deep-merges any locale over `en.json`, so a missing key never breaks a page. Add a locale in `src/i18n/routing.ts`, `src/components/Header.tsx` and `src/messages/`.

## Development

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck
npm run lint
npm run build
npm run start
```

## Production

1. Set `NEXT_PUBLIC_SITE_URL` to the public origin (see `.env.example`). It feeds canonical URLs, hreflang, Open Graph, `sitemap.xml` and `robots.txt`.
2. Run `npm run build` and `npm run start`, or deploy the repository to any Node.js host that supports Next.js 16.
3. Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `powered-by` removal are configured in `next.config.ts`.

## Design tokens and branding

- Palette: "Campus Edition" ivory paper, ink navy and the university logo navy `#203276` (light) / `#93a8ef` (dark). Tokens live in `src/app/globals.css`.
- Logos: `public/images/brand/sycu-logo.png` (university) and `public/images/brand/sie-logo.png` (School of International Education). Both are displayed on white tiles so the official navy stays correct in dark mode.
- Official photographs are in `public/images/official/` and `public/images/campus/`.

## Accessibility and performance

- Semantic landmarks, skip link, keyboard-usable menus and tables, visible focus rings, `prefers-reduced-motion` support.
- All photographs render through `next/image` with explicit sizes; entry animations respect reduced motion.
- Every page is statically rendered per locale, except `/programs/[slug]` which is served dynamically. Unknown paths render the localized 404 page.
