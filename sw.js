// Önce ağ, olmazsa önbellek: güncellemeler hemen gelir, internetsiz de açılır.
// deniz/sw.js de bu dosyayı kullanır; yollar oradan bir üst klasöre bakar.
const KOY = self.KIM === 'deniz';
const CACHE = KOY ? 'deniz-2027' : 'guzin-2027';
const UP = KOY ? '../' : '';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'kur.webmanifest', ...['css/style.css', ...['app', 'data', 'art', 'store', 'sync', 'kim', 'dunya', 'koy', 'koy-art', 'hediye', 'yol', 'isik', 'sahne'].map((f) => `js/${f}.js`), `icons/${KOY ? 'deniz' : 'icon'}-192.png`].map((f) => UP + f)];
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
