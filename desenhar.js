// ===== Desenhar e Colorir =====
// Duas camadas: "tinta" (onde a Yoyo pinta) e "linhas" (o contorno do desenho, por cima).
// Assim a tinta nunca cobre o contorno, e o balde pinta só a área tocada.
// O papel tem tamanho fixo (900 x 640) e a tela só muda o tamanho de exibição.

const W = 900, H = 640;
const tinta = document.getElementById('desenho-tinta');
const linhas = document.getElementById('desenho-linhas');
const ctxT = tinta.getContext('2d', { willReadFrequently: true });
const ctxL = linhas.getContext('2d', { willReadFrequently: true });

const CORES = [
    { nome: 'Vermelho', cor: '#e74c3c' },
    { nome: 'Laranja', cor: '#ff9f43' },
    { nome: 'Amarelo', cor: '#feca57' },
    { nome: 'Verde', cor: '#2ecc71' },
    { nome: 'Azul', cor: '#2e86de' },
    { nome: 'Azul clarinho', cor: '#7ed6f7' },
    { nome: 'Roxo', cor: '#8e44ad' },
    { nome: 'Rosa', cor: '#ff6fb5' },
    { nome: 'Marrom', cor: '#8d5524' },
    { nome: 'Bege', cor: '#f8c291' },
    { nome: 'Cinza', cor: '#95a5a6' },
    { nome: 'Preto', cor: '#2d3436' },
    { nome: 'Branco', cor: '#ffffff' }
];

let ferramenta = 'pincel';
let corAtual = CORES[0].cor;
let tamanho = 18;
let figuraAtual = 'branco';
let pintou = false;
const historico = [];

// ---------- Desenhos para colorir ----------
function circulo(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke(); }
function elipse(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, rx, ry, rot || 0, 0, Math.PI * 2); c.stroke(); }
function poligono(c, pts) {
    c.beginPath();
    pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.closePath();
    c.stroke();
}
function bolinha(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }

