// Fresh from the network when there is one, the saved copy when there isn't, so rules never go stale silently.
const CACHE = 'milega-2';
const FILES = ['./', 'index.html', 'app.js', 'data.js', 'turned.js', 'icon.svg', 'manifest.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(fetch(e.request).then(reply => {
    if (reply.ok) { const copy = reply.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return reply;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
 