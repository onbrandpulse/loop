/* LOOP · service worker: caches the app so it opens fast and offline.
   Change VERSION every time you publish changes so phones update. */
const VERSION = "loop-v3";
const ARCHIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "css/styles.css",
  "js/data.js",
  "js/art.js",
  "js/app.js",
  "assets/logo-blanco.png",
  "assets/logo-verde.png",
  "assets/symbol-blanco.png",
  "assets/symbol-verde.png",
  "assets/icon-192.png",
  "assets/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Network first (always the latest), cached copy when offline. */
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok && (new URL(e.request.url).origin === location.origin || e.request.url.includes("jsdelivr") || e.request.url.includes("fonts.") || e.request.url.includes("images.unsplash.com"))) {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then((r) => r || caches.match("index.html")))
  );
});
