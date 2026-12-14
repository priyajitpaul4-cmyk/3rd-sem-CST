/* 3rdSem Nexus root app worker; historic cache namespace retained for compatibility. */
const APP_BASE = new URL('./', self.location.href).pathname;
const CACHE_PREFIX = 'polycst-root-';
const LEGACY_CACHE_NAME = 'polycst-v1';
const CACHE_NAME = CACHE_PREFIX + 'v3';
const APP_ASSETS = [
  './', './index.html', './css/styles.css', './css/design-system.css', './css/nexus-upgrade.css', './js/app.js', './js/assistant.js',
  './data/syllabus.js', './data/cst201.js', './data/cst203.js', './data/cst205.js',
  './data/cst207.js', './data/cst209.js', './data/pyq.js', './data/quiz.js',
  './manifest.json', './assets/3sn-icon.svg', './assets/polycst-icon.svg', './assets/icon-192.png', './assets/icon-512.png', './assets/maskable-512.png', './assets/apple-touch-icon.png'
];
const inScope = url => url.origin === self.location.origin && url.pathname.startsWith(APP_BASE);
const isSiblingApp = url => url.pathname === APP_BASE + 'polycst' || url.pathname.startsWith(APP_BASE + 'polycst/');

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_ASSETS.map(async path => {
      const request = new Request(new URL(path, self.registration.scope), { cache: 'reload' });
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque') await cache.put(request, response);
      } catch (_) { /* A partial precache is safer than preventing worker installation. */ }
    }));
  })());
});

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => (key.startsWith(CACHE_PREFIX) || key === LEGACY_CACHE_NAME) && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (!inScope(url) || isSiblingApp(url)) return;
  if (url.pathname === new URL(self.registration.scope).pathname + 'sw.js') return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok && response.type !== 'opaque') {
          const cache = await caches.open(CACHE_NAME);
          const index = new URL('./index.html', self.registration.scope);
          if (url.pathname === index.pathname) await cache.put(index.href, response.clone());
          return response;
        }
      } catch (_) { /* Offline navigation uses only this app's cached shell. */ }
      const cache = await caches.open(CACHE_NAME);
      return (await cache.match(new URL('./index.html', self.registration.scope).href)) || Response.error();
    })());
    return;
  }

  // Assets are served from this app's cache, or fetched without substituting HTML.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque' && response.url && inScope(new URL(response.url))) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return Response.error();
    }
  })());
});
