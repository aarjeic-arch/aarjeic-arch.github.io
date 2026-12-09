/* ديوان نوما — service worker (offline cache) */
const CACHE = 'nouma-diwan-v1';
const ASSETS = [
  './', 'index.html', 'app.js',
  'assets/three.min.js', 'assets/OrbitControls.js', 'assets/orbital.js',
  'data/diwan.json', 'banner.jpg',
  'fonts/amiri.ttf', 'fonts/aref.ttf', 'fonts/reem.ttf',
  'icon.svg', 'manifest.webmanifest'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()).catch(()=>{}));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    try { const cp = resp.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } catch(x){}
    return resp;
  }).catch(() => caches.match('index.html'))));
});
