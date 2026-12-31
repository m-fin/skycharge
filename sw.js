// Offline support. Network first, with the saved copy as a fallback.
const CACHE = "skycharge-v1";
const PREFIX = "skycharge-";
const PRECACHE = [
  "./",
  "./index.html",
  "./src/main.mjs",
  "./audio/sfx.js",
  "./src/cabin.mjs",
  "./src/coins.mjs",
  "./src/fx.mjs",
  "./src/input.mjs",
  "./src/interiors.mjs",
  "./src/kit.mjs",
  "./src/life/animals.mjs",
  "./src/life/index.mjs",
  "./src/life/layout.mjs",
  "./src/life/lifekit.mjs",
  "./src/life/people.mjs",
  "./src/life/sea.mjs",
  "./src/life/settlements.mjs",
  "./src/life/sounds.mjs",
  "./src/life/terrain-query.mjs",
  "./src/life/traffic.mjs",
  "./src/lifecycle.mjs",
  "./src/missions.mjs",
  "./src/platform.mjs",
  "./src/progress.mjs",
  "./src/vehicles.mjs",
  "./src/weather.mjs",
  "./src/world.mjs",
  "./vendor/three.core.js",
  "./vendor/three.module.js",
  "./audio/music/out/cabin_chill_loop.mp3",
  "./audio/music/out/flight_theme_loop.mp3",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE.map(p => new Request(p, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(scope.pathname) || req.headers.has('range')) return;
  const plain = new URL(url.pathname, url.origin).href;
  const known = PRECACHE.some(p => new URL(p, scope).href === plain);
  if (!known) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok && res.status === 200) {
        const copy = res.clone();
        e.waitUntil(c.put(plain, copy));
        return res;
      }
      if (res.status >= 500) {
        const hit = await c.match(plain);
        if (hit) return hit;
      }
      return res;
    } catch (err) {
      const hit = await c.match(plain);
      return hit || Response.error();
    }
  })());
});
