const C="dafya-mx73q2i0",F=["./","index.html","manifest.json","icon-180.png","icon-192.png","icon-512.png","fonts/nar-400.woff2","fonts/nar-600.woff2","fonts/nar-700.woff2","fonts/nar-800.woff2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put("index.html",c));return r}).catch(()=>caches.match("index.html")));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
