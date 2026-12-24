/* Sempre tenta a versão nova; sem internet (ou lenta demais), usa a cópia guardada. */
const C='natal-guilherme';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
  e.respondWith((async()=>{const c=await caches.open(C),velha=await c.match('./');
    const rede=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});
    if(!velha)return rede;
    return Promise.race([rede.catch(()=>velha),new Promise(ok=>setTimeout(()=>ok(velha),5000))])})())});
