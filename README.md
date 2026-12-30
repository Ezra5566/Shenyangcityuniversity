# SYCU International Student Portal

International student portal for Shenyang City University in eleven languages: English, Chinese, Russian, French, Arabic, Spanish, Italian, German, Portuguese, Japanese and Hindi.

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
| `es` | `/es` | Full page content; programme course details fall back to English |
| `it` | `/it` | Full page content; programme course details fall back to English |
| `de` | `/de` | Full page content; programme course details fall back to English |
| `pt` | `/pt` | Full page content; programme course details fall back to English |
| `ja` | `/ja` | Full page content; programme course details fall back to English |
| `hi` | `/hi` | Full page content; programme course details fall back to English |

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
4. Use Node.js 24 (see `.nvmrc`).

## Deployment

The same repository deploys to Cloudflare Workers and Vercel. The standard `npm run build` stays platform-independent. Cloudflare files are ignored by Vercel.

### Cloudflare Workers (OpenNext)

Committed config: `wrangler.jsonc`, `open-next.config.ts`, `public/_headers`.

```bash
npm run cf:build      # OpenNext build into .open-next/
npm run cf:preview    # build and serve locally with Wrangler
npm run cf:deploy     # build and deploy with Wrangler
```

- Worker name: `shenyangcityuniversity`. The `WORKER_SELF_REFERENCE` service binding uses the same name.
- Bindings: `ASSETS` (static assets) and `IMAGES` (next/image optimization through Cloudflare Images). No R2 bucket is required: pages are statically pre-rendered and use the read-only Workers Static Assets cache.
- Compatibility: `nodejs_compat` and `global_fetch_strictly_public`, compatibility date `2026-12-22`.
- `src/proxy.ts` uses next-intl only. OpenNext prints an experimental warning for Node.js middleware (the `proxy.ts` convention in Next.js 16). It builds and runs in preview. Set the build variable `NEXT_PUBLIC_SITE_URL` in Workers Builds (build variables and secrets) so canonical URLs use the public domain.

### Vercel

- Framework preset: Next.js. Root directory: repository root. Node.js: 24.x.
- Build command: `npm run build`. Output: Next.js default (`.next`).
- Set `NEXT_PUBLIC_SITE_URL` to the public origin. Vercel also supplies a production URL fallback in `src/lib/site.ts`.
- No Cloudflare bindings or environment variables are needed.

## Design tokens and branding

- Palette: "Campus Edition" ivory paper, ink navy and the university logo navy `#203276` (light) / `#93a8ef` (dark). Tokens live in `src/app/globals.css`.
- Logos: `public/images/brand/sycu-logo-maroon.png` is the main university logo (header, footer and the large footer wordmark). In dark mode it switches to `sycu-logo-light.png`, a light-ink version on transparent background. The School of International Education seal also has a transparent version (`sie-logo.png`, navy) and a light-ink dark-mode version (`sie-logo-light.png`).
- Official photographs are in `public/images/official/` and `public/images/campus/`.

## Accessibility and performance

- Semantic landmarks, skip link, keyboard-usable menus and tables, visible focus rings, `prefers-reduced-motion` support.
- All photographs render through `next/image` with explicit sizes; entry animations respect reduced motion.
- Every page is statically rendered per locale, except `/programs/[slug]` which is served dynamically. Unknown paths render the localized 404 page.
