// Service worker Lumière — cache minimal et sûr de l'app shell.
//
// Volontairement simple (pas de framework/plugin PWA) : on ne met en cache
// QUE des ressources statiques et publiques (app shell, icônes, polices,
// couvertures de livres). On ne met JAMAIS en cache :
//   - /reader/*  (contenu de chapitre, protégé par achat — ne doit jamais
//     être servi à quelqu'un d'autre depuis un cache partagé du service
//     worker, même par accident)
//   - toute requête vers Supabase (données de compte, progression, achats)
//   - toute requête non-GET
//
// La lecture hors-ligne de livres achetés est un chantier à part (voir
// docs/lumiere-content-guide.md) — ce SW ne fait que garder l'app installable
// et le shell disponible hors-ligne.

const CACHE_VERSION = "lumiere-shell-v1";
const SHELL_URLS = ["/", "/manifest.webmanifest", "/icons/192", "/icons/512"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(SHELL_URLS))
      .catch(() => {
        // Si un des assets échoue au précache, ne pas bloquer l'installation.
      })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

function isNeverCache(url) {
  return (
    url.pathname.startsWith("/reader/") ||
    url.pathname.startsWith("/library") ||
    url.pathname.startsWith("/profil") ||
    url.pathname.startsWith("/login") ||
    url.pathname.startsWith("/signup") ||
    url.pathname.startsWith("/forgot-password") ||
    url.hostname.endsWith(".supabase.co")
  );
}

function isStaticAsset(url) {
  return (
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/books/") ||
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/favicon.ico"
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin && !url.hostname.endsWith(".supabase.co")) {
    return;
  }
  if (isNeverCache(url)) return;

  if (isStaticAsset(url)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      })
    );
    return;
  }

  if (request.mode === "navigate" && url.pathname === "/") {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(CACHE_VERSION);
        const cached = await cache.match("/");
        return cached ?? Response.error();
      })
    );
  }
});
