/* kentekentje: opens without internet. The app's own files come from the network when that is quick, or else
   from the copy on the phone. Requests to the RDW are never kept here: app.js decides what to show. */
const CACHE = 'kentekentje-1.6';
const FILES = ['./', 'style.css', 'figures.js', 'english.js', 'app.js', 'manifest.webmanifest', 'icon-192.png', 'apple-touch-icon.png',
  'google-sans-400.woff', 'google-sans-500.woff', 'google-sans-600.woff', 'google-sans-700.woff'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // Only this app's old copies: other apps on the same github.io address have their own.
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('kentekentje-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' ? await cache.match('./') : undefined);
    const fresh = fetch(e.request).then((res) => { if (res.ok) cache.put(e.request, res.clone()); return res; });
    if (!saved) return fresh;
    e.waitUntil(fresh.catch(() => {}));
    return Promise.race([fresh.then((res) => (res.ok ? res : saved)), new Promise((done) => setTimeout(done, 2500, saved))]).catch(() => saved);
  })());
});
