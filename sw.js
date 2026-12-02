// Offline support: saves the whole app on the FIRST visit, then serves it without internet.
const CACHE = "presyo3d-v2";
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

// On install: save the page, then every script, style and icon it links to.
self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      const res = await fetch("./", { cache: "no-store" });
      const html = await res.clone().text();
      await cache.put("./", res);
      const assets = [...html.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map((m) => m[1]);
      await cache.addAll([...new Set([...assets, "./privacy.html", "./icon.svg", "./manifest.webmanifest"])]);
      await self.skipWaiting();
    })().catch(() => self.skipWaiting())
  );
});

// On activate: remove old saved versions, take control right away.
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })()
  );
});

// Every request: try the internet first (to get updates), fall back to the saved copy.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (!same && !FONT_HOSTS.includes(url.hostname)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(req);
        if (res.ok || res.type === "opaque") cache.put(req, res.clone());
        return res;
      } catch {
        const hit = (await cache.match(req, { ignoreSearch: true })) ||
          (req.mode === "navigate" ? await cache.match("./") : undefined);
        return hit || Response.error();
      }
    })()
  );
});
