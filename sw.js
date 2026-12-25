// Önce ağ, olmazsa önbellek: güncellemeler hemen gelir, internetsiz de açılır.
const CACHE = 'guzin-2027';
const FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/data.js', 'js/art.js', 'js/store.js', 'js/sync.js', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) {
        const copy = r.clone();
        e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, copy)));
      }
      return r;
    }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()),
  );
});
