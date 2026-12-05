/* GRU · service worker: rende il gioco installabile e giocabile offline */
const CACHE = 'gru-v4';
const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './fonts/saira-condensed-400.woff2',
  './fonts/saira-condensed-500.woff2',
  './fonts/saira-condensed-600.woff2',
  './fonts/saira-condensed-700.woff2',
  './fonts/saira-condensed-800.woff2',
  './fonts/saira-semi-condensed-400.woff2',
  './fonts/saira-semi-condensed-500.woff2',
  './fonts/saira-semi-condensed-600.woff2',
  './fonts/saira-stencil-one-400.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // pagina: prima la rete (per ricevere gli aggiornamenti), poi la cache
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // risorse statiche: prima la cache
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