const FIGURAS = [
    { id: 'branco', emoji: '📄', nome: 'Página em branco', fala: 'Desenhe o que você quiser!', desenhar: () => {} },
    { id: 'coracao', emoji: '❤️', nome: 'Coração', fala: 'Vamos pintar o coração!', desenhar: c => {
        const cx = 450, cy = 300, t = 250;
        c.beginPath();
        c.moveTo(cx, cy - t * 0.35);
        c.bezierCurveTo(cx, cy - t * 0.85, cx - t * 1.05, cy - t * 0.85, cx - t * 1.05, cy - t * 0.1);
        c.bezierCurveTo(cx - t * 1.05, cy + t * 0.45, cx - t * 0.3, cy + t * 0.7, cx, cy + t * 1.05);
        c.bezierCurveTo(cx + t * 0.3, cy + t * 0.7, cx + t * 1.05, cy + t * 0.45, cx + t * 1.05, cy - t * 0.1);
        c.bezierCurveTo(cx + t * 1.05, cy - t * 0.85, cx, cy - t * 0.85, cx, cy - t * 0.35);
        c.closePath();
        c.stroke();
        circulo(c, 360, 230, 30);
    } },
    { id: 'estrela', emoji: '⭐', nome: 'Estrela', fala: 'Vamos pintar a estrela!', desenhar: c => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const r = i % 2 ? 115 : 280, a = Math.PI / 5 * i - Math.PI / 2;
            pts.push([450 + r * Math.cos(a), 345 + r * Math.sin(a)]);
        }
        poligono(c, pts);
        circulo(c, 400, 330, 22); circulo(c, 500, 330, 22);
        c.beginPath(); c.arc(450, 370, 40, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    } },
    { id: 'sol', emoji: '☀️', nome: 'Sol', fala: 'Vamos pintar o sol!', desenhar: c => {
        const cx = 450, cy = 320;
        circulo(c, cx, cy, 140);
        for (let i = 0; i < 12; i++) {
            const a = Math.PI / 6 * i, b = 0.13;
            poligono(c, [
                [cx + 165 * Math.cos(a - b), cy + 165 * Math.sin(a - b)],
                [cx + 285 * Math.cos(a), cy + 285 * Math.sin(a)],
                [cx + 165 * Math.cos(a + b), cy + 165 * Math.sin(a + b)]
            ]);
        }
        bolinha(c, 400, 290, 14); bolinha(c, 500, 290, 14);
        c.beginPath(); c.arc(cx, 335, 60, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
    } },
    { id: 'casa', emoji: '🏠', nome: 'Casa', fala: 'Vamos pintar a casinha!', desenhar: c => {
        poligono(c, [[250, 330], [650, 330], [650, 600], [250, 600]]);
        poligono(c, [[210, 330], [450, 110], [690, 330]]);
        poligono(c, [[560, 200], [610, 200], [610, 120], [560, 120]]);
        poligono(c, [[400, 600], [500, 600], [500, 450], [400, 450]]);
        bolinha(c, 485, 525, 7);
        poligono(c, [[290, 380], [370, 380], [370, 460], [290, 460]]);
        c.beginPath(); c.moveTo(330, 380); c.lineTo(330, 460); c.moveTo(290, 420); c.lineTo(370, 420); c.stroke();
        poligono(c, [[530, 380], [610, 380], [610, 460], [530, 460]]);
        c.beginPath(); c.moveTo(570, 380); c.lineTo(570, 460); c.moveTo(530, 420); c.lineTo(610, 420); c.stroke();
        c.beginPath(); c.moveTo(40, 600); c.lineTo(860, 600); c.stroke();
    } },
    { id: 'flor', emoji: '🌸', nome: 'Flor', fala: 'Vamos pintar a flor!', desenhar: c => {
        const cx = 450, cy = 230;
        poligono(c, [[440, 300], [460, 300], [460, 620], [440, 620]]);
        elipse(c, 380, 480, 70, 30, -0.5);
        elipse(c, 520, 530, 70, 30, 0.5);
        for (let i = 0; i < 6; i++) {
            const a = Math.PI / 3 * i;
            elipse(c, cx + 105 * Math.cos(a), cy + 105 * Math.sin(a), 75, 50, a);
        }
        circulo(c, cx, cy, 60);
    } },
    { id: 'peixe', emoji: '🐟', nome: 'Peixe', fala: 'Vamos pintar o peixinho!', desenhar: c => {
        poligono(c, [[640, 320], [800, 200], [780, 320], [800, 440]]);
        elipse(c, 420, 320, 250, 160);
        poligono(c, [[360, 165], [470, 90], [520, 170]]);
        circulo(c, 260, 290, 30); bolinha(c, 255, 290, 12);
        c.beginPath(); c.arc(420, 320, 120, -0.5 * Math.PI, 0.5 * Math.PI); c.stroke();
        c.beginPath(); c.arc(420, 320, 60, -0.5 * Math.PI, 0.5 * Math.PI); c.stroke();
        circulo(c, 120, 140, 22); circulo(c, 90, 80, 14);
    } },
    { id: 'borboleta', emoji: '🦋', nome: 'Borboleta', fala: 'Vamos pintar a borboleta!', desenhar: c => {
        elipse(c, 305, 220, 145, 115, -0.4);
        elipse(c, 595, 220, 145, 115, 0.4);
        elipse(c, 330, 450, 110, 90, 0.4);
        elipse(c, 570, 450, 110, 90, -0.4);
        circulo(c, 290, 210, 45); circulo(c, 610, 210, 45);
        circulo(c, 335, 460, 32); circulo(c, 565, 460, 32);
        elipse(c, 450, 340, 32, 190);
        c.beginPath(); c.moveTo(440, 160); c.quadraticCurveTo(410, 80, 370, 60); c.moveTo(460, 160); c.quadraticCurveTo(490, 80, 530, 60); c.stroke();
        circulo(c, 365, 58, 14); circulo(c, 535, 58, 14);
    } },
    { id: 'arco', emoji: '🌈', nome: 'Arco-íris', fala: 'Vamos pintar o arco-íris!', desenhar: c => {
        const cx = 450, cy = 520;
        for (const r of [380, 330, 280, 230, 180, 130]) {
            c.beginPath(); c.arc(cx, cy, r, Math.PI, 0); c.stroke();
        }
        c.beginPath(); c.moveTo(cx - 380, cy); c.lineTo(cx - 130, cy); c.moveTo(cx + 130, cy); c.lineTo(cx + 380, cy); c.stroke();
        for (const x of [130, 770]) {
            c.beginPath();
            c.moveTo(x - 110, 590);
            c.arc(x - 70, 555, 45, 0.8 * Math.PI, 1.6 * Math.PI);
            c.arc(x, 520, 55, 1.15 * Math.PI, 1.9 * Math.PI);
            c.arc(x + 70, 555, 45, 1.4 * Math.PI, 0.2 * Math.PI);
            c.lineTo(x - 110, 590);
            c.closePath();
            c.stroke();
        }
    } },
    { id: 'sorvete', emoji: '🍦', nome: 'Sorvete', fala: 'Vamos pintar o sorvete!', desenhar: c => {
        poligono(c, [[330, 330], [570, 330], [450, 620]]);
        c.save();
        c.beginPath(); c.moveTo(330, 330); c.lineTo(570, 330); c.lineTo(450, 620); c.closePath(); c.clip();
        c.lineWidth = 4;
        for (let k = -6; k <= 6; k++) {
            c.beginPath(); c.moveTo(450 + k * 45 - 200, 330); c.lineTo(450 + k * 45 + 200, 730); c.stroke();
            c.beginPath(); c.moveTo(450 + k * 45 + 200, 330); c.lineTo(450 + k * 45 - 200, 730); c.stroke();
        }
        c.restore();
        c.beginPath(); c.arc(450, 290, 130, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(580, 330); c.lineTo(320, 330); c.closePath(); c.stroke();
        circulo(c, 450, 150, 95);
        circulo(c, 455, 40, 26);
    } },
    { id: 'gato', emoji: '🐱', nome: 'Gatinho', fala: 'Vamos pintar o gatinho!', desenhar: c => {
        poligono(c, [[290, 230], [300, 70], [400, 170]]);
        poligono(c, [[610, 230], [600, 70], [500, 170]]);
        elipse(c, 450, 300, 200, 170);
        elipse(c, 450, 560, 150, 75);
        elipse(c, 375, 270, 30, 40); elipse(c, 525, 270, 30, 40);
        bolinha(c, 380, 275, 12); bolinha(c, 530, 275, 12);
        poligono(c, [[430, 330], [470, 330], [450, 355]]);
        c.beginPath();
        c.moveTo(450, 355); c.quadraticCurveTo(450, 390, 415, 390);
        c.moveTo(450, 355); c.quadraticCurveTo(450, 390, 485, 390);
        c.moveTo(390, 340); c.lineTo(270, 320); c.moveTo(390, 355); c.lineTo(270, 370);
        c.moveTo(510, 340); c.lineTo(630, 320); c.moveTo(510, 355); c.lineTo(630, 370);
        c.stroke();
    } }
];

function desenharFigura(id) {
    const f = FIGURAS.find(x => x.id === id) || FIGURAS[0];
    figuraAtual = f.id;
    ctxL.clearRect(0, 0, W, H);
    ctxL.save();
    ctxL.strokeStyle = '#222';
    ctxL.fillStyle = '#222';
    ctxL.lineWidth = 7;
    ctxL.lineCap = 'round';
    ctxL.lineJoin = 'round';
    f.desenhar(ctxL);
    ctxL.restore();
}

// ---------- Desfazer ----------
function guardarPasso() {
    historico.push(ctxT.getImageData(0, 0, W, H));
    if (historico.length > 10) historico.shift();
}

function desfazer() {
    if (!historico.length) return;
    ctxT.putImageData(historico.pop(), 0, 0);
    if (typeof playClick === 'function') playClick();
}

// ---------- Pincel e borracha ----------
let tracando = false, ultimo = null;

function posicao(ev) {
    const r = tinta.getBoundingClientRect();
    return { x: (ev.clientX - r.left) * W / r.width, y: (ev.clientY - r.top) * H / r.height };
}

function traco(de, ate) {
    ctxT.save();
    ctxT.globalCompositeOperation = ferramenta === 'borracha' ? 'destination-out' : 'source-over';
    ctxT.strokeStyle = corAtual;
    ctxT.lineWidth = ferramenta === 'borracha' ? tamanho * 1.6 : tamanho;
    ctxT.lineCap = 'round';
    ctxT.lineJoin = 'round';
    ctxT.beginPath();
    ctxT.moveTo(de.x, de.y);
    ctxT.lineTo(ate.x + 0.01, ate.y);
    ctxT.stroke();
    ctxT.restore();
}

const papel = document.getElementById('desenho-papel');

papel.addEventListener('pointerdown', ev => {
    ev.preventDefault();
    const p = posicao(ev);
    if (ferramenta === 'balde') {
        guardarPasso();
        if (!baldinho(Math.floor(p.x), Math.floor(p.y))) historico.pop();
        return;
    }
    guardarPasso();
    tracando = true;
    ultimo = p;
    papel.setPointerCapture(ev.pointerId);
    traco(p, p);
    if (ferramenta === 'pincel') pintou = true;
});

papel.addEventListener('pointermove', ev => {
    if (!tracando) return;
    ev.preventDefault();
    const eventos = ev.getCoalescedEvents ? ev.getCoalescedEvents() : [ev];
    for (const e of eventos.length ? eventos : [ev]) {
        const p = posicao(e);
        traco(ultimo, p);
        ultimo = p;
    }
});

['pointerup', 'pointercancel'].forEach(t => papel.addEventListener(t, () => { tracando = false; ultimo = null; }));

// ---------- Balde: pinta a área tocada ----------
function hexParaRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function baldinho(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const img = ctxT.getImageData(0, 0, W, H);
    const d = img.data;
    const borda = ctxL.getImageData(0, 0, W, H).data;
    const i0 = (y * W + x) * 4;
    if (borda[i0 + 3] > 60) return false;              // tocou no contorno

    const sr = d[i0], sg = d[i0 + 1], sb = d[i0 + 2], sa = d[i0 + 3];
    const [nr, ng, nb] = hexParaRgb(corAtual);
    if (sa > 250 && Math.abs(sr - nr) < 4 && Math.abs(sg - ng) < 4 && Math.abs(sb - nb) < 4) return false;

    const TOL = 60;
    function igual(i) {
        if (borda[i + 3] > 60) return false;
        const a = d[i + 3];
        if (sa < 30) return a < 140;                    // área ainda sem tinta
        return Math.abs(a - sa) < TOL && Math.abs(d[i] - sr) < TOL && Math.abs(d[i + 1] - sg) < TOL && Math.abs(d[i + 2] - sb) < TOL;
    }
    const visto = new Uint8Array(W * H);
    const pilha = [x, y];
    while (pilha.length) {
        const py = pilha.pop(), px0 = pilha.pop();
        let px = px0;
        while (px >= 0 && !visto[py * W + px] && igual((py * W + px) * 4)) px--;
        px++;
        let cimaOk = false, baixoOk = false;
        while (px < W && !visto[py * W + px] && igual((py * W + px) * 4)) {
            const k = py * W + px, i = k * 4;
            visto[k] = 1;
            d[i] = nr; d[i + 1] = ng; d[i + 2] = nb; d[i + 3] = 255;
            if (py > 0) {
                const ok = !visto[k - W] && igual(i - W * 4);
                if (ok && !cimaOk) { pilha.push(px, py - 1); cimaOk = true; } else if (!ok) cimaOk = false;
            }
            if (py < H - 1) {
                const ok = !visto[k + W] && igual(i + W * 4);
                if (ok && !baixoOk) { pilha.push(px, py + 1); baixoOk = true; } else if (!ok) baixoOk = false;
            }
            px++;
        }
    }
    // Engorda 2 pixels por baixo do contorno para não sobrar fresta branca
    for (let passo = 0; passo < 2; passo++) {
        const novos = [];
        for (let k = 0; k < W * H; k++) {
            if (visto[k] !== 1) continue;
            const kx = k % W;
            for (const v of [k - 1, k + 1, k - W, k + W]) {
                if (v < 0 || v >= W * H || visto[v]) continue;
                if ((v === k - 1 && kx === 0) || (v === k + 1 && kx === W - 1)) continue;
                if (borda[v * 4 + 3] > 0) novos.push(v);
            }
        }
        for (const v of novos) {
            visto[v] = 1;
            const i = v * 4;
            d[i] = nr; d[i + 1] = ng; d[i + 2] = nb; d[i + 3] = 255;
        }
    }
    ctxT.putImageData(img, 0, 0);
    pintou = true;
    if (typeof playClick === 'function') playClick();
    return true;
}

// ---------- Botões ----------
function montarFiguras() {
    const caixa = document.getElementById('desenho-figuras');
    FIGURAS.forEach(f => {
        const b = document.createElement('button');
        b.className = 'desenho-figura' + (f.id === figuraAtual ? ' ativa' : '');
        b.dataset.figura = f.id;
        b.title = f.nome;
        b.innerHTML = '<span>' + f.emoji + '</span>';
        b.addEventListener('click', () => trocarFigura(f));
        caixa.appendChild(b);
    });
}

function trocarFigura(f) {
    document.querySelectorAll('.desenho-figura').forEach(b => b.classList.toggle('ativa', b.dataset.figura === f.id));
    ctxT.clearRect(0, 0, W, H);
    historico.length = 0;
    pintou = false;
    desenharFigura(f.id);
    if (f.id !== 'branco' && ferramenta === 'pincel') escolherFerramenta('balde', false);
    falar(f.fala);
}

function montarCores() {
    const caixa = document.getElementById('desenho-cores');
    CORES.forEach((c, i) => {
        const b = document.createElement('button');
        b.className = 'desenho-cor' + (i === 0 ? ' ativa' : '');
        b.style.background = c.cor;
        b.title = c.nome;
        b.addEventListener('click', () => {
            document.querySelectorAll('.desenho-cor').forEach(x => x.classList.remove('ativa'));
            b.classList.add('ativa');
            corAtual = c.cor;
            if (ferramenta === 'borracha') escolherFerramenta('pincel', false);
            falar(c.nome, { interromper: true });
        });
        caixa.appendChild(b);
    });
}

function escolherFerramenta(nome, comVoz) {
    ferramenta = nome;
    document.querySelectorAll('.desenho-ferramenta').forEach(b => b.classList.toggle('ativa', b.dataset.ferramenta === nome));
    papel.dataset.ferramenta = nome;
    if (!comVoz) return;
    if (typeof playClick === 'function') playClick();
    if (nome === 'balde') falar('Toque dentro do desenho para pintar.');
    else if (nome === 'borracha') falar('Passe o dedo para apagar.');
    else falar('Passe o dedo para pintar.');
}

document.querySelectorAll('.desenho-ferramenta').forEach(b =>
    b.addEventListener('click', () => escolherFerramenta(b.dataset.ferramenta, true)));

document.querySelectorAll('.desenho-tamanho').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.desenho-tamanho').forEach(x => x.classList.remove('ativa'));
    b.classList.add('ativa');
    tamanho = parseInt(b.dataset.tamanho, 10);
    if (ferramenta === 'balde') escolherFerramenta('pincel', false);
    if (typeof playClick === 'function') playClick();
}));

