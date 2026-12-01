'use strict';
const CACHE='symbiosis-v0.6',ASSETS=['./index.html','./living.js','./score.js','./vendor/alea.js','./vendor/alea.LICENSE'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('symbiosis-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;const scope=new URL(self.registration.scope);if(!u.pathname.startsWith(scope.pathname))return;if(req.mode==='navigate'){event.respondWith(fetch(req).catch(()=>caches.match(new URL('index.html',scope).href)));return}if(!ASSETS.some(path=>new URL(path,scope).href===u.href))return;event.respondWith(caches.match(req).then(hit=>hit||fetch(req)))});
