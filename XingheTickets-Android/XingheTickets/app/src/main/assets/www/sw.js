// 星河购票 离线缓存：首次联网打开后，App 外壳与 3D 引擎都会缓存，之后可离线使用
const VER = 'xh-tickets-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-64.png'];
const LIBS = [
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/utils/BufferGeometryUtils.js'
];
const CACHEABLE = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VER);
    await c.addAll(SHELL);
    await Promise.allSettled(LIBS.map(async u => { const r = await fetch(u, {mode: 'cors'}); if (r.ok) await c.put(u, r); }));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VER) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try { const r = await fetch(req); const c = await caches.open(VER); c.put('./index.html', r.clone()); return r; }
      catch (err) { return (await caches.match('./index.html')) || Response.error(); }
    })());
    return;
  }
  if (url.origin !== location.origin && !CACHEABLE.includes(url.hostname)) return;
  e.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try { const r = await fetch(req); if (r.ok || r.type === 'opaque') (await caches.open(VER)).put(req, r.clone()); return r; }
    catch (err) { return hit || Response.error(); }
  })());
});
