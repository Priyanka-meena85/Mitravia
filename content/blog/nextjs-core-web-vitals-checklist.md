---
title: "The Next.js Core Web Vitals Checklist for Sub-2.5s Pages"
description: "The exact checklist we use to push production Next.js SaaS sites to 85+ Lighthouse with LCP under 2.5s and CLS under 0.1."
date: 2026-08-27
tags: ["Performance", "Next.js", "Core Web Vitals", "SEO"]
category: "Performance"
cover: ["#38bdf8", "#6366f1"]
---

Speed is a ranking factor, and it's a revenue factor. Visitors abandon slow pages, and Google uses **Core Web Vitals** as part of its page experience signals. On live SaaS platforms at JRS Innovation, we raised Lighthouse Performance to **85+** with **LCP under 2.5s** and **CLS under 0.1**. This is the checklist we use.

## Know the three numbers

- **LCP (Largest Contentful Paint):** when the main content appears. Target: under 2.5s.
- **INP (Interaction to Next Paint):** how quickly the page responds to taps and clicks. Target: under 200ms.
- **CLS (Cumulative Layout Shift):** how much the layout jumps around. Target: under 0.1.

## Rendering

- [ ] Use **Server Components** by default; add `"use client"` only where you need interactivity.
- [ ] Prefer **static generation or ISR** for marketing pages and blogs.
- [ ] Stream slow sections with `Suspense` so the rest of the page isn't blocked.

## Images and media

- [ ] Use `next/image` with explicit `width` and `height` (or `fill` with a sized parent) — this alone fixes most CLS.
- [ ] Set `priority` on the hero image only.
- [ ] Serve AVIF/WebP and correctly sized `sizes` attributes.

## Fonts

- [ ] Load fonts with `next/font` so they're self-hosted and preloaded.
- [ ] Use `display: swap` and limit yourself to two families.

## JavaScript

- [ ] Dynamically import heavy widgets (charts, 3D, maps) with `ssr: false` and a lightweight placeholder.
- [ ] Load third-party scripts with `next/script` and `strategy="lazyOnload"` where possible.
- [ ] Audit your bundle — one unused library can cost more than all your own code.

## Caching

- [ ] Cache API responses with `revalidate` instead of fetching on every request.
- [ ] Put static assets behind a CDN with long cache lifetimes.

## Measure in the field, not just the lab

Lighthouse is a lab test. Real users have slower phones and networks. Check the **Core Web Vitals report in Google Search Console** and track real-user metrics after every release.

## A note on 3D and animation

Premium design and performance aren't enemies. This very website uses WebGL 3D, but the scene is loaded lazily after the page renders, respects `prefers-reduced-motion`, and never blocks the main content. That's the balance we aim for on every project.

Is your site slower than it should be? [Book a free demo](/book-demo) and we'll show you a performance audit of your top pages.
