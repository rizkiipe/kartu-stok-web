// Ambil versi terbaru dari internet; kalau offline pakai simpanan di HP
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open('app').then(async c => {
    try {
      const n = await fetch(r.url, {cache: 'no-cache'});
      if (n.ok) await c.put(r.url, n.clone());
      return n;
    } catch (x) { return (await c.match(r.url)) || Response.error(); }
  }));
});
// simpan halaman utama saat pertama dipasang
self.addEventListener('install', e => e.waitUntil(caches.open('app').then(c => c.add('./'))));
