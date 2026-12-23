/* Full precache for project pages, CSS, JS, icons and product images. */
const CACHE_NAME='ryadom-market-pwa-v1';
const APP_SHELL=[
  "./",
  "./index.html",
  "./catalog.html",
  "./product.html",
  "./cart.html",
  "./checkout.html",
  "./coming-soon.html",
  "./contacts.html",
  "./team.html",
  "./manifest.webmanifest",
  "./assets/css/styles.css",
  "./assets/js/app.js",
  "./assets/icons/icon-192.svg",
  "./assets/icons/icon-512.svg",
  "./assets/images/milk.svg",
  "./assets/images/bread.svg",
  "./assets/images/apple.svg",
  "./assets/images/coffee.svg",
  "./assets/images/soap.svg",
  "./assets/images/detergent.svg",
  "./assets/images/headphones.svg",
  "./assets/images/cream.svg"
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('ryadom-market-pwa-')&&key!==CACHE_NAME).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET')return;const url=new URL(request.url);if(url.origin!==self.location.origin)return;if(request.mode==='navigate'){event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));return response}).catch(()=>caches.match(request,{ignoreSearch:true}).then(hit=>hit||caches.match('./index.html'))));return;}event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response&&response.status===200){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;})));});
