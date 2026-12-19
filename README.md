# Apple Logistics Packers and Movers — website

Next.js 16 (App Router, Turbopack, Cache Components) rebuild of
[applelogisticspackers.in](https://www.applelogisticspackers.in). The home page is
server-rendered and prerendered to static HTML at build time; only the mobile menu,
the two forms and the review slider ship client JavaScript.

## Run

```bash
npm install
npm run dev        # http://localhost:3000 (Turbopack)
npm run build      # production build (webpack, see "Deploying")
npm run start      # serve the production build
npm run lint
```

Requires Node.js 20.9+.

## Pages

| Route | Source |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/service` (services hub) | `src/app/service/page.tsx` |
| `/house-shifting`, `/office-shifting`, `/warehouse-storage`, `/car-transportation`, `/bike-transportation` | Content in `src/content/services/<slug>.tsx`, layout in `src/components/ServicePage.tsx` |
| `/about-us`, `/contact-us`, `/branches`, `/portfolio` | `src/app/<route>/page.tsx` |
| `/privacy-policy`, `/terms-and-conditions`, `/cancellation-refund-policy`, `/disclaimer` | Text in `src/content/legal.tsx`, layout in `src/components/LegalDoc.tsx` |
| `/thank-you` (noindex) | `src/app/thank-you/page.tsx` |

Locations and blog are still on the current site (see "Inner pages" below). Old service
URLs (`/vehicle-transportation`, `/commercial-goods`, `/loading-unloading`,
`/domestic-relocation`, `/all-india-moving` and the dead sitemap entries) 301 to the
new service pages; the list is `RETIRED_SERVICE_URLS` in `next.config.ts`.
The legal pages defer business-specific figures (fees, refund timelines, liability
limits, claim windows) to the written quotation; have them reviewed by a lawyer.

## Where things live

| Path | What |
| --- | --- |
| `src/lib/site.ts` | All business details and page copy (services, FAQs, reviews, locations). Edit content here. |
| `src/lib/schema.ts` | JSON-LD (MovingCompany, WebSite, WebPage, FAQPage), generated from `site.ts`. |
| `src/app/layout.tsx` | Fonts, site-wide metadata, header, footer, mobile app bar. |
| `src/app/page.tsx` | Home page metadata (canonical, Open Graph) and section order. |
| `src/app/actions.ts` | Server Actions for the quote and callback forms (validation, spam honeypot, lead delivery). |
| `src/components/home/*` | Page sections (server components). |
| `src/app/{robots,sitemap,manifest}.ts` | Generated `robots.txt`, `sitemap.xml`, web manifest. |
| `public/brand/` | Original logo and favicon from the current site, app icons generated from the logo, and real work photos in `work/`. |
| `src/lib/seo.ts` | `pageMetadata()` and breadcrumb / WebPage JSON-LD helpers for inner pages. |
| `src/app/opengraph-image.jpg`, `icon.png`, `apple-icon.png` | Social image, favicon (original) and Apple touch icon (file conventions). |
| `src/assets/images` | Source photos (Unsplash licence); `next/image` serves resized AVIF/WebP. |
| `public/llms.txt` | Summary for AI search engines. |

## Forms and leads

Both forms post to Server Actions and work with or without JavaScript.

- Every lead is emailed to applelogisticspackers@gmail.com through [Web3Forms](https://web3forms.com)
  (`src/lib/web3forms.ts`). The Server Action validates the lead and the browser sends it, because the
  Web3Forms free plan rejects server-side submissions. The access key is a public form ID, not a secret;
  in the Web3Forms dashboard, allow only `applelogisticspackers.in` so other sites can't use it.
- Optionally set `LEAD_WEBHOOK_URL` (see `.env.example`) to also receive every lead as JSON.
- If the email can't be sent (or JavaScript is off and no webhook is set), visitors get a one-tap
  WhatsApp message to +91 88727 73000 with their details pre-filled, so no lead is lost.

`/thank-you` is `noindex` and can be used as a conversion goal in Google Ads / GA4.

## Inner pages

Location and blog pages are still served by the current site. `<AppLink>`
renders `next/link` for routes listed in `INTERNAL_PATHS` (`src/lib/site.ts`) and a
plain `<a>` for everything else; add a path there when its page is rebuilt. While
migrating, set `LEGACY_ORIGIN` to proxy routes this app doesn't have to the old site.

## Deploying

Any Node.js host works (Vercel, a VPS with `npm run start` behind Nginx, cPanel
"Setup Node.js App", Docker). Image optimisation needs the Node server, so a static
export isn't used. If a CDN or proxy sits in front, forward the `Accept` header so
AVIF/WebP negotiation works. The apex domain redirects to `www` in `next.config.ts`.

`npm run build` runs `next build --webpack`, not Turbopack. Some Hostinger servers
have a glibc older than 2.29, so Next.js can't load its native SWC binary there and
falls back to WebAssembly bindings, which Turbopack doesn't support. Webpack builds
with the WASM bindings. Keep the flag unless every host you deploy to has glibc 2.29+.
