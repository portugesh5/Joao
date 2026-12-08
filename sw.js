// Réseau d'abord (pour voir les mises à jour), cache en secours hors ligne.
const CACHE = "joao-v35";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin && u.hostname !== "cdn.jsdelivr.net" && !u.hostname.startsWith("fonts.")) return;
  // Les navigations ne peuvent pas recevoir d'options : on les passe telles quelles.
  const net = req.mode === "navigate" ? fetch(req) : fetch(new Request(req, { cache: "no-cache" }));
  e.respondWith(
    net.then(r => {
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return r;
    }).catch(() => caches.match(req).then(m => m || fetch(req)))
  );
});
