var CACHE="onegames-v4";
var SHELL=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener("fetch",function(e){
  var req=e.request;
  if(req.method!=="GET")return;
  var url=new URL(req.url);
  var isPage=req.mode==="navigate"||(url.origin===location.origin&&(url.pathname.endsWith("/")||url.pathname.endsWith("index.html")));
  if(isPage){
    e.respondWith(fetch(req).then(function(res){
      var c=res.clone();caches.open(CACHE).then(function(cc){cc.put(req,c);});return res;
    }).catch(function(){return caches.match(req).then(function(r){return r||caches.match("./index.html");});}));
    return;
  }
  e.respondWith(caches.match(req).then(function(r){
    return r||fetch(req).then(function(res){
      if(res.ok){var c=res.clone();caches.open(CACHE).then(function(cc){cc.put(req,c);});}
      return res;
    });
  }));
});
