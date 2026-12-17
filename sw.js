const key='tokriq-REVISION'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./bundle.js','./style.css','./logo.svg','./pizza.jpg','./app.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tokriq-')&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope)||e.request.url.includes('/api/'))return
 e.respondWith(caches.open(key).then(async c=>{
  try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
  catch{return (await c.match(e.request))||Response.error()}
 }))
})
