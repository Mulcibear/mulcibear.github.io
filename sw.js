// Keeps the app's own files on the device, so it opens without a connection. Your data never passes through here.
const CACHE = 'finances-c2f77410c249', FILES = ["/assets/CacheKeys-MuLEpu50.js","/assets/dist-D8bTkSHn.js","/assets/index--dnMHHh1.css","/assets/index-CkMpllV5.js","/assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","/assets/inter-latin-wght-normal-B-_oQOMI.woff2","/assets/modulepreload-polyfill-BonPLR5H.js","/assets/signin-BR-PNlGO.js","/icon-180.png","/icon-192.png","/icon-512-maskable.png","/icon-512.png","/","/manifest.webmanifest"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('finances-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/signin')) return;
  if (e.request.mode === 'navigate') {
    // the newest version when there is a connection, the kept one when there isn't
    e.respondWith(fetch(e.request).then((r) => (r.ok || r.type === 'opaqueredirect' ? r : caches.match('/').then((kept) => kept || r)), () => caches.match('/')));
    return;
  }
  e.respondWith(caches.match(u.pathname).then((hit) => hit || fetch(e.request)));
});
