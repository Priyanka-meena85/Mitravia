/* Mitravya service worker.
 * Deliberately conservative for a content site that revalidates every 15 minutes:
 *  - pages: network first (fresh content always wins), offline fallback only when the network is gone
 *  - /_next/static and brand/icon files: cache first (their URLs change when contents change)
 *  - never touches /api, /admin, non-GET requests or other origins (forms, login, health stay live)
 * Bump VERSION when this file's behaviour changes; old caches are deleted on activate. */
const VERSION = "v2";
const STATIC_CACHE = `mv-static-${VERSION}`;
const PAGE_CACHE = `mv-pages-${VERSION}`;
const OFFLINE_URL = "/offline.html";
const MAX_PAGES = 30;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((c) => c.addAll([OFFLINE_URL, "/icons/icon-192.png", "/brand/mark.webp"]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => ![STATIC_CACHE, PAGE_CACHE].includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const p = url.pathname;
  if (p.startsWith("/api/") || p.startsWith("/admin") || p === "/sw.js" || p.endsWith(".xml") || p.endsWith(".txt")) return;

  // Page navigations: network first, then last good copy, then the offline page.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(PAGE_CACHE).then((c) => c.put(req, copy)).then(() => trim(PAGE_CACHE, MAX_PAGES));
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || (await caches.match(OFFLINE_URL)) || Response.error())
    );
    return;
  }

  // Immutable build assets and brand/icon files: cache first.
  if (p.startsWith("/_next/static/") || p.startsWith("/brand/") || p.startsWith("/icons/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(STATIC_CACHE).then((c) => c.put(req, copy));
            }
            return res;
          })
      )
    );
  }
});
