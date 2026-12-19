var CACHE="onegames-v1";
var SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  if(url.origin===location.origin){
    e.respondWith(caches.match(req).then(function(r){return r||fetch(req).then(function(res){var c=res.clone();caches.open(CACHE).then(function(cc){cc.put(req,c);});return res;});}));
  }else{
    e.respondWith(caches.match(req).then(function(r){return r||fetch(req).then(function(res){var c=res.clone();caches.open(CACHE).then(function(cc){cc.put(req,c);});return res;}).catch(function(){return r;});}));
  }
});
