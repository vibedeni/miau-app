// Service Worker — Miau App
// Permite funcționarea offline după prima încărcare

const CACHE_NAME = 'miau-v1.27';
const FILES = [
  './index.html',
  './style.css',
  './app.js',
  './sw-register.js',
  './manifest.json',
  './icon.svg',
  './icon-180.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(cached =>
      cached || fetch(e.request).catch(err => {
        // Fără internet: deschiderea aplicației (ex. „/” de pe iPhone) primește pagina salvată
        if (e.request.mode === 'navigate') return caches.match('./index.html');
        throw err;
      })
    )
  );
});
