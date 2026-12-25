// Cache malin (revue du 2026-12-19) :
// - fichiers versionnés (?v=N) : cache d'abord (une nouvelle version change l'adresse) ;
// - images : cache à part, gardé d'une version à l'autre (voir IMG) ;
// - moteurs Python/SQL (cdn.jsdelivr.net, adresses versionnées) : cache permanent, gardé d'une version à l'autre ;
// - polices : cache, rafraîchi en arrière-plan ;
// - page et données (.json) : réseau d'abord, cache en secours hors ligne.
// Au premier lancement d'une version, l'appli et tous ses scripts sont mis en cache (hors ligne complet).
const CACHE = "joao-v114";
const ENGINES = "joao-engines-1", FONTS = "joao-fonts-1";
/* Images : cache à part (IMG), gardé d'une version à l'autre. Une fois par version, on compare juste la taille
   en ligne (HEAD, quelques octets) : l'image n'est retéléchargée que si elle a vraiment changé.
   Les 3 applis partagent la même adresse (github.io) : on ne touche JAMAIS aux caches des autres (préfixe). */
const IMG='joao-img-1',isImg=p=>/\.(webp|png|jpe?g|svg)$/i.test(p);
let chain=Promise.resolve();
async function keepImages(){try{const to=await caches.open(IMG);for(const k of await caches.keys()){if(!k.startsWith('joao-')||k===IMG)continue;const c=await caches.open(k);
  for(const q of await c.keys()){const u=new URL(q.url);if(u.origin!==location.origin||!isImg(u.pathname))continue;if(!(await to.match(u.pathname))){const r=await c.match(q);if(r)await to.put(u.pathname,r)}}}}catch(e){}}
async function checkImage(path){const c=await caches.open(CACHE),mark=path+'?vu';if(await c.match(mark))return;
  const h=await fetch(path,{method:'HEAD',cache:'no-store'});if(!h.ok)return;const im=await caches.open(IMG),old=await im.match(path),n=h.headers.get('content-length');
  if(!old||!n||n!==old.headers.get('content-length')){const r=await fetch(path,{cache:'reload'});if(!r.ok)return;await im.put(path,r)}
  await c.put(mark,new Response(''))}
async function image(e){const path=new URL(e.request.url).pathname,im=await caches.open(IMG),m=await im.match(path);
  if(m){chain=chain.then(()=>checkImage(path)).catch(()=>{});return m}
  const r=await fetch(e.request);if(r.ok&&r.type==='basic'){im.put(path,r.clone()).catch(()=>{});caches.open(CACHE).then(c=>c.put(path+'?vu',new Response(''))).catch(()=>{})}return r}
const serveImage=e=>{const p=image(e);e.respondWith(p);e.waitUntil(p.then(()=>chain).catch(()=>{}))};
self.addEventListener("install", e => e.waitUntil((async () => {
  try {
    const c = await caches.open(CACHE), r = await fetch("./index.html", { cache: "no-cache" });
    const html = await r.clone().text();
    await c.put("./index.html", r);
    const list = [...new Set([...html.matchAll(/(?:src|href)="([^"]+\?v=\d+)"/g)].map(m => m[1]))];
    await Promise.all(list.map(u => c.add(u).catch(() => {})));
  } catch (err) {}
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(
  keepImages().then(() => caches.keys()).then(ks => Promise.all(ks.filter(k => k.startsWith("joao-") && k !== IMG && k !== CACHE && k !== ENGINES && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
const store = (name, req, r) => { if (r && (r.ok || r.type === "opaque")) { const copy = r.clone(); caches.open(name).then(c => c.put(req, copy)).catch(() => {}); } return r; };
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url), same = u.origin === self.location.origin;
  if (u.hostname === "cdn.jsdelivr.net") { e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => store(ENGINES, req, r)))); return; }
  if (u.hostname.startsWith("fonts.")) { e.respondWith(caches.match(req).then(m => { const n = fetch(req).then(r => store(FONTS, req, r)).catch(() => m); return m || n; })); return; }
  if (!same) return; // GitHub (synchro privée) et le reste : jamais dans le cache
  if (isImg(u.pathname)) { serveImage(e); return; }
  const fixed = u.searchParams.has("v") || /\.woff2?$/.test(u.pathname);
  if (fixed) { e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => store(CACHE, req, r)))); return; }
  const net = req.mode === "navigate" ? fetch(req) : fetch(new Request(req, { cache: "no-cache" }));
  e.respondWith(net.then(r => store(CACHE, req, r)).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(m => m || caches.match("./index.html"))));
});
