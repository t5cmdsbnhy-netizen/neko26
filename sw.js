const V='neko26-26',F=["./", "three.min.js", "cat3d.js", "room3d.js", "flat2d.js", "town3d.js", "manifest.json", "icon-180.png", "icon-192.png", "bgm_d1.js", "bgm_d2.js", "bgm_d3.js", "bgm_d4.js", "bgm_n1.js", "bgm_n2.js", "bgm_n3.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('neko26-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
