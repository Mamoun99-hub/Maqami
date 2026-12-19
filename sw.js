const V="maqami-v2",SHELL=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function rangeRes(req,res){const buf=await res.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(req.headers.get("range")),s=+m[1],e=m[2]?+m[2]:buf.byteLength-1;
 return new Response(buf.slice(s,e+1),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Range":"bytes "+s+"-"+e+"/"+buf.byteLength,"Content-Length":String(e-s+1)}})}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(async hit=>{
  if(hit)return r.headers.get("range")?rangeRes(r,hit):hit;
  return fetch(r)}))});
