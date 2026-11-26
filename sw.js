// GymSis – service worker (funciona sin conexión). Sube el número de versión al publicar cambios.
const V = 'gymsis-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Primero lo guardado, y se actualiza en segundo plano.
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const ok = u.origin === location.origin || u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com';
  if (!ok) return;
  e.respondWith(
    caches.open(V).then(async cache => {
      const hit = await cache.match(r, { ignoreSearch: true });
      const net = fetch(r).then(res => { if (res && res.status === 200) cache.put(r, res.clone()); return res; }).catch(() => hit);
      return hit || net || (r.mode === 'navigate' ? cache.match('index.html') : undefined);
    })
  );
});
