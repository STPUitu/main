const CACHE_PREFIX = 'stpu-main-cache-';
const CACHE_NAME = CACHE_PREFIX + 'v6';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './tema.css',
  './manifest.json',
  './privasi.html',
  './assets/s_1-Jata-KPKM.png',
  './assets/s_2-Logo-DVS.png',
  './assets/s_3-Logo-TVET-Malaysia.png',
  './assets/s_4-Malaysia-Madani.png',
  './icon-192.png',
  './icon-512.png',
];
const SHELL_URLS = new Set(ASSETS_TO_CACHE.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  if (!SHELL_URLS.has(url.href)) return;

  const offline = () => caches.open(CACHE_NAME).then(cache => cache.match(url.href));
  if (event.request.mode === 'navigate' || url.pathname.endsWith('.css')) { // HTML dan CSS mesti sepadan
    event.respondWith(fetch(event.request).catch(offline));
  } else {
    event.respondWith(offline().then(response => response || fetch(event.request)));
  }
});
