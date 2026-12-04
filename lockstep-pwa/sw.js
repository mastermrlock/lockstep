/*
 * Service worker LockStep. Trzyma w pamięci tylko pliki tej strony (ekran startowy, ikony),
 * żeby aplikacja startowała od razu i pokazała ekran „brak internetu” bez sieci.
 * Zapytania do Google (Apps Script) zawsze idą do sieci i nie są zapisywane.
 * Przy każdej zmianie plików podbij VERSION, żeby telefony pobrały nową wersję.
 */
var VERSION = 'lockstep-shell-v1';
var FILES = [
  './', 'index.html', 'shell.js', 'config.js', 'manifest.webmanifest',
  'icons/lockstep-64.png', 'icons/lockstep-180.png', 'icons/lockstep-192.png', 'icons/lockstep-512.png',
  'icons/lockstep-maskable-512.png',
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // Google: bez zmian
  // Sieć najpierw (świeża konfiguracja), pamięć gdy brak internetu.
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req, { ignoreSearch: true }).then(function (hit) {
      return hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error());
    });
  }));
});
