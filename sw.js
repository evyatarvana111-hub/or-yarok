// אור ירוק – עבודה גם בלי אינטרנט
const V='oryarok-v3';
const CORE=['./','index.html','data.json','logo.webp','icon-192.png','apple-touch-icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin)return;
  const fresh=r.mode==='navigate'||/\/(index\.html|data\.json)?$/.test(u.pathname)||u.pathname.endsWith('data.json');
  if(fresh){ // רשת קודם, כדי שעדכונים יגיעו; בלי רשת – מהמטמון
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else{ // תמונות ותמרורים – מהמטמון קודם
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));
  }
});
