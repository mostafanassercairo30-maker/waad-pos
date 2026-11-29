const CACHE = 'kp-mx1vb5z9';
const FILES = [
 "./",
 "./assets/index-DBTRrC4T.css",
 "./assets/index-DTm3OqZP.js",
 "./assets/logo-CaGLgG28.jpg",
 "./assets/logo-cream-DBUYP7oe.png",
 "./assets/logo-ink-DnIbnLK2.png",
 "./assets/logo-print-Dm4TRl6v.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png",
 "./index.html",
 "./manifest.webmanifest"
];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return res; }).catch(() => caches.match('./index.html'))));
});
