const CACHE_NAME = 'mundo-yoyo-v15';
const ASSETS = [
    './',
    './index.html',
    './style.css',
    './stars.js',
    './tts.js',
    './modo.js',
    './figurinhas.js',
    './sounds.js',
    './yoyo-mascot.js',
    './transitions.js',
    './achievements.js',
    './game-engine.js',
    './admin.js',
    './manifest.json',
    './icon.svg',
    './silabas.html',
    './silabas.js',
    './numeros.html',
    './contar.html',
    './contar.js',
    './vestir.html',
    './vestir.js',
    './vestir-icons.js',
    './domino.html',
    './domino.js',
    './basquete.html',
    './basquete.js',
    './joaninha.html',
    './joaninha.js'
];

self.addEventListener('install', e => {
    // cache: 'reload' busca sempre a versao nova do servidor, nao a do navegador
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            Promise.all(ASSETS.map(url =>
                fetch(url, { cache: 'reload' })
                    .then(resp => resp.ok ? cache.put(url, resp) : null)
                    .catch(() => null)
            ))
        )
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

// Internet primeiro: com internet a Yoyo sempre recebe a versao mais nova.
// Sem internet, usa a copia guardada.
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    if (!e.request.url.startsWith(self.location.origin)) return;
    e.respondWith(
        fetch(e.request, { cache: 'no-cache' }).then(resp => {
            if (resp.ok) {
                const clone = resp.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(e.request, clone)).catch(() => {});
            }
            return resp;
        }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
});
