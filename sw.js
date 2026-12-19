/* SelfPoolTracker Service Worker — App-Shell offline-faehig machen.
   Strategie:
   - navigation (index.html): network-first mit Cache-Fallback -> aktuelle
     Version bekommt der Nutzer, offline wird die letzte gecachte ausgeliefert.
   - assets (Fonts/Icons/legal.js): cache-first -> schnell + offline verfuegbar.
   - Alles andere (externe Links etc.): nicht anfassen. */
const CACHE = 'selfpool-v1';
const SHELL = [
  './',
  './index.html',
  './legal.js',
  './site.webmanifest',
  './assets/Exo2-300.ttf',
  './assets/Exo2-400.ttf',
  './assets/Exo2-600.ttf',
  './assets/Exo2-700.ttf',
  './assets/IBM_Plex_Mono-400.ttf',
  './assets/IBM_Plex_Mono-500.ttf',
  './assets/icon-16.png',
  './assets/icon-32.png',
  './assets/icon-180.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './Orbitron.ttf',
  './logo/shield.png',
  './favicon.ico'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Alte Caches wegraeumen, damit Nutzer nicht auf altem Shell haengen bleiben
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // nur eigene Origin

  // Navigation: network-first, offline Fallback auf gecachte index.html
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Assets: cache-first
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});