// Recordá cambiar la versión (ej: v2, v3) cada vez que modifiques tu index.html
const CACHE_NAME = "lista-numeros-cache-v3"; 

const urlsToCache = [
    "./",
    "./index.html",
    "./manifest.json",
    "./icon-192x192.png",
    "./icon-512x512.png"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );
    // Obliga al Service Worker a instalarse inmediatamente sin esperar
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    // Si el nombre del caché no coincide con la versión actual, lo elimina
                    if (cacheName !== CACHE_NAME) {
                        console.log("Borrando caché antiguo:", cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
    // Permite que el nuevo Service Worker tome el control de la página de inmediato
    self.clients.claim();
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
