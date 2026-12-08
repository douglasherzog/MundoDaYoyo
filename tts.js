// ===== Voz do Mundo da Yoyo =====
// As falas entram numa FILA: uma frase sempre termina antes da proxima comecar.
// So o botao "Ouvir" interrompe (a Yoyo pediu para ouvir de novo).

const TTS_AUDIO_BASE_URL = new URL('audio/tts/', location.href);
const FALAS_DE_RESPOSTA = /^(tente|muito bem|isso|parab|boa|ótimo|otimo|quase|agora)/i;
const MAX_FALAS_ESPERANDO = 2;

let manifestoTtsPromise;
let audioTtsAtual = null;
let filaFalas = [];
let falaTocando = null;      // texto que esta saindo agora
let encerrarFalaAtual = null; // funcao que termina a fala atual a forca
let falaBloqueada = '';      // fala que o navegador barrou antes do 1o clique
var ultimaPergunta = '';

function selecionarVozPTBR() {
    const voices = window.speechSynthesis.getVoices();
    return voices.find(v => v.lang.toLowerCase() === 'pt-br') ||
           voices.find(v => v.lang.toLowerCase().startsWith('pt')) ||
           null;
}

function limparTextoFala(texto) {
    return String(texto || '')
        .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}\u{20E3}]/gu, '')
        .replace(/\*/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function usarServidorTtsLocal() {
    return location.protocol === 'http:' &&
        (location.hostname === 'localhost' || location.hostname === '127.0.0.1');
}

function carregarManifestoTts() {
    if (!manifestoTtsPromise) {
        manifestoTtsPromise = fetch(new URL('manifest.json', TTS_AUDIO_BASE_URL))
            .then(response => {
                if (!response.ok) throw new Error('Manifesto de áudio indisponível');
                return response.json();
            })
            .catch(() => ({}));
    }
    return manifestoTtsPromise;
}

// --- Cada forma de falar devolve uma Promise que termina quando a frase acaba ---

function tocarAudio(url) {
    return new Promise(resolve => {
        const audio = new Audio(url);
        audioTtsAtual = audio;
        let fim = false;
        const terminar = (ok) => {
            if (fim) return;
            fim = true;
            if (audioTtsAtual === audio) audioTtsAtual = null;
            resolve(ok);
        };
        encerrarFalaAtual = () => { audio.pause(); terminar(true); };
        audio.onended = () => terminar(true);
        audio.onerror = () => terminar(false);
        audio.play().catch(() => terminar(false));
    });
}

function falarWeb(texto) {
    return new Promise(resolve => {
        if (!('speechSynthesis' in window)) { resolve(false); return; }
        const sintese = window.speechSynthesis;
        const msg = new SpeechSynthesisUtterance(texto);
        const voz = selecionarVozPTBR();
        if (voz) msg.voice = voz;
        msg.lang = 'pt-BR';
        msg.rate = 0.9;
        msg.pitch = 1.1;

        let fim = false;
        // Seguranca: no Linux o Chrome as vezes nao avisa que terminou
        const limite = setTimeout(() => terminar(true), 2500 + texto.length * 120);
        function terminar(ok) {
            if (fim) return;
            fim = true;
            clearTimeout(limite);
            resolve(ok);
        }
        encerrarFalaAtual = () => { sintese.cancel(); terminar(true); };
        msg.onstart = () => { falaBloqueada = ''; };
        msg.onend = () => terminar(true);
        msg.onerror = (ev) => {
            // Navegador barra a voz antes do primeiro clique na pagina: guarda e fala no clique
            if (ev && ev.error === 'not-allowed') falaBloqueada = texto;
            terminar(true);
        };
        sintese.cancel(); // limpa qualquer fala travada (a fila garante que nada nosso esta tocando)
        sintese.resume();
        sintese.speak(msg);
    });
}

async function falarNoServidorLocal(texto) {
    // Servidor Piper local (notebook com Linux). Se nao responder, usa a voz do navegador.
    try {
        const resp = await fetch(`http://127.0.0.1:8766/falar?texto=${encodeURIComponent(texto)}`);
        if (!resp.ok) throw new Error('TTS server error');
        const blob = await resp.blob();
        if (await tocarAudio(URL.createObjectURL(blob))) return true;
    } catch (e) { /* cai para a voz do navegador */ }
    return falarWeb(texto);
}

async function tocarFala(textoOriginal, textoLimpo) {
    if (usarServidorTtsLocal()) return falarNoServidorLocal(textoLimpo);
    const manifesto = await carregarManifestoTts();
    const arquivo = manifesto[textoOriginal] || manifesto[textoLimpo];
    if (arquivo && await tocarAudio(new URL(arquivo, TTS_AUDIO_BASE_URL))) return true;
    return falarWeb(textoLimpo);
}

// --- Fila ---

function proximaFala() {
    if (falaTocando || !filaFalas.length) return;
    const item = filaFalas.shift();
    falaTocando = item.limpo;
    tocarFala(item.original, item.limpo).finally(() => {
        falaTocando = null;
        encerrarFalaAtual = null;
        if (item.aoTerminar) { try { item.aoTerminar(); } catch (e) { console.error(e); } }
        setTimeout(proximaFala, 200); // respiro curto entre frases
    });
}

function pararTodasFalas() {
    filaFalas = [];
    if (encerrarFalaAtual) encerrarFalaAtual();
}

function falar(texto, opcoes) {
    const original = String(texto || '').replace(/\s+/g, ' ').trim();
    const limpo = limparTextoFala(original);
    if (!limpo) return;
    opcoes = opcoes || {};
    if (!FALAS_DE_RESPOSTA.test(limpo)) ultimaPergunta = original;

    if (opcoes.interromper) {
        if (falaTocando === limpo) { filaFalas = []; return; } // ja esta falando isso: deixa terminar
        pararTodasFalas();
    } else {
        // Nao repete o que ja esta tocando ou esperando
        if (falaTocando === limpo || filaFalas.some(f => f.limpo === limpo)) return;
        // Nao deixa a fila crescer demais: descarta as mais antigas que ainda nao tocaram
        while (filaFalas.length >= MAX_FALAS_ESPERANDO) filaFalas.shift();
    }
    filaFalas.push({ original, limpo, aoTerminar: opcoes.aoTerminar });
    proximaFala();
}

carregarManifestoTts();

if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', selecionarVozPTBR);
    window.addEventListener('pageshow', () => window.speechSynthesis.resume());
}

// Primeiro clique na pagina: fala a pergunta que o navegador nao deixou falar sozinha
// (se o proprio clique ja fez o jogo falar algo, como o "Ouvir", nao repete)
document.addEventListener('click', function () {
    if (!falaBloqueada) return;
    setTimeout(function () {
        if (!falaBloqueada) return;
        const texto = falaBloqueada;
        falaBloqueada = '';
        if (!falaTocando && !filaFalas.length) {
            filaFalas.push({ original: texto, limpo: texto });
            proximaFala();
        }
    }, 80);
}, true);

// Botao "Ouvir": interrompe e repete a ultima pergunta
(function () {
    var btn = document.getElementById('btn-speak');
    if (btn) btn.addEventListener('click', function () {
        if (ultimaPergunta) falar(ultimaPergunta, { interromper: true });
    });
})();
