/* Офлайн-режим: сначала сеть (чтобы приходили обновления), без сети — из кэша */
const CACHE = 'conlearn-v22-7-1';
const FILES = ['./', 'index.html', 'persist-fix.js', 'cl-patch-colors-tables.js', 'update-fix.js', 'cl-v22.js', 'cl-fonts.js',
  'manifest.webmanifest', 'apple-touch-icon.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
