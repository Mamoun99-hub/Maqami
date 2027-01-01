const V="maqami-v37",SHELL=["./","index.html","clips.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","a01.mp3","a02.mp3","a03.mp3","a04.mp3","a05.mp3","a06.mp3","a07.mp3","a08.mp3","a09.mp3","a10.mp3","a11.mp3","a12.mp3","a13.mp3","a14.mp3","a15.mp3","a16.mp3","a17.mp3","a18.mp3","a19.mp3","a20.mp3","a21.mp3","a22.mp3","a23.mp3","a24.mp3","a26.mp3","a27.mp3","a28.mp3","a29.mp3","a31.mp3","a33.mp3","a34.mp3","a36.mp3","a37.mp3","a40.mp3","a41.mp3","a42.mp3","a43.mp3","a45.mp3","a46.mp3","a47.mp3","a48.mp3","a49.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
async function rangeRes(req,res){const buf=await res.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(req.headers.get("range")),s=+m[1],e=m[2]?+m[2]:buf.byteLength-1;
 return new Response(buf.slice(s,e+1),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Range":"bytes "+s+"-"+e+"/"+buf.byteLength,"Content-Length":String(e-s+1)}})}
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(async hit=>{
  if(hit)return r.headers.get("range")?rangeRes(r,hit):hit;
  const res=await fetch(r);if(res&&res.ok&&res.status===200&&/\/c_[^\/]+$/.test(new URL(r.url).pathname)){try{const c=await caches.open(V);c.put(r,res.clone())}catch(e){}}return res}))});
