// Cache malin (revue du 2026-12-19) :
// - fichiers versionnés (?v=N) et images : cache d'abord (une nouvelle version change l'adresse, ou le nom CACHE vide tout) ;
// - moteurs Python/SQL (cdn.jsdelivr.net, adresses versionnées) : cache permanent, gardé d'une version à l'autre ;
// - polices : cache, rafraîchi en arrière-plan ;
// - page et données (.json) : réseau d'abord, cache en secours hors ligne.
// Au premier lancement d'une version, l'appli et tous ses scripts sont mis en cache (hors ligne complet).
const CACHE = "joao-v101";
const ENGINES = "joao-engines-1", FONTS = "joao-fonts-1";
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
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== ENGINES && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
const store = (name, req, r) => { if (r && (r.ok || r.type === "opaque")) { const copy = r.clone(); caches.open(name).then(c => c.put(req, copy)).catch(() => {}); } return r; };
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url), same = u.origin === self.location.origin;
  if (u.hostname === "cdn.jsdelivr.net") { e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => store(ENGINES, req, r)))); return; }
  if (u.hostname.startsWith("fonts.")) { e.respondWith(caches.match(req).then(m => { const n = fetch(req).then(r => store(FONTS, req, r)).catch(() => m); return m || n; })); return; }
  if (!same) return; // GitHub (synchro privée) et le reste : jamais dans le cache
  const fixed = u.searchParams.has("v") || /\/img\/|\.(webp|png|jpg|svg|woff2?)$/.test(u.pathname);
  if (fixed) { e.respondWith(caches.match(req).then(m => m || fetch(req).then(r => store(CACHE, req, r)))); return; }
  const net = req.mode === "navigate" ? fetch(req) : fetch(new Request(req, { cache: "no-cache" }));
  e.respondWith(net.then(r => store(CACHE, req, r)).catch(() => caches.match(req, { ignoreSearch: req.mode === "navigate" }).then(m => m || caches.match("./index.html"))));
});
