/* Challenge of the Seven Kings — offline-first service worker.
   Precaches the app shell; cache-first for hashed static assets and
   stage artwork so the whole game replays offline after one visit. */
const VERSION = 'cos7k-v2';
const SHELL = [
  './',
  './index.html',
  './images/stage0-main.webp',
  './images/stage1-saturday.webp',
  './images/stage2-sunday.webp',
  './images/stage3-monday.webp',
  './images/stage4-tuesday.webp',
  './images/stage5-wednesday.webp',
  './images/stage6-thursday.webp',
  './images/stage7-friday.webp',
  './images/stage8-leader.webp',
  './images/stage9-light.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k.startsWith('cos7k-') && k !== VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((res) => {
          if (res.ok && (url.pathname.includes('/_next/') || url.pathname.includes('/images/'))) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(request, copy));
          }
          return res;
        })
    )
  );
});
