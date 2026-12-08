// ===== Quebra-cabeça =====
// Uma figura grande é cortada em peças. A Yoyo toca numa peça e depois no lugar dela.
// O tabuleiro mostra a figura bem clarinha para ajudar.
// Modo 4 anos: 2 figuras de 4 peças. Normal: 4 figuras de 9 peças.
const figuras = [
    { emoji: '🦄', nome: 'o unicórnio' },
    { emoji: '🦁', nome: 'o leão' },
    { emoji: '🦋', nome: 'a borboleta' },
    { emoji: '🐼', nome: 'o panda' },
    { emoji: '🐠', nome: 'o peixe' },
    { emoji: '🏠', nome: 'a casa' },
    { emoji: '🚗', nome: 'o carro' },
    { emoji: '🎂', nome: 'o bolo' },
    { emoji: '🍦', nome: 'o sorvete' },
    { emoji: '🐸', nome: 'o sapo' },
    { emoji: '🌻', nome: 'o girassol' },
    { emoji: '🐶', nome: 'o cachorro' }
];

const pequena = YoyoModo.ligado();
const COLS = pequena ? 2 : 3;
const LINHAS = COLS; // sempre quadrado: 2x2 (4 peças) ou 3x3 (9 peças)
const TOTAL_FIGURAS = pequena ? 2 : 4;
const LADO = 180; // cada peça é um quadrado de 180 px (a tela ajusta com CSS)

const el = {
    tabuleiro: document.getElementById('tabuleiro'),
    pecas: document.getElementById('pecas'),
    titulo: document.getElementById('quebra-titulo'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos')
};

let ordem = [], numero = 0, atual = null, imagem = '', escolhida = null, colocadas = 0, pontos = 0;

function embaralharLista(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Desenha o emoji grande num quadro e devolve a imagem
function desenharFigura(emoji) {
    const c = document.createElement('canvas');
    const W = COLS * LADO, H = LINHAS * LADO;
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#FFF6D6');
    g.addColorStop(1, '#E3F2FF');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // bolinhas coloridas no fundo: assim até as peças do canto têm desenho
    const cores = ['#FFB3C7', '#B3E5FC', '#C8F7C5', '#FFE29A', '#E1C6FF'];
    for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
        ctx.fillStyle = cores[(x + y * 2) % cores.length];
        ctx.beginPath();
        ctx.arc((x + 0.5) * W / 7, (y + 0.5) * H / 7, LADO * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = (Math.min(W, H) * 0.92) + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    ctx.fillText(emoji, W / 2, H * 0.55);
    return c.toDataURL('image/png');
}

function fundoDaPeca(div, indice) {
    const col = indice % COLS, lin = Math.floor(indice / COLS);
    div.style.backgroundImage = 'url(' + imagem + ')';
    div.style.backgroundSize = (COLS * 100) + '% ' + (LINHAS * 100) + '%';
    div.style.backgroundPosition = (COLS > 1 ? col / (COLS - 1) * 100 : 0) + '% ' + (LINHAS > 1 ? lin / (LINHAS - 1) * 100 : 0) + '%';
}

function novaFigura() {
    if (numero >= TOTAL_FIGURAS) { vitoria(); return; }
    atual = ordem[numero];
    numero++;
    colocadas = 0;
    escolhida = null;
    imagem = desenharFigura(atual.emoji);

    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = (numero / TOTAL_FIGURAS * 100) + '%'; bar.textContent = numero + ' / ' + TOTAL_FIGURAS; }

    el.titulo.textContent = 'Monte o quebra-cabeça!';
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';

    // Tabuleiro com a figura clarinha por baixo
    el.tabuleiro.innerHTML = '';
    el.tabuleiro.style.setProperty('--cols', COLS);
    el.tabuleiro.style.setProperty('--linhas', LINHAS);
    el.tabuleiro.style.backgroundImage = 'url(' + imagem + ')';
    el.tabuleiro.classList.remove('completo');
    const total = COLS * LINHAS;
    for (let i = 0; i < total; i++) {
        const lugar = document.createElement('button');
        lugar.className = 'quebra-lugar';
        lugar.dataset.indice = i;
        lugar.addEventListener('click', () => colocar(lugar));
        el.tabuleiro.appendChild(lugar);
    }

    // Peças soltas, embaralhadas
    el.pecas.innerHTML = '';
    embaralharLista([...Array(total).keys()]).forEach(i => {
        const p = document.createElement('button');
        p.className = 'quebra-peca';
        p.dataset.indice = i;
        fundoDaPeca(p, i);
        p.addEventListener('click', () => escolher(p));
        el.pecas.appendChild(p);
    });

    falar('Monte o quebra-cabeça! Toque numa peça e depois no lugar dela.');
}

function escolher(peca) {
    if (escolhida) escolhida.classList.remove('escolhida');
    escolhida = peca;
    peca.classList.add('escolhida');
    el.tabuleiro.classList.add('esperando');
    if (typeof playClick === 'function') playClick();
}

function colocar(lugar) {
    if (!escolhida || lugar.classList.contains('preenchido')) return;
    if (lugar.dataset.indice === escolhida.dataset.indice) {
        fundoDaPeca(lugar, parseInt(lugar.dataset.indice, 10));
        lugar.classList.add('preenchido');
        escolhida.remove();
        escolhida = null;
        el.tabuleiro.classList.remove('esperando');
        colocadas++;
        if (typeof playPop === 'function') playPop();
        if (colocadas === COLS * LINHAS) figuraPronta();
    } else {
        lugar.classList.add('errado');
        setTimeout(() => lugar.classList.remove('errado'), 500);
        if (typeof playError === 'function') playError();
        falar('Tente outro lugar! Esse não é o dela.');
    }
}

function figuraPronta() {
    pontos += 10;
    el.pontos.textContent = pontos;
    el.tabuleiro.classList.add('completo');
    el.titulo.textContent = atual.emoji + ' Muito bem!';
    el.feedback.textContent = 'Muito bem! É ' + atual.nome + '!';
    el.feedback.className = 'feedback success';
    if (typeof playSuccess === 'function') playSuccess();
    falar('Muito bem! É ' + atual.nome + '!');
    setTimeout(novaFigura, 3200);
}

function vitoria() {
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    el.pecas.innerHTML = '';
    el.titulo.textContent = '🎉 Parabéns! Você completou!';
    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = '100%'; bar.textContent = TOTAL_FIGURAS + ' / ' + TOTAL_FIGURAS; }
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar('Parabéns! Você completou o jogo!');
}

ordem = embaralharLista(figuras).slice(0, TOTAL_FIGURAS);
novaFigura();
