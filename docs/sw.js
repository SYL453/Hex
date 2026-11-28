/* Hex Service Worker — 网络优先，离线回退 */
var CACHE = 'hex-shell-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.indexOf('http') !== 0) return;
  e.respondWith(
    fetch(req).then(function (r) {
      var copy = r.clone();
      caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () {});
      return r;
    }).catch(function () {
      return caches.match(req).then(function (r) {
        return r || caches.match('index.html');
      });
    })
  );
});
