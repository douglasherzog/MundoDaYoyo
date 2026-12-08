// ===== Service worker do Mundo da Yoyo: funciona sem internet =====
// - Guarda no aparelho todos os arquivos do app (lista em offline.json) e
//   todas as vozes gravadas (lista em audio/tts/manifest.json).
// - Com internet: sempre busca a versão nova primeiro (e atualiza a cópia).
// - Sem internet (ou internet muito lenta): usa a cópia guardada.
// - As vozes têm nome único por conteúdo, então uma vez guardadas não mudam.
// Mudou este arquivo? Troque a linha abaixo para o navegador instalar de novo.
const VERSAO_SW = 'offline-1';
const CACHE_APP = 'yoyo-app';
const CACHE_VOZES = 'yoyo-vozes';
const ESPERA_REDE_MS = 4000;       // depois disso, usa a cópia guardada
const BAIXAR_JUNTOS = 6;           // vozes baixadas ao mesmo tempo
const INTERVALO_SYNC_MS = 10 * 60 * 1000;

let estado = { app: [0, 0], vozes: [0, 0], baixando: false, pronto: false, erro: '', versao: '' };
let sincronizando = null;
let ultimaSync = 0;

self.addEventListener('install', e => {
    // guarda o básico já na instalação; o resto vem logo depois, sem travar
    e.waitUntil(guardarApp().catch(() => null));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== CACHE_APP && k !== CACHE_VOZES).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .then(() => { sincronizar(true); })
    );
});

// ---------- Conversa com as páginas (painel dos pais) ----------
self.addEventListener('message', e => {
    const msg = e.data || {};
    if (msg.tipo === 'sincronizar') {
        const p = sincronizar(!!msg.forcar);
        if (e.waitUntil) e.waitUntil(p);
    }
    if (msg.tipo === 'status') contarGuardados().then(() => avisar(e.source));
});

function avisar(cliente) {
    const dados = Object.assign({ tipo: 'offline' }, estado);
    if (cliente) { cliente.postMessage(dados); return; }
    self.clients.matchAll({ includeUncontrolled: true }).then(cs => cs.forEach(c => c.postMessage(dados)));
}

// ---------- Guardar tudo ----------
async function guardarApp() {
    const resp = await fetch('./offline.json', { cache: 'no-cache' });
    if (!resp.ok) throw new Error('offline.json ' + resp.status);
    const lista = await resp.json();
    const cache = await caches.open(CACHE_APP);
    const salvo = await cache.match('./offline.json');
    const versaoSalva = salvo ? (await salvo.json()).versao : '';
    estado.versao = lista.versao;
    estado.app = [0, lista.arquivos.length];
    let feitos = 0;
    await emPartes(lista.arquivos, BAIXAR_JUNTOS, async url => {
        // arquivo já guardado e nada mudou: não baixa de novo
        if (versaoSalva === lista.versao && await cache.match(url)) { feitos++; return; }
        try {
            const r = await fetch(url, { cache: 'reload' });
            if (r.ok) { await cache.put(url, r); feitos++; }
        } catch (err) { /* sem internet: fica para a próxima */ }
        estado.app = [feitos, lista.arquivos.length];
    });
    estado.app = [feitos, lista.arquivos.length];
    if (feitos === lista.arquivos.length) {
        await cache.put('./offline.json', new Response(JSON.stringify(lista), { headers: { 'Content-Type': 'application/json' } }));
    }
    return feitos === lista.arquivos.length;
}

async function guardarVozes() {
    const resp = await fetch('./audio/tts/manifest.json', { cache: 'no-cache' });
    if (!resp.ok) throw new Error('manifest ' + resp.status);
    const manifesto = await resp.clone().json();
    await (await caches.open(CACHE_APP)).put('./audio/tts/manifest.json', resp);
    const frases = manifesto.frases || manifesto;
    const nomes = Array.from(new Set(Object.values(frases).map(v => typeof v === 'string' ? v : v.arquivo).filter(Boolean)));
    const urls = nomes.map(n => new URL('./audio/tts/' + n, self.registration.scope).href);
    const cache = await caches.open(CACHE_VOZES);

    // tira as vozes que não existem mais
    const chaves = await cache.keys();
    const querer = new Set(urls);
    await Promise.all(chaves.filter(k => !querer.has(k.url)).map(k => cache.delete(k)));

    const ja = new Set((await cache.keys()).map(k => k.url));
    let feitos = urls.filter(u => ja.has(u)).length;
    estado.vozes = [feitos, urls.length];
    let ultimoAviso = 0;
    await emPartes(urls.filter(u => !ja.has(u)), BAIXAR_JUNTOS, async url => {
        try {
            const r = await fetch(url);
            if (r.ok) { await cache.put(url, r); feitos++; }
        } catch (err) { /* sem internet */ }
        estado.vozes = [feitos, urls.length];
        if (Date.now() - ultimoAviso > 700) { ultimoAviso = Date.now(); avisar(); }
    });
    return feitos === urls.length;
}

