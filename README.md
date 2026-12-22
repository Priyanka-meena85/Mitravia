# Mitravya — Product Engineering Studio Website

Marketing site and blog for Mitravya, built to win client enquiries, demo bookings and organic search traffic.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Three.js (React Three Fiber) · MongoDB (optional locally)

> This Next.js version has breaking changes from older releases. Before changing framework-level code, read the matching guide in `node_modules/next/dist/docs/` (see `AGENTS.md`).

## Contents
- [Quick start](#quick-start)
- [Scripts](#scripts)
- [Configuration](#configuration)
- [Project structure](#project-structure)
- [Admin panel](#admin-panel)
- [Editing content](#editing-content)
- [How it behaves in production](#how-it-behaves-in-production)
- [Deploy](#deploy)
- [Release checklist](#release-checklist)

## Quick start
Requires Node 20+ (developed on Node 24) and npm.
```bash
npm install
cp .env.example .env.local   # then fill in the values (see Configuration)
npm run dev                  # http://localhost:4317
```
With no database configured, posts and uploads are stored in `./data` (git-ignored). Admin sign-in needs `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ADMIN_SECRET`.

## Scripts
| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 4317 |
| `npm run build` | Production build (pages are prerendered, so scheduled-post visibility is evaluated here too) |
| `npm start` | Serve the production build on port 4317 |
| `npm test` | Unit tests (`node --test`): post visibility, rate-limit and one-time-token logic |
| `npx tsc --noEmit` | Type-check |

## Configuration
Every variable is documented in [`.env.example`](.env.example). Summary:

| Variable | Need | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Required | Public origin; canonical URLs, sitemap, RSS, Open Graph, `frame-ancestors`. Set before going live. |
| `CAPTCHA_SECRET` | Required in production | 16+ char HMAC secret for the CAPTCHA (falls back to `ADMIN_SECRET`). No built-in default. |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SECRET` | Required for `/admin` | Admin sign-in; `ADMIN_SECRET` (32+ chars) signs the session cookie. |
| `MONGODB_URI`, `MONGODB_DB` | Required on Vercel | Storage and shared rate-limit state. Locally optional (falls back to `./data`). |
| `NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP` | Recommended | Numbers for the mobile bar's **Call Now** (`tel:`) and **WhatsApp** (`wa.me`, pre-filled "Hi, I want to enquire") buttons, e.g. `+919876543210`. Baked in at build time; until set, the bar shows Email / Book demo. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Recommended | Emails form submissions. Without them the form offers a manual email draft and never reports success. |
| `TRUSTED_IP_HEADER`, `TRUSTED_PROXY_HOPS` | Advanced | Which proxy header carries the visitor IP. Not needed on Vercel. |
| `ALLOW_LOCAL_SECURITY_STATE` | Advanced | `1` allows in-memory limits on a single-process host with no MongoDB. |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Optional | Google Search Console token. |
| `EMBED_ALLOWED_ORIGINS` | Optional | Origins allowed to iframe public pages. |
| `ALLOW_TEST_CLOCK`, `STAGING_TEST_NOW` | Staging only | Fake "now" to test scheduled posts. Keep empty in production. |

Generate secrets with `node -e "console.log(require('crypto').randomBytes(36).toString('base64url'))"`. Never commit `.env*` files other than `.env.example`.

## Project structure
```
src/app/(site)/      public pages: home, services, solutions, work, blog, contact, ...
src/app/admin/       admin panel
src/app/api/         contact, captcha, admin login, health, catalog
src/components/      UI (Header with Projects/Solutions menus, ContactForm, Logo, ...)
src/lib/             site/project/solution content, blog + storage, security, readiness
content/blog/        starter articles used to seed a new database
public/              images, brand logo files, project screenshots
tests/               unit tests
```
Request-protection code lives in `src/lib/`: `captcha.ts`, `rate-limit.ts`, `security-state.ts` (MongoDB) and `security-state-memory.ts` (single-process fallback).

## Admin panel
Open `/admin` and sign in with `ADMIN_USERNAME` / `ADMIN_PASSWORD`.

- **Dashboard** — post, draft, category and image counts
- **All Posts** — search, filter, view, edit, delete
- **Add Post** — URL, title, meta description, category, blog/article type, cover image and alt text, author, reading time, keywords, rich-text content, publish date (a future date schedules the post), related case study, Google preview and SEO checklist; publish, save draft or unpublish
- **Fill JSON Data** — paste one post as JSON to fill the form, or an array to import and publish many. Accepts `url, title, metaDescription, category, type, author, readingTime, keywords, image, imageAlt, content` (HTML) or `markdown`, plus `faqs`. Unknown categories are created automatically.
- **Categories** — add, rename, delete (blocked while posts use it); each gets an SEO page at `/blog/category/<slug>`
- **Media Library** — drag-and-drop uploads (JPG/PNG/GIF/WebP/AVIF, 4 MB), copy URL, delete

Publishing refreshes the blog, home page, sitemap and RSS.

**Storage:** with `MONGODB_URI` set, everything lives in MongoDB. Otherwise posts and images go to `./data`, which is fine locally but read-only on Vercel. A new database is seeded from `content/blog/`.

**Security:** signed httpOnly session cookie (7 days, bound to `ADMIN_PASSWORD`), rate-limited login and contact, cross-site request blocking, server-signed one-time CAPTCHA, HSTS/CSP headers, HTML sanitising, and image type detection from file contents.

## Editing content
- `src/lib/site.ts` — contact details, founder, stats, experience, skills, testimonials, FAQs
- `src/lib/projects.ts` — projects (order and grouping drive the navbar Projects menu and `/work`)
- `src/lib/solutions.ts` — industry solution pages, including the "More live work" project links
- `src/lib/services.ts` — services and process

Brand artwork is in `public/brand/` and the favicon is `src/app/icon.png`. Project screenshots are in `public/projects/`.

## How it behaves in production
**Contact and demo forms.** `POST /api/contact` returns one of:
| Status | HTTP | Meaning |
| --- | --- | --- |
| `accepted` | 200 | The email provider accepted the message. This is not proof of inbox delivery; confirm with a test submission. |
| `invalid` / `captcha` | 422 | Fix the form or fetch a new challenge. |
| `rate_limited` | 429 | 5 per IP per 10 minutes, plus a global hourly cap. |
| `delivery_failed` | 502 | Provider error; retryable, draft offered. |
| `unavailable` | 503 | Provider not configured (draft offered), or request controls are down (retryable). |

The UI keeps what the visitor typed and shows an email draft only as an explicit action; a draft is not a sent message. CAPTCHA tokens are one-time and consumed atomically, and the form shows loading, ready and error states with a retry button.

**Scheduled posts.** A post is public only if it is published and its date is at or before now. Dates are absolute instants; a date-only value means 00:00 UTC (05:30 IST). Pages regenerate every 15 minutes, so a scheduled post appears within about 15 minutes after its time. The same rule covers pages, lists, metadata, OG images, the sitemap, RSS and `llms*.txt`; the admin can still see drafts and scheduled posts.

**Health endpoints.**
- `GET /api/health` is readiness: 200 when ready, 503 when not. It checks the configured database with a 3 s limit and the request-control configuration, and exposes no credentials or raw errors. `emailReady` only means the mail keys are present.
- `GET /api/health/live` is liveness only (is the process up).

Point deployment gates at `/api/health` and process-up probes at `/api/health/live`. After a database outage the client waits up to 30 s before retrying.

**Installable web app (PWA).** The site can be installed from the browser ("Install app" in the footer, or the browser's install button) and opens in its own window with shortcuts for Book demo, Projects, Blog and Contact. `public/sw.js` registers in production only and is conservative: pages are network-first (fresh content always wins) with the last visited copy or `/offline.html` as the fallback; `/_next/static`, `/brand` and `/icons` are cache-first; `/api`, `/admin`, non-GET requests and other origins are never touched, so forms, login and health checks always hit the server. After changing the worker's behaviour, bump `VERSION` in `public/sw.js` so old caches are removed. Manifest: `src/app/manifest.ts`; icons: `public/icons/` (including a maskable icon).

**SEO and agent search.** Server-rendered pages, per-page metadata and canonicals, JSON-LD (ProfessionalService, Person, WebSite, Service, BreadcrumbList, FAQPage, Article, CollectionPage), `sitemap.xml`, `robots.txt` with AI crawler rules, `llms.txt` and `llms-full.txt`, `/api/catalog`, RSS, dynamic OG/Twitter images and a web manifest. Analytics load through Google Tag Manager with consent mode, gated by the cookie banner.

## Performance notes
- Images are WebP and under 200 KB (screenshots 28–64 KB). Add new ones as `.webp`.
- No popup in the first 30 seconds (the cookie banner waits 30 s, or exit intent on desktop). Google Tag Manager loads after the first touch/scroll/key press or 5 s after load.
- framer-motion's engine loads lazily (`MotionProvider`); scroll reveals and counters are CSS/IntersectionObserver. Decorative noise and the grid mask are off below 1024 px; below-fold sections use `content-visibility: auto`.
- Don't put an opacity entrance animation (`.rise`) on the main heading or lead text: it delays the largest contentful paint.

## Deploy
1. Push to GitHub and import the repo into Vercel (or any Node host).
2. Add the environment variables above. For MongoDB Atlas, allow your host in Network Access (Vercel needs `0.0.0.0/0`).
3. On a non-Vercel host behind a proxy, also set `TRUSTED_IP_HEADER`.
4. After attaching your domain: update `NEXT_PUBLIC_SITE_URL`, redeploy, check `/api/health`, and submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Release checklist
- [ ] `npx tsc --noEmit`, `npm test` and `npm run build` pass
- [ ] `CAPTCHA_SECRET`, admin variables, `MONGODB_URI` and `NEXT_PUBLIC_SITE_URL` are set in the target environment
- [ ] `ALLOW_TEST_CLOCK` / `STAGING_TEST_NOW` are empty in production
- [ ] `/api/health` returns 200; stop the database in staging and confirm it returns 503
- [ ] A test contact submission and a demo booking reach the test inbox
- [ ] Admin login and logout work; a scheduled post stays hidden until its time
