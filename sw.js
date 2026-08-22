// ====== BANK DATA PENJUALAN — Service Worker ======
// Naikkan versi ini setiap kali index.html/manifest/ikon diperbarui,
// supaya pengguna otomatis mendapat versi baru.
const VERSION = 'v1.0.0';
const CACHE_CORE = `bankdata-core-${VERSION}`;
const CACHE_RUNTIME = `bankdata-runtime-${VERSION}`;

// File inti aplikasi (wajib ada agar bisa dibuka offline)
const CORE_ASSETS = [
    './',
    './index.html',
    './manifest.json',
    './icon-192.png',
    './icon-512.png',
    './icon-512-maskable.png',
    './apple-touch-icon.png'
];

// ---- INSTALL: simpan file inti ke cache ----
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_CORE)
            .then((cache) => cache.addAll(CORE_ASSETS))
            .then(() => self.skipWaiting())
    );
});

// ---- ACTIVATE: bersihkan cache versi lama ----
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((k) => k !== CACHE_CORE && k !== CACHE_RUNTIME)
                    .map((k) => caches.delete(k))
            )
        ).then(() => self.clients.claim())
    );
});

// ---- FETCH ----
self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);

    // Navigasi halaman (buka app / refresh) -> network-first, fallback ke cache/index.html
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_CORE).then((c) => c.put('./index.html', copy));
                    return res;
                })
                .catch(() => caches.match('./index.html'))
        );
        return;
    }

    // File di dalam domain sendiri (asset lokal) -> cache-first
    if (url.origin === self.location.origin) {
        event.respondWith(
            caches.match(req).then((cached) => {
                if (cached) return cached;
                return fetch(req).then((res) => {
                    const copy = res.clone();
                    caches.open(CACHE_CORE).then((c) => c.put(req, copy));
                    return res;
                }).catch(() => cached);
            })
        );
        return;
    }

    // Library CDN (xlsx, dexie, bootstrap-icons, dll) -> stale-while-revalidate
    event.respondWith(
        caches.open(CACHE_RUNTIME).then((cache) =>
            cache.match(req).then((cached) => {
                const fetchPromise = fetch(req)
                    .then((res) => {
                        if (res && res.status === 200) {
                            cache.put(req, res.clone());
                        }
                        return res;
                    })
                    .catch(() => cached);
                return cached || fetchPromise;
            })
        )
    );
});