function sincronizar(forcar) {
    if (sincronizando) return sincronizando;
    if (!forcar && Date.now() - ultimaSync < INTERVALO_SYNC_MS) return Promise.resolve();
    ultimaSync = Date.now();
    estado.baixando = true;
    estado.erro = '';
    avisar();
    sincronizando = (async () => {
        let okApp = false, okVozes = false;
        try { okApp = await guardarApp(); } catch (err) { estado.erro = 'sem internet'; }
        try { okVozes = await guardarVozes(); } catch (err) { estado.erro = 'sem internet'; }
        estado.pronto = okApp && okVozes;
    })().finally(() => {
        estado.baixando = false;
        sincronizando = null;
        avisar();
    });
    return sincronizando;
}

// Conta o que já está guardado (para o painel, mesmo sem internet)
async function contarGuardados() {
    if (estado.baixando) return;
    try {
        const app = await caches.open(CACHE_APP);
        const lista = await app.match('./offline.json');
        if (lista) {
            const l = await lista.json();
            let n = 0;
            for (const u of l.arquivos) if (await app.match(u)) n++;
            estado.app = [n, l.arquivos.length];
            estado.versao = l.versao;
        }
        const man = await app.match('./audio/tts/manifest.json');
        if (man) {
            const m = await man.json();
            const frases = m.frases || m;
            const total = new Set(Object.values(frases).map(v => typeof v === 'string' ? v : v.arquivo)).size;
            const guardadas = (await (await caches.open(CACHE_VOZES)).keys()).length;
            estado.vozes = [Math.min(guardadas, total), total];
        }
        estado.pronto = estado.app[1] > 0 && estado.app[0] === estado.app[1] && estado.vozes[1] > 0 && estado.vozes[0] === estado.vozes[1];
    } catch (err) { /* ignora */ }
}

async function emPartes(lista, juntos, fn) {
    let i = 0;
    const trabalhadores = Array.from({ length: Math.min(juntos, lista.length) }, async () => {
        while (i < lista.length) await fn(lista[i++]);
    });
    await Promise.all(trabalhadores);
}

// ---------- Responder os pedidos ----------
function comTempoLimite(promessa, ms) {
    return new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error('demorou')), ms);
        promessa.then(r => { clearTimeout(t); resolve(r); }, err => { clearTimeout(t); reject(err); });
    });
}

self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
    const url = new URL(req.url);

    // Vozes: guardadas primeiro (nunca mudam)
    if (/\/audio\/tts\/[^/]+\.mp3$/.test(url.pathname)) {
        e.respondWith(
            caches.match(req, { ignoreSearch: true }).then(achou => achou || fetch(req).then(resp => {
                if (resp.ok) { const c = resp.clone(); caches.open(CACHE_VOZES).then(cache => cache.put(req.url.split('?')[0], c)); }
                return resp;
            }))
        );
        return;
    }

    // Resto: internet primeiro; se falhar ou demorar, a cópia guardada
    e.respondWith((async () => {
        const daRede = fetch(req, { cache: 'no-cache' }).then(resp => {
            if (resp.ok) { const c = resp.clone(); caches.open(CACHE_APP).then(cache => cache.put(req, c)).catch(() => {}); }
            return resp;
        });
        try {
            return await comTempoLimite(daRede, ESPERA_REDE_MS);
        } catch (err) {
            const guardado = await caches.match(req, { ignoreSearch: true }) ||
                (req.mode === 'navigate' ? await caches.match('./index.html') : null);
            if (guardado) return guardado;
            return daRede; // nada guardado: espera a internet mesmo
        }
    })());
});
