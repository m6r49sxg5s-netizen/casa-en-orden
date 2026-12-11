// Casa en Orden · service worker: recibe los avisos y pone el número en el ícono.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));

self.addEventListener("push",e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch(x){}
  const n=Number.isFinite(d.n)?d.n:0;
  const badge=()=>{try{const p=n>0?self.navigator.setAppBadge(n):self.navigator.clearAppBadge();return p&&p.catch?p.catch(()=>{}):p}catch(x){}};
  // iOS exige mostrar siempre una notificación cuando llega un push
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title||"Casa en Orden",{
      body:d.body||"",tag:d.tag||"casa-en-orden",icon:"apple-touch-icon.png",data:{url:d.url||"./"}
    }),
    badge()
  ]));
});

self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const url=(e.notification.data&&e.notification.data.url)||"./";
  e.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(ls=>{
    for(const c of ls){if("focus" in c)return c.focus()}
    return self.clients.openWindow(url);
  }));
});
