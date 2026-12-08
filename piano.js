// ===== Piano dos bichos =====
// Brincadeira livre: cada tecla toca uma nota e o bicho dela pula.
// "Brilha, brilha, estrelinha": a tecla certa brilha e a Yoyo vai tocando a música.
const teclas = [
    { nota: 'Dó', freq: 261.63, bicho: '🐶', cor: '#FF6B6B' },
    { nota: 'Ré', freq: 293.66, bicho: '🐱', cor: '#FF9F45' },
    { nota: 'Mi', freq: 329.63, bicho: '🐥', cor: '#FFD93D' },
    { nota: 'Fá', freq: 349.23, bicho: '🐸', cor: '#6BCB77' },
    { nota: 'Sol', freq: 392.00, bicho: '🐳', cor: '#4D96FF' },
    { nota: 'Lá', freq: 440.00, bicho: '🦄', cor: '#9B59B6' },
    { nota: 'Si', freq: 493.88, bicho: '🐞', cor: '#FF85A2' },
    { nota: 'Dó', freq: 523.25, bicho: '🦁', cor: '#FF6B6B' }
];
// Brilha, brilha, estrelinha (melodia tradicional) — índices das teclas
const MUSICA = [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0,
                4, 4, 3, 3, 2, 2, 1, 4, 4, 3, 3, 2, 2, 1,
                0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0];

const el = {
    piano: document.getElementById('piano'),
    bichos: document.getElementById('bichos'),
    feedback: document.getElementById('feedback'),
    musica: document.getElementById('btn-musica')
};

let guiado = false, passo = 0, notasLivres = 0, ganhouLivre = false;
const botoes = [], bichos = [];

// No modo 4 anos a música é só a primeira parte
const tamanhoMusica = YoyoModo.ligado() ? 14 : MUSICA.length;

function tocar(i) {
    if (typeof playMusicNote === 'function') playMusicNote(teclas[i].freq, 0.45);
    const b = bichos[i];
    b.classList.remove('pulando');
    void b.offsetWidth; // reinicia a animação
    b.classList.add('pulando');
    botoes[i].classList.add('apertada');
    setTimeout(() => botoes[i].classList.remove('apertada'), 180);

    if (guiado) {
        if (i !== MUSICA[passo]) return; // nota diferente: só toca, sem bronca
        passo++;
        if (passo >= tamanhoMusica) { terminouMusica(); return; }
        mostrarProxima();
    } else {
        notasLivres++;
        if (notasLivres === 40 && !ganhouLivre) {
            ganhouLivre = true;
            el.feedback.textContent = '🎶 Que linda música!';
            el.feedback.className = 'feedback success';
            falar('Que linda música! Você é uma artista!');
            if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
        }
    }
}

function mostrarProxima() {
    botoes.forEach(b => b.classList.remove('proxima'));
    botoes[MUSICA[passo]].classList.add('proxima');
}

function comecarMusica() {
    guiado = true;
    passo = 0;
    el.feedback.textContent = 'Toque na tecla que está brilhando!';
    el.feedback.className = 'feedback';
    el.musica.disabled = true;
    falar('Vamos tocar Brilha, brilha, estrelinha! Toque na tecla que está brilhando.');
    mostrarProxima();
}

function terminouMusica() {
    guiado = false;
    botoes.forEach(b => b.classList.remove('proxima'));
    el.musica.disabled = false;
    el.feedback.textContent = '🌟 Você tocou a música inteira!';
    el.feedback.className = 'feedback success';
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar('Parabéns! Você tocou Brilha, brilha, estrelinha!');
}

teclas.forEach((t, i) => {
    const bicho = document.createElement('span');
    bicho.className = 'piano-bicho';
    bicho.textContent = t.bicho;
    el.bichos.appendChild(bicho);
    bichos.push(bicho);

    const btn = document.createElement('button');
    btn.className = 'piano-tecla';
    btn.style.setProperty('--cor', t.cor);
    btn.innerHTML = '<span class="piano-nota">' + t.nota + '</span>';
    btn.addEventListener('pointerdown', ev => { ev.preventDefault(); tocar(i); });
    btn.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') tocar(i); });
    el.piano.appendChild(btn);
    botoes.push(btn);
});

el.musica.addEventListener('click', comecarMusica);
// a música de fundo atrapalharia o piano: fica desligada nesta página
if (typeof BgMusic !== 'undefined') { BgMusic.muted = true; BgMusic.stop(); }
falar('Toque nas teclas e faça música com os bichos!');
