// HÜTTL des Monats – Service Worker: immer aktuell aus dem Netz, offline die letzte Version
const C = 'hdm-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((a) => { const k = a.clone(); caches.open(C).then((c) => c.put(r, k)); return a; }).catch(() => caches.match(r)));
});
