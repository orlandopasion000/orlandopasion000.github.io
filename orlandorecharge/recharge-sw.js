/* OrlandoRecharge · Offline-First Service Worker (PWA Ready) */
var CACHE_NAME = 'recharge-v109';
var AUDIO_CACHE = 'recharge-audio-v1';
var ASSETS = [
  './',
  './index.html',
  './orlandorecharge-manifest.webmanifest',
  './assets/recharge-icon-192.png',
  './assets/recharge-icon-512.png',
  './assets/recharge-icon-maskable.png',
  './assets/recharge-apple-touch.png',
  './assets/app-icon.ico',
  './assets/sphere-3d-meteor.webp?v=412',
  './assets/sphere-3d-meteor-core.webp?v=412',
  './assets/sphere-3d-molten.webp?v=412',
  './assets/sphere-3d-orb.webp?v=412',
  './assets/sphere-3d-dynamo.webp?v=412',
  './assets/sphere-3d-helix.webp?v=412',
  './assets/sphere-3d-helix-core.webp?v=412',
  './assets/sphere-3d-comet.webp?v=412',
  './assets/vfx-macro-blue-dynamo.webp',
  './assets/vfx-macro-molten-meteor.webp',
  './assets/vfx-macro-spiral-helix.webp',
  './assets/vfx-macro-violet-comet.webp',
  './assets/vfx-macro-orbital-meteor.webp',
  './assets/vfx-macro-prism-helix.webp',
  './assets/seasonal-snow.js?v=seasonal2026',
  './favicon.ico'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        ASSETS.map(function (url) {
          return cache.add(url).catch(function () {});
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) {
          return k !== CACHE_NAME && k !== AUDIO_CACHE && (k.indexOf('orlandorecharge-') === 0 || k.indexOf('recharge-') === 0);
        }).map(function (k) { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  var url = event.request.url || '';

  // 1. Never intercept non-HTTP schemes, third-party YouTube/Google video embeds, or Range requests
  if (!url.startsWith('http://') && !url.startsWith('https://')) return;
  if (url.indexOf('youtube.com') !== -1 || url.indexOf('youtube-nocookie.com') !== -1 || url.indexOf('ytimg.com') !== -1 || url.indexOf('googlevideo.com') !== -1) {
    return;
  }
  if (event.request.headers.get('range')) {
    return;
  }

  // 2. Full MP3 clip requests: Cache-First in persistent AUDIO_CACHE for instant zero-delay playback
  if (url.indexOf('.mp3') !== -1) {
    event.respondWith(
      caches.open(AUDIO_CACHE).then(function (cache) {
        return cache.match(event.request).then(function (cached) {
          if (cached) return cached;
          return fetch(event.request).then(function (res) {
            if (res && res.ok && res.status === 200 && res.type !== 'opaque') {
              cache.put(event.request, res.clone()).catch(function () {});
            }
            return res;
          });
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(function (res) {
        if (!res || !res.ok || res.status !== 200 || res.type === 'opaque') {
          return res;
        }
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy).catch(function () {});
        }).catch(function () {});
        return res;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});

self.addEventListener('notificationclick', function (e) {
  var action = e.action || 'open';
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      var client = list.find(function (c) {
        return c.url.indexOf('orlandorecharge') !== -1 || c.url.indexOf('recharge-clean') !== -1;
      });
      if (client) {
        client.postMessage({ type: 'alarm-action', action: action, tag: e.notification.tag });
        return client.focus();
      }
      return self.clients.openWindow('https://orlandopasion000.github.io/orlandorecharge/');
    })
  );
});
