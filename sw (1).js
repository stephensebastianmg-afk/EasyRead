const C="easyread-v3";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const rq=e.request;
  if(rq.method!=="GET")return;
  if(rq.mode==="navigate"){
    e.respondWith(fetch(rq).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(rq,cp));return r}).catch(()=>caches.match(rq).then(h=>h||caches.match("./index.html"))));
    return;
  }
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(rq);
    const net=fetch(rq).then(r=>{if(r&&(r.status===200||r.type==="opaque"))c.put(rq,r.clone());return r}).catch(()=>hit);
    return hit||net;
  }));
});
