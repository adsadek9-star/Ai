/* Senny AI v10. Cache only this app shell and its own static helper libraries. Never cache API calls. */
const CACHE='senny-ai-v11-1-shell';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='CACHE_PAGE'){const u=new URL(e.data.url);if(u.origin===self.location.origin)e.waitUntil(caches.open(CACHE).then(c=>c.add(new Request(u.href,{cache:'reload'}))));}});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||new Response('Open this app online once before using it offline.',{status:503,headers:{'Content-Type':'text/plain'}}))));}});
