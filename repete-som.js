// ===== Repete o Som =====
// Os bichos tocam uma sequência de notas; a Yoyo toca na mesma ordem.
// A cada acerto a sequência cresce um som. Errou: escuta de novo, sem perder nada.

const BICHOS = [
    { bicho: '🐶', freq: 261.63, cor: '#FF6B6B', rotulo: 'cachorrinho' },
    { bicho: '🐥', freq: 329.63, cor: '#FFD93D', rotulo: 'pintinho' },
    { bicho: '🐳', freq: 392.00, cor: '#4D96FF', rotulo: 'baleia' },
    { bicho: '🐸', freq: 523.25, cor: '#6BCB77', rotulo: 'sapinho' }
];

// (no formato fala: '...' para o coletor de frases gravar a voz)
const FALAS = {
    comeco: { fala: 'Escute os bichinhos e toque na mesma ordem!' },
    suaVez: { fala: 'Sua vez!' },
    mais: { fala: 'Muito bem! Agora mais um som.' },
    quase: { fala: 'Quase! Escute de novo.' },
    venceu: { fala: 'Parabéns! Você tem ouvido de música!' }
};

const META = YoyoModo.ligado() ? 5 : 8;    // tamanho da sequência para vencer
const COMECO = 2;

const el = {
    tabuleiro: document.getElementById('som-tabuleiro'),
    aviso: document.getElementById('som-aviso'),
    feedback: document.getElementById('feedback'),
    barra: document.getElementById('progress-bar'),
    repetir: document.getElementById('btn-repetir')
};

let sequencia = [];
let posicao = 0;
let vez = 'yoyo';       // 'yoyo' tocando ou 'crianca'
let terminou = false;
let tocando = null;
const botoes = [];

function sortear() { return Math.floor(Math.random() * BICHOS.length); }

function montar() {
    BICHOS.forEach((b, i) => {
        const bt = document.createElement('button');
        bt.className = 'som-botao';
        bt.style.setProperty('--cor', b.cor);
        bt.innerHTML = '<span>' + b.bicho + '</span>';
        bt.title = b.rotulo;
        bt.addEventListener('pointerdown', ev => { ev.preventDefault(); apertou(i); });
        el.tabuleiro.appendChild(bt);
        botoes.push(bt);
    });
}

function acender(i, ms) {
    if (typeof playMusicNote === 'function') playMusicNote(BICHOS[i].freq, ms / 1000);
    else if (typeof playTone === 'function') playTone(BICHOS[i].freq, ms / 1000, 'sine', 0.3);
    const bt = botoes[i];
    bt.classList.add('aceso');
    setTimeout(() => bt.classList.remove('aceso'), ms - 60);
}

function falarEDepois(texto, depois) {
    let feito = false;
    const seguir = () => { if (feito) return; feito = true; depois(); };
    falar(texto, { aoTerminar: seguir });
    setTimeout(seguir, 5000);   // se a voz falhar, segue assim mesmo
}

function atualizarBarra() {
    const nivel = sequencia.length - COMECO + 1;
    const total = META - COMECO + 1;
    const pct = Math.round((nivel - 1) / total * 100);
    el.barra.style.width = Math.max(pct, 34) + '%';
    el.barra.textContent = 'Nível ' + nivel + ' de ' + total;
}

function tocarSequencia() {
    vez = 'yoyo';
    el.tabuleiro.classList.add('esperando');
    el.aviso.textContent = '👂 Escute...';
    el.aviso.className = 'som-aviso';
    clearTimeout(tocando);
    const ms = sequencia.length > 5 ? 520 : 650;
    let k = 0;
    const proxima = () => {
        if (k >= sequencia.length) {
            tocando = setTimeout(() => {
                vez = 'crianca';
                posicao = 0;
                el.tabuleiro.classList.remove('esperando');
                el.aviso.textContent = '👆 Sua vez!';
                el.aviso.className = 'som-aviso sua-vez';
                el.feedback.textContent = '';
                el.feedback.className = 'feedback';
                falar(FALAS.suaVez.fala);
            }, 250);
            return;
        }
        acender(sequencia[k++], ms);
        tocando = setTimeout(proxima, ms + 120);
    };
    tocando = setTimeout(proxima, 500);
}

function apertou(i) {
    if (terminou || vez !== 'crianca') return;
    acender(i, 380);
    if (i !== sequencia[posicao]) {
        vez = 'yoyo';
        el.feedback.textContent = '🙉 Quase!';
        el.feedback.className = 'feedback error';
        if (typeof playError === 'function') setTimeout(playError, 300);
        setTimeout(() => falarEDepois(FALAS.quase.fala, tocarSequencia), 700);
        return;
    }
    posicao++;
    if (posicao < sequencia.length) return;

    // Acertou a sequência inteira
    vez = 'yoyo';
    el.feedback.textContent = '🎉 Muito bem!';
    el.feedback.className = 'feedback success';
    setTimeout(() => {
        if (typeof playSuccess === 'function') playSuccess();
        if (sequencia.length >= META) { vitoria(); return; }
        sequencia.push(sortear());
        atualizarBarra();
        setTimeout(() => falarEDepois(FALAS.mais.fala, tocarSequencia), 700);
    }, 450);
}

function vitoria() {
    terminou = true;
    el.barra.style.width = '100%';
    el.barra.textContent = '🏆 Completo!';
    el.aviso.textContent = '🥳 Você conseguiu!';
    el.aviso.className = 'som-aviso sua-vez';
    el.tabuleiro.classList.add('festa');
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar(FALAS.venceu.fala);
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    el.repetir.textContent = '🔄 Jogar de novo';
}

function comecar() {
    terminou = false;
    el.tabuleiro.classList.remove('festa');
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    el.repetir.textContent = '🔁 Ouvir de novo';
    sequencia = [];
    for (let k = 0; k < COMECO; k++) sequencia.push(sortear());
    atualizarBarra();
    falarEDepois(FALAS.comeco.fala, tocarSequencia);
}

el.repetir.addEventListener('click', () => {
    if (terminou) { comecar(); return; }
    if (vez === 'crianca') tocarSequencia();
});

montar();
el.tabuleiro.classList.add('esperando');
setTimeout(comecar, 500);
