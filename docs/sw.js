// A sefer opened by its link is there without internet too: the newest from the internet, and the kept copy when there is none (or it is very slow).
addEventListener("install", () => skipWaiting()); addEventListener("activate", e => e.waitUntil(clients.claim()));
addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (e.request.mode === "navigate" && u.pathname !== new URL(registration.scope).pathname) return;
  const key = e.request.mode === "navigate" ? registration.scope : u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open("sefer-app"), fresh = fetch(e.request.mode === "navigate" ? registration.scope : e.request, { cache: "no-cache" }).then(r => { if (r.ok) e.waitUntil(c.put(key, r.clone())); return r; });
    const slow = new Promise(ok => setTimeout(async () => { const m = await c.match(key); if (m) ok(m); }, 5000));
    try { return await Promise.race([fresh, slow]); } catch (x) { const m = await c.match(key); if (m) return m; throw x; }
  })());
});
