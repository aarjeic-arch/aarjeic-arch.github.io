/* Majlis Landing — offline-first service worker. Precaches the full static site. */
const CACHE_NAME = 'majlis-yawm-alqiyamah-v2';
const PRECACHE = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./css/style.css",
    "./fonts/amiri-400.woff2",
    "./fonts/amiri-700.woff2",
    "./fonts/fonts-local.css",
    "./fonts/tajawal-300.woff2",
    "./fonts/tajawal-400.woff2",
    "./fonts/tajawal-500.woff2",
    "./fonts/tajawal-700.woff2",
    "./fonts/tajawal-800.woff2",
    "./img/hero.webp",
    "./img/stage1.webp",
    "./img/stage10.webp",
    "./img/stage11.webp",
    "./img/stage2.webp",
    "./img/stage3.webp",
    "./img/stage4.webp",
    "./img/stage5.webp",
    "./img/stage6.webp",
    "./img/stage7.webp",
    "./img/stage8.webp",
    "./img/stage9.webp",
    "./js/app.js",
    "./js/data.js",
    "./icons/icon-192.png",
    "./icons/icon-512-maskable.png",
    "./icons/icon-512.png",
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('majlis-yawm-alqiyamah-') && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => cached || fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
