/* SceauQR : garde la page de vérification pour qu'elle marche aussi sans réseau */
const C="sceauqr-verif-v1";
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html"])).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sceauqr-verif-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin) return;
  const p=u.pathname, racine=new URL("./",location).pathname; if(p!==racine&&p!==racine+"index.html") return;
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const cp=r.clone(); caches.open(C).then(c=>c.put(racine+"index.html",cp)); } return r; }).catch(()=>caches.match(racine+"index.html"))); });
