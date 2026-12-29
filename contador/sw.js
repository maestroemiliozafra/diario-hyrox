// Primero la red, para tener siempre la última versión; sin conexión, la copia guardada.
// Solo toca sus propias cachés: la app del club comparte dominio.
const C="contador-entrenos-v2",F=["./","archivo.woff2","ejercicios.js","manifest.webmanifest","icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("contador-entrenos-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||Response.error())))});
