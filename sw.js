/* Vokabeltrainer – Service Worker
   Seite: network-first (3,5 s Timeout), Rest: cache-first.
   Texterkennung (ocr/): eigener Cache, wird erst bei Bedarf befüllt und
   bleibt bei App-Updates erhalten (Name hängt an der Tesseract-Version). */
const CACHE = 'voc-1.1.1';
const OCR_CACHE = 'voc-ocr-tess7.0.0';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('voc-') && k !== CACHE && k !== OCR_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function timeout(ms) { return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    // Immer die Startseite ohne Query laden: geteilte Vokabeln (?text=…) gehen nicht an den Server
    const res = await Promise.race([fetch(self.registration.scope, { cache: 'no-cache' }), timeout(3500)]);
    if (res && res.ok) cache.put('index.html', res.clone());
    return res;
  } catch (err) {
    const hit = (await cache.match('index.html')) || (await cache.match('./'));
    if (hit) return hit;
    try { return await fetch(self.registration.scope); } catch (e2) { return Response.error(); }
  }
}

async function cacheFirst(req, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) { e.respondWith(networkFirst(req)); return; }
  const scope = new URL(self.registration.scope);
  const rel = url.pathname.slice(scope.pathname.length);
  e.respondWith(cacheFirst(req, rel.startsWith('ocr/') ? OCR_CACHE : CACHE));
});
