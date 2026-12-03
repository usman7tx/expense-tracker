// Service worker: keeps the app files on the device so the app opens without internet.
// Google Sheets/Drive API calls are never cached; they go straight to the network.
const CACHE = 'expense-tracker-v1';
const SHELL = [
  './', './index.html', './config.js', './manifest.json',
  './icon-32.png', './icon-180.png', './icon-192.png', './icon-512.png', './icon.ico'
];
const GSI_URL = 'https://accounts.google.com/gsi/client';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;

  if (own) {
    // Own files: try the network first (so updates arrive), fall back to the saved copy offline.
    e.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) caches.open(CACHE).then(c => c.put(req, res.clone()));
          return res;
        })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  if (req.url === GSI_URL) {
    // Google sign-in script: use the saved copy when there is one.
    e.respondWith(
      caches.match(req).then(r => r || fetch(req).then(res => {
        caches.open(CACHE).then(c => c.put(req, res.clone()));
        return res;
      }))
    );
  }
  // Everything else (Google APIs) is not handled here.
});
