# Mitravya — Product Engineering Studio Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Three.js (React Three Fiber) · Framer Motion

## Run locally
```bash
npm install
npm run dev        # http://localhost:4317
npm run build && npm start   # production (also port 4317)
```

## Configure
Copy `.env.example` to `.env.local` and set:
- `NEXT_PUBLIC_SITE_URL` — your real domain (used for canonical URLs, sitemap, Open Graph, and `frame-ancestors`). **Set this before going live.**
- `RESEND_API_KEY` + `CONTACT_TO_EMAIL` — makes the demo/contact forms email you directly (free at resend.com). Without it, forms open the visitor's mail app with a prefilled message.
- `CAPTCHA_SECRET` — optional HMAC key for the contact/demo anti-spam CAPTCHA (defaults to `ADMIN_SECRET`).
- `NEXT_PUBLIC_GSC_VERIFICATION` — Google Search Console verification token.

## Admin panel — http://localhost:4317/admin
Sign in with `ADMIN_USERNAME` / `ADMIN_PASSWORD` from `.env.local`.

- **Dashboard** — post, draft, category and image counts
- **All Posts** — search & filter, view, edit, delete
- **Add Post** — URL, title, meta description, category, blog/article type, cover image + alt text, author, reading time, meta keywords, rich-text content, publish date (future = scheduled), related case study, Google preview + SEO checklist, publish / save draft / unpublish
- **Fill JSON Data** — paste one post as JSON to fill the form, or an array of posts to import & publish them all. Accepts `url, title, metaDescription, category, type, author, readingTime, keywords, image, imageAlt, content` (HTML) or `markdown`, plus `faqs`. Unknown categories are created automatically.
- **Categories** — add, rename, delete (blocked while posts use it); each gets an SEO page at `/blog/category/<slug>`
- **Media Library** — drag-and-drop uploads (JPG/PNG/GIF/WebP/AVIF, 4 MB), copy URL, delete

Publishing refreshes the blog, home page, sitemap and RSS automatically.

**Storage:** with `MONGODB_URI` set, everything is stored in MongoDB (required on Vercel). Without it, posts and images are saved to `./data` — fine for local use. A new database is seeded with the starter articles in `content/blog/`.

**Security:** signed httpOnly session cookie (7 days, bound to `ADMIN_PASSWORD`), login and contact rate-limiting, cross-site request blocking, server-signed one-time CAPTCHA, HSTS/CSP headers, HTML sanitising, and image type detection from file contents.

## Edit content
- `src/lib/site.ts` — contact details, stats, experience, skills, testimonials, FAQs
- `src/lib/projects.ts` — case studies
- `src/lib/services.ts` — services and process

## SEO & Agentic Search built in
Server-rendered static pages · per-page titles/descriptions/canonicals · JSON-LD (ProfessionalService, Person, WebSite, Service, BreadcrumbList, FAQPage, Article, CollectionPage) · `sitemap.xml` · `robots.txt` (with AI crawler rules) · `llms.txt` & `llms-full.txt` · `/api/catalog` · `/api/health` · RSS · dynamic OG/Twitter images · web manifest · semantic HTML & accessible markup · 3D scene lazy-loaded so it never blocks content.

## Deploy
Push to GitHub and import into Vercel; add the env vars above (and allow `0.0.0.0/0` in MongoDB Atlas Network Access). When you attach your custom domain, update `NEXT_PUBLIC_SITE_URL`, redeploy, verify `/api/health`, and submit `https://<your-domain>/sitemap.xml` in Google Search Console.
