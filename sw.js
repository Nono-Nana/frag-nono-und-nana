/* Network first, so updates arrive at once; the saved copy is only for bad reception. */
const CACHE = 'nono-nana-v17';
const FILES = ['./', 'index.html', 'app.js', 'errors.js', 'config.js', 'style.css', 'icon.png',
  'icon-192.png', 'icon-512.png', 'manifest.webmanifest',
  'leather-nono.jpg', 'leather-nana.jpg',
  'leather-c1.jpg', 'leather-c2.jpg', 'leather-c3.jpg', 'leather-c4.jpg', 'leather-c5.jpg', 'leather-c6.jpg', 'leather-c7.jpg', 'paper.jpg', 'wood.jpg',
  'spine-nono.jpg', 'spine-nana.jpg', 'spine-c1.jpg', 'spine-c2.jpg', 'spine-c3.jpg', 'spine-c4.jpg', 'spine-c5.jpg', 'spine-c6.jpg', 'spine-c7.jpg', 'marble.jpg', 'title.woff2']
  .map(f => new URL(f, self.location).href);
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.method !== 'GET' || !FILES.includes(url)) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url, copy)); }
    return res;
  }).catch(() => caches.match(url)));
});
