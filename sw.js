const V='comissionamento-1797277800';
const CORE=["./", "OrceHVAC_Prototipo_v1.html", "bc-500.woff2", "bc-600.woff2", "bc-700.woff2", "bw-400.woff2", "bw-500.woff2", "bw-600.woff2", "bw-700.woff2", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "municipios-ibge.js", "orcehvac-backup.js", "orcehvac-base.js", "orcehvac-conferencia.css", "orcehvac-conferencia.js", "orcehvac-desktop-ui.js", "orcehvac-modals.js", "orcehvac-organization.js", "orcehvac-storage.js", "orcehvac-tema.css", "orcehvac-visual.css", "orcehvac.css", "orcehvac.js", "pwa.js", "state-schema.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{
  const hit=await c.match(q,{ignoreSearch:true});
  const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r&&r.ok)c.put(q,r.clone());return r}).catch(()=>null);
  const lim=new Promise(r=>setTimeout(()=>r(null),hit?4000:20000));
  const r=await Promise.race([net,lim]);
  if(r)return r;
  if(hit){e.waitUntil(net);return hit}
  return (await net)||Response.error()}))});
