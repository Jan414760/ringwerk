const CACHE = 'ringwerk-ff27e9f2146f';
const FILES = ["apple-touch-icon.png","assets/alive.worker-CzOwPGUq.js","assets/index-D739h5ds.js","assets/index-y8XdtaMk.css","icon-192.png","icon-512.png","icon-maskable.png","icon.svg","./","manifest.webmanifest"];
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('ringwerk-') && k !== CACHE) await caches.delete(k);
  await clients.claim();
})()));
addEventListener('message', (e) => { if (e.data === 'jetzt') skipWaiting(); });
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true, ignoreVary: true });
    return hit ?? fetch(e.request);
  })());
});
