// Jaringan dulu supaya pembaruan langsung terlihat; cache hanya cadangan saat offline.
const C = 'arunika-v2';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'index.html', 'icon-192.png', 'logo.svg'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  // Firebase dan font berasal dari domain lain: biarkan lewat tanpa dicache
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const salin = r.clone(); caches.open(C).then(c => c.put(e.request, salin)); return r;
  }).catch(() => caches.match(e.request)));
});
