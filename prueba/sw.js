// StockVision: guarda la app para que abra rápido; los datos siempre se piden en línea.
var CACHE='stockvision-prueba-v3';
var ARCHIVOS=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/escudo.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ARCHIVOS);}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==CACHE;}).map(function(n){return caches.delete(n);}));}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  var r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(function(resp){var copia=resp.clone();caches.open(CACHE).then(function(c){c.put(r,copia);});return resp;}).catch(function(){return caches.match(r).then(function(x){return x||caches.match('index.html');});}));
});
