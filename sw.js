const V='walk-891560b096',F=["./", "house.dat", "three.module.js"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(f);return c.put(f,r)})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V&&n.startsWith('walk-')).map(n=>caches.delete(n)))).then(()=>clients.claim()).then(()=>clients.matchAll()).then(a=>a.forEach(c=>c.postMessage('saved')))));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
