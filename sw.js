const C="fc7.5";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add("./")))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(e.request.mode!="navigate"||!(u.pathname.endsWith("/")||u.pathname.endsWith("index.html")))return;
e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put("./",r.clone());return r}return r.status>=500&&await caches.match("./")||r}).catch(()=>caches.match("./")))});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.openWindow("./"))});
