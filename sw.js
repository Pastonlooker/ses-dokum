const D="ses-dokum-57baaa41",F=["./","manifest.webmanifest","ikon-180.png","ikon-192.png","ikon-512.png"];
self.addEventListener("install",(e)=>e.waitUntil(caches.open(D).then((c)=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",(e)=>e.waitUntil(caches.keys().then((k)=>Promise.all(k.filter((x)=>x.startsWith("ses-dokum-")&&x!==D).map((x)=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",(e)=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;e.respondWith(caches.match(e.request.mode==="navigate"?"./":e.request).then((r)=>r||fetch(e.request)));});