document.getElementById('btn-desfazer').addEventListener('click', desfazer);

document.getElementById('btn-limpar').addEventListener('click', () => {
    guardarPasso();
    ctxT.clearRect(0, 0, W, H);
    pintou = false;
    if (typeof playClick === 'function') playClick();
});

// Musiquinha de festa (sem contar como acerto no relatório dos pais)
function tocarFesta() {
    if (typeof playTone !== 'function') return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => playTone(f, 0.25, 'sine', 0.25), i * 120));
}

// ---------- Terminei: guarda na galeria e ganha prêmio ----------
const CHAVE_GALERIA = 'yoyo_desenhos';

function lerGaleria() {
    try { return JSON.parse(localStorage.getItem(CHAVE_GALERIA)) || []; } catch (e) { return []; }
}

function miniatura() {
    const c = document.createElement('canvas');
    c.width = 300; c.height = Math.round(300 * H / W);
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(tinta, 0, 0, c.width, c.height);
    x.drawImage(linhas, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.75);
}

function mostrarGaleria() {
    const lista = lerGaleria();
    const caixa = document.getElementById('desenho-galeria-caixa');
    const g = document.getElementById('desenho-galeria');
    caixa.hidden = !lista.length;
    g.innerHTML = '';
    lista.forEach(item => {
        const img = document.createElement('img');
        img.src = item.img;
        img.alt = 'Desenho';
        g.appendChild(img);
    });
}

document.getElementById('btn-terminei').addEventListener('click', () => {
    if (!pintou) {
        if (typeof playClick === 'function') playClick();
        falar('Pinte um pouquinho antes!');
        return;
    }
    const lista = lerGaleria();
    lista.unshift({ img: miniatura(), quando: Date.now() });
    while (lista.length > 8) lista.pop();
    try { localStorage.setItem(CHAVE_GALERIA, JSON.stringify(lista)); } catch (e) { lista.pop(); }
    mostrarGaleria();
    tocarFesta();
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(2);
    falar('Que lindo! Ficou muito bonito!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    pintou = false;
});

// ---------- Começo ----------
montarFiguras();
montarCores();
desenharFigura('branco');
mostrarGaleria();
papel.dataset.ferramenta = ferramenta;
setTimeout(() => falar('Escolha um desenho para colorir, ou desenhe o que quiser!'), 600);
