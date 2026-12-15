// Ao publicar uma nova versão do index.html, aumente o número abaixo.
const P='procafe-',C=P+'campo-v16',TC=P+'tiles-v1';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))));
 self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.indexOf(P)===0&&x!==C&&x!==TC).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
 if(url.hostname==='server.arcgisonline.com'){e.respondWith(caches.open(TC).then(c=>c.match(req.url).then(r=>r||fetch(req).then(res=>{if(res.ok||res.type==='opaque')c.put(req.url,res.clone());return res}))));return}
 if(url.origin!==location.origin)return;
 const pagina=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('.html');
 if(pagina){ // com internet: sempre a versão mais nova; sem internet: a cópia guardada
  e.respondWith(fetch(new Request(req.url,{cache:'no-store'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put('./index.html',cp))}return res})
   .catch(()=>caches.match('./index.html').then(r=>r||caches.match('./'))));return}
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(req,cp))}return res})))});
