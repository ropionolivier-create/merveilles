/* Service worker : ressources statiques seulement, aucun historique en cache. */
"use strict";
const VERSION="2.9-22f301bf0933";
const SCOPE=new URL(self.registration.scope);
const PREFIX="merveilles-pwa:"+SCOPE.pathname+":";
const CACHE=PREFIX+VERSION;
const ENGINE_CACHE="merveilles-wllama-2.3.7:"+SCOPE.pathname;
const FILES=["index.html","manifest.webmanifest","pwa.js","icons/icon-192-v25.png","icons/icon-512-v25.png","icons/icon-maskable-512-v25.png"];
const URLS=FILES.map(file=>new URL(file,SCOPE).href);
const INDEX=URLS[0];
self.addEventListener("install",event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(URLS.map(url=>new Request(url,{cache:"reload",credentials:"same-origin"})));
 })());
});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)));
  await self.clients.claim();
 })());
});
self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")event.waitUntil(self.skipWaiting())});
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET")return;
 const url=new URL(req.url);
 // Les fichiers du moteur, version épinglée, peuvent être réutilisés hors connexion.
 if(url.origin==="https://cdn.jsdelivr.net"&&decodeURIComponent(url.pathname).startsWith("/npm/@wllama/wllama@2.3.7/esm/")){
   event.respondWith((async()=>{const cache=await caches.open(ENGINE_CACHE),saved=await cache.match(req);if(saved)return saved;const res=await fetch(req);if(res.ok)try{await cache.put(req,res.clone())}catch(e){}return res})());return;
 }
 if(url.origin!==SCOPE.origin||!url.pathname.startsWith(SCOPE.pathname))return;
 // Ignorer API, vidéos de caméra, requêtes de l'utilisateur et autres dépôts.
 const key=new URL(url.pathname,url.origin).href;
 const nav=req.mode==="navigate";
 const lookup=nav&&(url.pathname===SCOPE.pathname||key===INDEX)?INDEX:URLS.includes(key)?key:null;
 if(!lookup)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE),saved=await cache.match(lookup);
  if(saved)return saved;
  try{return await fetch(req)}catch(e){if(nav)return new Response("Merveilles : reconnecte-toi une première fois pour télécharger les ressources.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});throw e}
 })());
});
