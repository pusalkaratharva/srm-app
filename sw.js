// Simple cache-first service worker for SRM PWA
const CACHE_NAME = 'srm-cache-v3';
const PRECACHE_URLS = [
  'index.html',
  'landing.html',
  'submit-request.html',
  'category.html',
  'address-update.html',
  'track-requests.html',
  'css/style.css',
  'js/app.js',
  'js/track-requests.js'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  // Only handle GET requests for same-origin resources
  if (event.request.method !== 'GET') return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  // Do NOT cache manifest or icons - always fetch fresh
  if (requestUrl.pathname.includes('manifest.json') || 
      requestUrl.pathname.includes('assets/icons/')) {
    return event.respondWith(fetch(event.request));
  }

  // Cache-first strategy for app resources
  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then(networkResponse => {
        // Only cache successful, basic responses
        if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
          return networkResponse;
        }
        const responseClone = networkResponse.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseClone));
        return networkResponse;
      }).catch(() => {
        // If offline and not in cache, just fail silently (do not interfere)
        return cachedResponse;
      });
    })
  );
});
