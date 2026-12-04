/* OrlandoVault · Offline-First Jarvis Security Service Worker */
var CACHE_NAME = 'vault-jarvis-v90';
var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './favicon.ico',
  './css/vault-core.css',
  './css/vault-pro.css',
  './js/totp-watchtower.js',
  './js/cloud-telemetry.js',
  './js/autofill-bridge.js',
  './js/vault-faceid.js',
  './js/vault-templates.js',
  './assets/lock-wallpaper-4k.jpg',
  './assets/lock-wallpaper-desktop-4k.jpg',
  './assets/vault-icon-192.png',
  './assets/vault-icon-512.png',
  './assets/vault-icon-maskable.png',
  './assets/app-icon.ico',
  './assets/qrcode.min.js',
  './assets/vault-icon-128.png',
  './assets/relative-time.js',
  './assets/seasonal-snow.js?v=seasonal2026'
];

self.addEventListener('install', function(e) {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ASSETS).catch(function() {});
    })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.map(function(k) {
          if (k.indexOf('vault-') === 0 && k !== CACHE_NAME) {
            return caches.delete(k);
          }
        })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  var url = e.request.url || '';
  if (!url.startsWith(self.location.origin)) return;
  if (url.indexOf('firestore.googleapis.com') !== -1 || url.indexOf('docs.google.com') !== -1 || url.indexOf('ntfy.sh') !== -1) return;

  // HTML, JS & CSS requests: Network-First so app updates take effect on very first reload online
  // Automatically falls back to offline cache if network is unavailable.
  var isHtml = e.request.mode === 'navigate' ||
               url.endsWith('/') ||
               url.endsWith('/index.html') ||
               (e.request.headers.get('accept') && e.request.headers.get('accept').indexOf('text/html') !== -1);
  var isCodeAsset = /\.(js|css)(\?|$)/i.test(url);

  if (isHtml || isCodeAsset) {
    e.respondWith(
      fetch(e.request).then(function(networkResponse) {
        if (networkResponse && networkResponse.status === 200) {
          var copy = networkResponse.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(e.request, copy).catch(function() {});
          });
        }
        return networkResponse;
      }).catch(function() {
        return caches.match(e.request).then(function(r) {
          if (r) return r;
          return isHtml ? caches.match('./index.html') : caches.match(e.request, { ignoreSearch: true });
        });
      })
    );
    return;
  }

  // Stale-While-Revalidate for static sub-assets (icons, scripts, styles): Instant 0ms load, revalidate in background
  e.respondWith(
    caches.match(e.request).then(function(cachedResponse) {
      var matchPromise = cachedResponse
        ? Promise.resolve(cachedResponse)
        : caches.match(e.request, { ignoreSearch: true });
      return matchPromise.then(function(hit) {
        var networkFetch = fetch(e.request).then(function(networkResponse) {
          if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
            var responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then(function(cache) {
              cache.put(e.request, responseToCache).catch(function() {});
            });
          }
          return networkResponse;
        }).catch(function() {});

        return hit || networkFetch;
      });
    })
  );
});
