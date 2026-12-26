self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open('fc1').then(c=>c.put(r,y));return x}).catch(()=>caches.match(r)))});
