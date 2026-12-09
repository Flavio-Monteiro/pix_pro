/* Service Worker – Pix QR
   Estratégia: cache-first do app shell (funciona 100% offline).
   Pra publicar atualização: troque a versão em CACHE. */
const CACHE = 'pixqr-v3';
const ASSETS = [
  './', 'index.html', 'manifest.json', 'lib/qrcode.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c =>
    // um arquivo com problema não derruba a instalação do SW
    Promise.all(ASSETS.map(a => c.add(a).catch(() => null)))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => {
      if (hit) {
        // atualiza em segundo plano (stale-while-revalidate)
        fetch(req).then(r => r && r.ok && caches.open(CACHE).then(c => c.put(req, r))).catch(() => {});
        return hit;
      }
      return fetch(req).then(r => {
        if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return r;
      }).catch(() => req.mode === 'navigate' ? caches.match('index.html') : Response.error());
    })
  );
});
