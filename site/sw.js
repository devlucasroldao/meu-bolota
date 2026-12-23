const C='bolota-25',CDN='https://cdn.jsdelivr.net/';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/estilo.css','/app.js','/logica.js','/config.js','/bicho.js','/mascote.js','/tema.js','/fonte.woff2','/lucas.webp','/ia-chatgpt.webp','/ia-claude.webp','/ia-gemini.webp','/rosto.svg','/rosto-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.url.startsWith(CDN))return e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})));
 if(u.origin!==location.origin)return;const chave=r.mode==='navigate'?'/':u.pathname;
 e.respondWith(fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(chave,z))}return y}).catch(()=>caches.match(chave).then(x=>x||Response.error())))});
self.addEventListener('push',e=>{const d=e.data?.json()||{};e.waitUntil(self.registration.showNotification(d.titulo||'Meu Bolota',{body:d.corpo||'',icon:'/rosto-192.png',tag:d.tipo||'aviso'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():self.clients.openWindow('/')))});
