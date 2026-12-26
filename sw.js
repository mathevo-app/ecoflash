/* ÉcoFlash — mode hors ligne (site en ligne seulement ; le fichier index.html ouvert tout seul n'en a pas besoin).
   Toujours le réseau d'abord : la dernière version s'affiche dès qu'il y a une connexion, la copie sert sinon. */
const CACHE = "ecoflash-2026-12-26-cca4f7a";
const FICHIERS = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-180.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => Promise.all(FICHIERS.map((f) => c.add(new Request(f, { cache: "reload" })).catch(() => {}))))); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("ecoflash-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const page = e.request.mode === "navigate";
  const cle = page ? new Request("./") : e.request;
  e.respondWith((async () => {
    const copie = () => caches.match(cle, { ignoreSearch: true });
    try {
      const attente = new Promise((r, j) => setTimeout(() => j(new Error("lent")), 4000));
      const rep = await Promise.race([fetch(e.request), attente]);
      if (rep && rep.ok) { const c = await caches.open(CACHE); c.put(cle, rep.clone()); }
      return rep;
    } catch (err) {
      return (await copie()) || fetch(e.request);
    }
  })());
});
