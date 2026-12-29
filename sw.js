const C='ahwa-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png']))));
self.addEventListener('fetch',e=>e.request.url.startsWith(self.location.origin)&&e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));
