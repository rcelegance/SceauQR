/* SceauQR : garde l'application et la page de vérification pour qu'elles marchent aussi sans réseau (3.1) */
const C="sceauqr-v31";
const PAGES=["index.html","app.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(["./"].concat(PAGES.map(p=>"./"+p)))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("sceauqr-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{ const u=new URL(e.request.url); if(e.request.method!=="GET"||u.origin!==location.origin) return;
  const racine=new URL("./",location).pathname; let p=u.pathname; if(p===racine) p=racine+"index.html"; const nom=p.slice(racine.length); if(!PAGES.includes(nom)) return;
  /* réseau d'abord (toujours la dernière version), copie de secours sans réseau */
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const cp=r.clone(); caches.open(C).then(c=>c.put(racine+nom,cp)); } return r; }).catch(()=>caches.match(racine+nom))); });
