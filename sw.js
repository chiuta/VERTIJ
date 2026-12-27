// VERTIJ: păstrează pagina și jocul pentru folosire fără rețea. Rețeaua întâi, copia locală când rețeaua lipsește.
// Sufixul .u din cheia de cache acoperă ambele pagini (index.html + vertij.html); îl scrie src/build.py.
var C='vertij-1.2.0.u36589d46',F=['./','index.html','vertij.html','manifest.webmanifest','assets/icon.svg','assets/apollonian.jpg','assets/shots/ro/joc.jpg','assets/hipercub.jpg','assets/shots/ro/trepte.jpg'];
/*fff-upd*/self.addEventListener('message',function(e){if(e.data&&(e.data==='SKIP_WAITING'||e.data.type==='SKIP_WAITING'))self.skipWaiting();});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method==='GET'&&u.origin===self.location.origin&&u.pathname.endsWith('/version.json')){e.stopImmediatePropagation();e.respondWith(fetch(e.request,{cache:'no-store'}));}});
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F.map(function(u){return new Request(u,{cache:'reload'})}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('vertij-')===0&&n!==C;}).map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){if(r.ok&&new URL(e.request.url).origin===location.origin){var k=r.clone();caches.open(C).then(function(c){c.put(e.request,k);});}return r;}).catch(function(){return caches.match(e.request,{ignoreSearch:true});}));});
