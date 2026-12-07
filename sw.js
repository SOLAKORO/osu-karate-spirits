const V='ks-pwa-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','icons/icon-192.png','icons/icon-512.png','assets/logo.webp']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.host);
  if(u.origin!==location.origin&&!font)return;
  if(r.mode==='navigate'||(u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname))){
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put('./',c));return x}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.open(V).then(h=>h.match(r).then(hit=>{
    const net=fetch(r).then(x=>{if(x&&(x.status===200||x.type==='opaque'))h.put(r,x.clone());return x}).catch(()=>hit);
    return hit||net})))
});
