// Simpan salinan halaman supaya app dibuka pantas dan masih nampak senarai lot bila tiada internet.
// Data lot sentiasa cuba diambil dari internet dahulu, jadi kemas kini terus kelihatan.
const CACHE = 'peta-lot-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
  'vendor/leaflet/leaflet.css', 'vendor/leaflet/leaflet.js', 'data/lots.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin !== location.origin) return; // imej peta satelit dan fon terus dari internet
  const key = url.pathname.endsWith('/data/lots.json') ? new Request(url.origin + url.pathname) : req;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || Response.error())));
});
