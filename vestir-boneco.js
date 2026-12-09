// ===== Vestir Boneco: desenho do boneco (estilo novo, aprovado em 08/12/2026) =====
// Tudo é calculado a partir de poucas medidas por tamanho (bebê, criança, adulto),
// então todas as roupas servem em todos. Área: 240 x 420, chão em y = 396.

const TAMANHOS = {
    crianca: { hx: 120, hy: 116, hrx: 58, hry: 54, neckY: 166, sY: 178, sW: 32, hipY: 258, hipW: 31, legW: 11, handY: 258 },
    bebe:    { hx: 120, hy: 196, hrx: 52, hry: 48, neckY: 240, sY: 250, sW: 30, hipY: 322, hipW: 34, legW: 13, handY: 318 },
    adulto:  { hx: 120, hy: 76,  hrx: 41, hry: 42, neckY: 114, sY: 130, sW: 39, hipY: 238, hipW: 32, legW: 12, handY: 244 },
};
const CHAO = 396;

const CORES_PELE = {
    clara:        { base: '#ffd9c4', sombra: '#f4b9a0', linha: '#d9967a' },
    morena_clara: { base: '#ebbb93', sombra: '#d99f75', linha: '#b07a54' },
    morena:       { base: '#c68a5c', sombra: '#a96f45', linha: '#7d4f2e' },
    negra:        { base: '#7e4c2f', sombra: '#66391f', linha: '#45240f' },
};

// Peças de cima: tipo de corte, cor, manga (0 sem, 0.42 curta, 0.95 comprida)
const TOPOS = {
    rosa:       { tipo: 'camiseta', cor: '#f48fb1', manga: 0.42 },
    verde:      { tipo: 'camiseta', cor: '#66bb6a', manga: 0.42 },
    azul:       { tipo: 'camiseta', cor: '#42a5f5', manga: 0.42 },
    amarela:    { tipo: 'camiseta', cor: '#ffd54f', manga: 0.42 },
    roxo:       { tipo: 'camiseta', cor: '#ab47bc', manga: 0.42 },
    vestido:    { tipo: 'vestido',  cor: '#ef5350', manga: 0.3 },
    camisa:     { tipo: 'camisa',   cor: '#eceff1', manga: 0.42 },
    casaco:     { tipo: 'casaco',   cor: '#5c6bc0', manga: 0.95 },
    moletom:    { tipo: 'moletom',  cor: '#78909c', manga: 0.95 },
    jaqueta:    { tipo: 'jaqueta',  cor: '#37474f', manga: 0.95 },
    capa_chuva: { tipo: 'capa',     cor: '#fdd835', manga: 0.95 },
    regata:     { tipo: 'regata',   cor: '#26c6da', manga: 0 },
    pijama:     { tipo: 'pijama',   cor: '#90caf9', manga: 0.95, estampa: 'estrelas' },
    _baixo:     { tipo: 'regata',   cor: '#ffffff', manga: 0 },
};
// Peças de baixo: até onde vão na perna (0 a 1), cor, estampa
const BAIXOS = {
    jeans:        { cor: '#4f6fb5', ate: 0.94, jeans: true },
    preto:        { cor: '#424242', ate: 0.94 },
    bege:         { cor: '#bcaaa4', ate: 0.94 },
    verde:        { cor: '#66bb6a', ate: 0.94 },
    vermelha:     { cor: '#ef5350', ate: 0.94 },
    calca_grossa: { cor: '#6d4c41', ate: 0.94, veludo: true, larga: 4 },
    legging:      { cor: '#26a69a', ate: 0.96, larga: -2 },
    calca_pijama: { cor: '#90caf9', ate: 0.94, estampa: 'estrelas' },
    short:        { cor: '#ff8a65', ate: 0.3 },
    bermuda:      { cor: '#8d6e63', ate: 0.55 },
    saia_longa:   { cor: '#ec407a', saia: 0.82 },
    _baixo_f:     { cor: '#f8bbd0', ate: 0.1 },
    _baixo_m:     { cor: '#90caf9', ate: 0.12 },
};
const SAPATOS = {
    tenis_branco: '#ffffff', tenis_fechado: '#42a5f5', bota_marrom: '#8d6e63', galocha: '#fdd835', sapatilha: '#f48fb1',
    chinelo: '#26c6da', sandalia: '#ab47bc', salto: '#e91e63', papete: '#7cb342', crocs: '#ff7043', pantufa: '#f8bbd0',
};

// Cores dos chapéus que podem ser pintados com o baldinho de tinta
const CORES_CABECA = { bone: '#1e88e5', boina: '#5c6bc0', gorro: '#e53935', cowboy: '#8d6e63', laco: '#ec407a' };

// O baldinho pode pintar esta peça?
function podePintar(etapa, id) {
    if (!id) return false;
    if (etapa === 'cabeca') return !!CORES_CABECA[id];
    if (etapa === 'tronco') return !!TOPOS[id];
    if (etapa === 'pernas') return !!BAIXOS[id];
    if (etapa === 'pes') return !!SAPATOS[id];
    return false;
}
function corOriginal(etapa, id) {
    if (etapa === 'cabeca') return CORES_CABECA[id];
    if (etapa === 'tronco') return TOPOS[id] && TOPOS[id].cor;
    if (etapa === 'pernas') return BAIXOS[id] && BAIXOS[id].cor;
    if (etapa === 'pes') return SAPATOS[id];
    return null;
}
const temEstampa = (x) => !!x && x !== 'lisa';

let uidBoneco = 0;

function clarear(hex, p) {
    const n = parseInt(hex.slice(1), 16);
    const f = (c) => Math.max(0, Math.min(255, Math.round(c + (p > 0 ? (255 - c) * p : c * p))));
    return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}

// Recorte só da cabeça (para os botões de penteado)
function viewBoxCabeca(p) {
    const T = TAMANHOS[p.tamanho] || TAMANHOS.crianca;
    const lado = T.hrx * 3.3;
    return (T.hx - lado / 2).toFixed(1) + ' ' + (T.hy - T.hry * 1.75).toFixed(1) + ' ' + lado.toFixed(1) + ' ' + lado.toFixed(1);
}

// cfg: { p: personagem, ap: {pele, cor, estilo}, estado: {cabeca, tronco, pernas, pes, acessorios}, expressao,
//        tinta: { cabeca|tronco|pernas|pes: { cor, estampa } } (opcional, vem do baldinho de tinta) }
function montarSvgBoneco(cfg) {
    const p = cfg.p;
    const ap = cfg.ap || {};
    const e = cfg.estado || {};
    const ti = cfg.tinta || {};
    const T = TAMANHOS[p.tamanho] || TAMANHOS.crianca;
    const pele = CORES_PELE[ap.pele] || CORES_PELE.clara;
    const cc = (typeof acharCorCabelo === 'function') ? acharCorCabelo(ap.cor) : '#6d4c41';
    const exp = cfg.expressao || 'neutral';
    const f = p.g === 'f';
    const id = 'q' + (++uidBoneco);
    const cx = 120;
    const H = (x, y) => (T.hx + x * T.hrx).toFixed(1) + ' ' + (T.hy + y * T.hry).toFixed(1);
    let defs = '', fundo = '', corpo = '', nGrad = 0;

    function volume(cor) { return vol(cor); }
    function vol(cor) {
        const gid = id + 'g' + (nGrad++);
        defs += '<linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stop-color="' + clarear(cor, 0.18) + '"/><stop offset="0.55" stop-color="' + cor + '"/><stop offset="1" stop-color="' + clarear(cor, -0.18) + '"/></linearGradient>';
        return 'url(#' + gid + ')';
    }
    function estampa(cor, tipo) {
        if (!tipo || tipo === 'lisa') return vol(cor);
        const pid = id + 'p' + (nGrad++);
        const claro = clarear(cor, 0.6);
        let d = '<rect width="16" height="16" fill="' + cor + '"/>';
        if (tipo === 'bolinhas') d += '<circle cx="4" cy="4" r="2.3" fill="' + claro + '"/><circle cx="12" cy="12" r="2.3" fill="' + claro + '"/>';
        if (tipo === 'listras') d += '<rect width="16" height="5" fill="' + claro + '"/><rect y="8" width="16" height="5" fill="' + claro + '"/>';
        if (tipo === 'estrelas') d += '<path d="M8 2 L9.6 6.2 L14 6.4 L10.5 9.1 L11.8 13.4 L8 10.9 L4.2 13.4 L5.5 9.1 L2 6.4 L6.4 6.2 Z" fill="#fff59d"/>';
        if (tipo === 'coracoes') d += '<path d="M8 13 C2 9 3 4 6 4 C7.2 4 8 5 8 6 C8 5 8.8 4 10 4 C13 4 14 9 8 13 Z" fill="' + claro + '"/>';
        if (tipo === 'veludo') d += '<rect x="2" width="2" height="16" fill="' + clarear(cor, -0.2) + '"/><rect x="10" width="2" height="16" fill="' + clarear(cor, -0.2) + '"/>';
        defs += '<pattern id="' + pid + '" width="16" height="16" patternUnits="userSpaceOnUse">' + d + '</pattern>';
        return 'url(#' + pid + ')';
    }
    const linha = (cor, w) => ' stroke="' + clarear(cor, -0.35) + '" stroke-width="' + (w || 2) + '" stroke-linejoin="round"';
    const legX = [cx - (T.legW + 3), cx + (T.legW + 3)];
    const pe = CHAO - 6;
    const ombro = [[cx - T.sW + 3, T.sY + 9], [cx + T.sW - 3, T.sY + 9]];
    const mao = [[cx - T.sW - 13, T.handY], [cx + T.sW + 13, T.handY]];
    const ponto = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const traco = (a, b, w, cor) => '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '" stroke="' + cor + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"/>';
    const mid = (T.sY + T.hipY) / 2;

    // peça de cima e de baixo (com roupa de baixo quando está vazio)
    let topo = TOPOS[e.tronco] || TOPOS._baixo;
    if (e.tronco && ti.tronco) topo = Object.assign({}, topo, ti.tronco.cor ? { cor: ti.tronco.cor } : {}, ti.tronco.estampa ? { estampa: ti.tronco.estampa } : {});
    const vestido = topo.tipo === 'vestido';
    let baixo = BAIXOS[e.pernas];
    if (!baixo && !vestido && p.tamanho !== 'bebe') baixo = f ? BAIXOS._baixo_f : BAIXOS._baixo_m;
    if (vestido) baixo = null;
    if (baixo && e.pernas && ti.pernas) baixo = Object.assign({}, baixo, ti.pernas.cor ? { cor: ti.pernas.cor } : {}, ti.pernas.estampa ? { estampa: ti.pernas.estampa, veludo: false } : {});

    // ---------- Sombra no chão ----------
    fundo += '<ellipse cx="' + cx + '" cy="' + (CHAO + 2) + '" rx="' + (T.hipW + 26) + '" ry="7" fill="#000" opacity="0.16"/>';

    // ---------- Cabelo de trás ----------
    if (['longo_liso', 'longo_ondas'].includes(ap.estilo)) {
        const o = ap.estilo === 'longo_ondas';
        fundo += '<path d="M' + H(-1.08, -0.1) + ' Q' + H(-1.22, 1.0) + ' ' + H(o ? -1.15 : -1.0, 2.05) + ' Q' + H(-0.6, 2.25) + ' ' + H(0, 2.0) + ' Q' + H(0.6, 2.25) + ' ' + H(o ? 1.15 : 1.0, 2.05) + ' Q' + H(1.22, 1.0) + ' ' + H(1.08, -0.1) + ' Z" fill="' + vol(cc) + '"' + linha(cc) + '/>';
    }

    // ---------- Pernas ----------
    legX.forEach(x => {
        corpo += traco([x, T.hipY - 6], [x, pe - 4], T.legW * 2 + 2, pele.linha);
        corpo += traco([x, T.hipY - 6], [x, pe - 4], T.legW * 2 - 1, pele.base);
    });
    if (p.tamanho === 'bebe' && !baixo && !vestido) {
        corpo += '<path d="M' + (cx - T.hipW - 2) + ' ' + (T.hipY - 14) + ' L' + (cx + T.hipW + 2) + ' ' + (T.hipY - 14) + ' Q' + (cx + T.hipW + 4) + ' ' + (T.hipY + 22) + ' ' + (cx + 6) + ' ' + (T.hipY + 26) + ' L' + (cx - 6) + ' ' + (T.hipY + 26) + ' Q' + (cx - T.hipW - 4) + ' ' + (T.hipY + 22) + ' ' + (cx - T.hipW - 2) + ' ' + (T.hipY - 14) + ' Z" fill="#fff" stroke="#b0bec5" stroke-width="2"/>';
    }

    // ---------- Calça / short / saia ----------
    if (baixo) {
        const cor = baixo.cor;
        const fill = baixo.veludo ? estampa(cor, 'veludo') : estampa(cor, baixo.estampa);
        if (baixo.saia) {
            const fim = T.hipY + (pe - T.hipY) * baixo.saia;
            corpo += '<path d="M' + (cx - T.hipW) + ' ' + (T.hipY - 16) + ' L' + (cx + T.hipW) + ' ' + (T.hipY - 16) + ' L' + (cx + T.hipW + 26) + ' ' + fim + ' Q' + cx + ' ' + (fim + 10) + ' ' + (cx - T.hipW - 26) + ' ' + fim + ' Z" fill="' + fill + '"' + linha(cor) + '/>';
            [-16, 0, 16].forEach(d => { corpo += '<path d="M' + (cx + d) + ' ' + (T.hipY - 10) + ' L' + (cx + d * 1.8) + ' ' + fim + '" stroke="' + clarear(cor, -0.25) + '" stroke-width="1.5" opacity="0.6"/>'; });
        } else {
            const w = T.legW * 2 + 3 + (baixo.larga || 0);
            legX.forEach(x => {
                const fim = [x, T.hipY - 6 + (pe - T.hipY) * baixo.ate];
                corpo += traco([x, T.hipY - 8], fim, w + 4, clarear(cor, -0.35));
                corpo += traco([x, T.hipY - 8], fim, w, temEstampa(baixo.estampa) || baixo.veludo ? fill : cor);
                if (baixo.ate > 0.4 && baixo.ate < 0.9) corpo += traco([x, fim[1] - 3], fim, w, clarear(cor, -0.15));
            });
            corpo += '<path d="M' + (cx - T.hipW) + ' ' + (T.hipY - 18) + ' L' + (cx + T.hipW) + ' ' + (T.hipY - 18) + ' L' + (cx + T.hipW - 3) + ' ' + (T.hipY + 8) + ' L' + (cx - T.hipW + 3) + ' ' + (T.hipY + 8) + ' Z" fill="' + fill + '"' + linha(cor) + '/>';
            if (baixo.jeans) {
                corpo += '<path d="M' + cx + ' ' + (T.hipY - 16) + ' L' + cx + ' ' + (T.hipY + 4) + '" stroke="#ffd54f" stroke-width="1.3" stroke-dasharray="3 2"/>';
                legX.forEach(x => { corpo += '<path d="M' + (x - 6) + ' ' + (T.hipY - 12) + ' Q' + x + ' ' + (T.hipY - 4) + ' ' + (x + 6) + ' ' + (T.hipY - 12) + '" stroke="#ffd54f" stroke-width="1.2" fill="none" stroke-dasharray="3 2"/>'; });
            }
        }
    }

    // ---------- Sapatos ----------
    if (e.pes && SAPATOS[e.pes]) {
        const cor = (ti.pes && ti.pes.cor) || SAPATOS[e.pes];
        const estPe = ti.pes && ti.pes.estampa;
        const vol = (c) => temEstampa(estPe) ? estampa(c, estPe) : volume(c);
        legX.forEach((x, i) => {
            const s = i ? 1 : -1;
            const w = T.legW;
            if (e.pes === 'bota_marrom' || e.pes === 'galocha') {
                corpo += '<path d="M' + (x - w - 3) + ' ' + (pe - 40) + ' L' + (x + w + 3) + ' ' + (pe - 40) + ' L' + (x + w + 3) + ' ' + (pe - 4) + ' Q' + (x + w + 8 * s + 4) + ' ' + (pe + 8) + ' ' + x + ' ' + (pe + 8) + ' Q' + (x - w - 6) + ' ' + (pe + 8) + ' ' + (x - w - 3) + ' ' + (pe - 4) + ' Z" fill="' + vol(cor) + '"' + linha(cor) + '/>';
                corpo += '<rect x="' + (x - w - 4) + '" y="' + (pe - 42) + '" width="' + (w * 2 + 8) + '" height="7" rx="3" fill="' + clarear(cor, -0.2) + '"/>';
                if (e.pes === 'galocha') corpo += '<path d="M' + (x - 4) + ' ' + (pe - 26) + ' Q' + (x - 7) + ' ' + (pe - 20) + ' ' + (x - 4) + ' ' + (pe - 17) + ' Q' + (x - 1) + ' ' + (pe - 20) + ' ' + (x - 4) + ' ' + (pe - 26) + ' Z" fill="#42a5f5"/>';
            } else if (e.pes === 'chinelo' || e.pes === 'sandalia' || e.pes === 'papete') {
                const sola = e.pes === 'papete' ? 7 : 5;
                corpo += '<ellipse cx="' + (x + 2 * s) + '" cy="' + (pe + 5) + '" rx="' + (w + 6) + '" ry="' + sola + '" fill="' + (e.pes === 'papete' ? '#33691e' : temEstampa(estPe) ? estampa(cor, estPe) : cor) + '"' + linha(cor) + '/>';
                if (e.pes === 'chinelo') corpo += '<path d="M' + (x - 7) + ' ' + (pe + 3) + ' L' + x + ' ' + (pe - 6) + ' L' + (x + 7) + ' ' + (pe + 3) + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
                else {
                    corpo += '<path d="M' + (x - w - 2) + ' ' + (pe - 2) + ' Q' + x + ' ' + (pe - 10) + ' ' + (x + w + 2) + ' ' + (pe - 2) + '" stroke="' + cor + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
                    corpo += '<path d="M' + (x - w) + ' ' + (pe - 14) + ' Q' + x + ' ' + (pe - 20) + ' ' + (x + w) + ' ' + (pe - 14) + '" stroke="' + cor + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
                }
            } else if (e.pes === 'salto') {
                corpo += '<path d="M' + (x - w - 2) + ' ' + (pe - 6) + ' Q' + x + ' ' + (pe - 12) + ' ' + (x + w + 2) + ' ' + (pe - 6) + ' L' + (x + 3) + ' ' + (pe + 8) + ' L' + (x - 3) + ' ' + (pe + 8) + ' Z" fill="' + vol(cor) + '"' + linha(cor) + '/>';
                corpo += '<rect x="' + (x + s * (w - 1) - 2) + '" y="' + (pe - 2) + '" width="4" height="12" rx="1.5" fill="' + clarear(cor, -0.3) + '"/>';
            } else {
                corpo += '<path d="M' + (x - w - 3) + ' ' + (pe - 8) + ' Q' + x + ' ' + (pe - 16) + ' ' + (x + w + 3) + ' ' + (pe - 8) + ' Q' + (x + w + 8) + ' ' + (pe + 7) + ' ' + x + ' ' + (pe + 8) + ' Q' + (x - w - 8) + ' ' + (pe + 7) + ' ' + (x - w - 3) + ' ' + (pe - 8) + ' Z" fill="' + vol(cor) + '"' + linha(cor, e.pes === 'tenis_branco' ? 2.5 : 2) + '/>';
                if (e.pes === 'tenis_branco' || e.pes === 'tenis_fechado') {
                    corpo += '<path d="M' + (x - w - 6) + ' ' + (pe + 4) + ' Q' + x + ' ' + (pe + 11) + ' ' + (x + w + 6) + ' ' + (pe + 4) + '" stroke="' + (e.pes === 'tenis_branco' ? '#bdbdbd' : '#fff') + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
                    corpo += '<path d="M' + (x - 5) + ' ' + (pe - 9) + ' L' + (x + 5) + ' ' + (pe - 6) + ' M' + (x - 5) + ' ' + (pe - 5) + ' L' + (x + 5) + ' ' + (pe - 2) + '" stroke="' + (e.pes === 'tenis_branco' ? '#90a4ae' : '#fff') + '" stroke-width="2" stroke-linecap="round"/>';
                }
                if (e.pes === 'sapatilha') corpo += '<circle cx="' + x + '" cy="' + (pe - 9) + '" r="3.5" fill="#fff"/>';
                if (e.pes === 'crocs') [-6, 0, 6].forEach(d => { corpo += '<circle cx="' + (x + d) + '" cy="' + (pe - 4) + '" r="1.8" fill="' + clarear(cor, -0.35) + '"/>'; });
                if (e.pes === 'pantufa') {
                    corpo += '<ellipse cx="' + (x - 6) + '" cy="' + (pe - 14) + '" rx="3.5" ry="7" fill="' + cor + '"' + linha(cor, 1.5) + '/><ellipse cx="' + (x + 6) + '" cy="' + (pe - 14) + '" rx="3.5" ry="7" fill="' + cor + '"' + linha(cor, 1.5) + '/>';
                    corpo += '<circle cx="' + (x - 4) + '" cy="' + (pe - 3) + '" r="1.5" fill="#3e2723"/><circle cx="' + (x + 4) + '" cy="' + (pe - 3) + '" r="1.5" fill="#3e2723"/><circle cx="' + x + '" cy="' + (pe + 1) + '" r="1.8" fill="#ec407a"/>';
                }
            }
        });
    }

    // ---------- Tronco (pele) e pescoço ----------
    corpo += '<path d="M' + (cx - T.sW) + ' ' + (T.sY + 4) + ' Q' + (cx - T.sW) + ' ' + T.sY + ' ' + (cx - T.sW + 10) + ' ' + T.sY + ' L' + (cx + T.sW - 10) + ' ' + T.sY + ' Q' + (cx + T.sW) + ' ' + T.sY + ' ' + (cx + T.sW) + ' ' + (T.sY + 4) + ' Q' + (cx + T.hipW + 3) + ' ' + mid + ' ' + (cx + T.hipW) + ' ' + (T.hipY - 4) + ' Q' + cx + ' ' + (T.hipY + 4) + ' ' + (cx - T.hipW) + ' ' + (T.hipY - 4) + ' Q' + (cx - T.hipW - 3) + ' ' + mid + ' ' + (cx - T.sW) + ' ' + (T.sY + 4) + ' Z" fill="' + vol(pele.base) + '" stroke="' + pele.linha + '" stroke-width="2"/>';
    corpo += '<rect x="' + (cx - 9) + '" y="' + (T.neckY - 6) + '" width="18" height="' + (T.sY - T.neckY + 10) + '" rx="8" fill="' + pele.sombra + '"/>';

    // ---------- Roupa de cima ----------
    const cor = topo.cor;
    const fillTopo = temEstampa(topo.estampa) ? estampa(cor, topo.estampa) : vol(cor);
    if (topo.tipo === 'moletom' || topo.tipo === 'capa') {
        // capuz atrás do pescoço
        corpo += '<path d="M' + (cx - 24) + ' ' + (T.sY + 4) + ' Q' + cx + ' ' + (T.sY - 18) + ' ' + (cx + 24) + ' ' + (T.sY + 4) + ' Z" fill="' + clarear(cor, -0.15) + '"' + linha(cor) + '/>';
    }
    const baixoT = vestido ? T.hipY + 62 : T.hipY + 4;
    const largB = vestido ? T.hipW + 30 : T.hipW + 2;
    const tx = topo.tipo === 'regata' ? 14 : 0;
    let d = 'M' + (cx - T.sW - 1 + tx) + ' ' + (T.sY + 2) + ' Q' + (cx - 10) + ' ' + (T.sY - 2) + ' ' + cx + ' ' + (T.sY + 8) + ' Q' + (cx + 10) + ' ' + (T.sY - 2) + ' ' + (cx + T.sW + 1 - tx) + ' ' + (T.sY + 2);
    if (tx) d += ' Q' + (cx + T.sW - 4) + ' ' + (T.sY + 26) + ' ' + (cx + T.sW + 1) + ' ' + (T.sY + 34);
    d += ' Q' + (cx + T.hipW + 4) + ' ' + mid + ' ' + (cx + (vestido ? T.hipW - 2 : T.hipW + 2)) + ' ' + (vestido ? T.hipY - 30 : T.hipY - 6);
    if (vestido) d += ' L' + (cx + largB) + ' ' + baixoT;
    d += ' Q' + cx + ' ' + (baixoT + 10) + ' ' + (cx - largB) + ' ' + baixoT;
    d += vestido ? ' L' + (cx - T.hipW + 2) + ' ' + (T.hipY - 30) : ' L' + (cx - T.hipW - 2) + ' ' + (T.hipY - 6);
    d += ' Q' + (cx - T.hipW - 4) + ' ' + mid + ' ';
    d += tx ? (cx - T.sW - 1) + ' ' + (T.sY + 34) + ' Q' + (cx - T.sW + 4) + ' ' + (T.sY + 26) + ' ' + (cx - T.sW - 1 + tx) + ' ' + (T.sY + 2) + ' Z' : (cx - T.sW - 1) + ' ' + (T.sY + 2) + ' Z';
    corpo += '<path d="' + d + '" fill="' + fillTopo + '"' + linha(cor) + '/>';
    const barra = (c) => '<rect x="' + (cx - T.hipW - 2) + '" y="' + (T.hipY - 4) + '" width="' + (T.hipW * 2 + 4) + '" height="9" rx="4" fill="' + c + '"/>';
    if (topo.tipo === 'casaco' || topo.tipo === 'jaqueta' || topo.tipo === 'capa') {
        const zip = topo.tipo === 'capa' ? null : clarear(cor, -0.4);
        if (zip) corpo += '<path d="M' + cx + ' ' + (T.sY + 8) + ' L' + cx + ' ' + (T.hipY + 6) + '" stroke="' + zip + '" stroke-width="2.5"/>';
        if (topo.tipo !== 'capa') corpo += '<rect x="' + (cx - 3) + '" y="' + (T.sY + 16) + '" width="6" height="9" rx="2" fill="#ffd54f"/>';
        if (topo.tipo === 'casaco') [-1, 1].forEach(s => { corpo += '<path d="M' + (cx + s * 8) + ' ' + (T.hipY - 26) + ' L' + (cx + s * 22) + ' ' + (T.hipY - 26) + ' L' + (cx + s * 22) + ' ' + (T.hipY - 12) + ' L' + (cx + s * 8) + ' ' + (T.hipY - 12) + ' Z" fill="' + clarear(cor, -0.12) + '" stroke="' + clarear(cor, -0.35) + '" stroke-width="1.5"/>'; });
        if (topo.tipo === 'jaqueta') {
            corpo += '<path d="M' + (cx - 16) + ' ' + T.sY + ' L' + (cx - 3) + ' ' + (T.sY + 22) + ' L' + (cx - 10) + ' ' + (T.sY + 26) + ' L' + (cx - 22) + ' ' + (T.sY + 4) + ' Z M' + (cx + 16) + ' ' + T.sY + ' L' + (cx + 3) + ' ' + (T.sY + 22) + ' L' + (cx + 10) + ' ' + (T.sY + 26) + ' L' + (cx + 22) + ' ' + (T.sY + 4) + ' Z" fill="' + clarear(cor, 0.25) + '"/>';
        }
        if (topo.tipo === 'capa') {
            [0.3, 0.5, 0.7].forEach(t => { corpo += '<rect x="' + (cx - 4) + '" y="' + (T.sY + (T.hipY - T.sY) * t) + '" width="8" height="5" rx="2" fill="#ef6c00"/>'; });
            corpo += '<path d="M' + (cx - T.sW + 6) + ' ' + (T.sY + 16) + ' Q' + (cx - T.sW + 3) + ' ' + mid + ' ' + (cx - T.sW + 6) + ' ' + (T.hipY - 10) + '" stroke="#fff" stroke-width="3" opacity="0.55" fill="none" stroke-linecap="round"/>';
        }
        corpo += barra(clarear(cor, -0.15));
    }
    if (topo.tipo === 'moletom') {
        corpo += '<path d="M' + (cx - 20) + ' ' + (T.hipY - 28) + ' L' + (cx + 20) + ' ' + (T.hipY - 28) + ' L' + (cx + 26) + ' ' + (T.hipY - 6) + ' L' + (cx - 26) + ' ' + (T.hipY - 6) + ' Z" fill="' + clarear(cor, -0.12) + '" stroke="' + clarear(cor, -0.35) + '" stroke-width="1.5"/>';
        corpo += '<path d="M' + (cx - 6) + ' ' + (T.sY + 6) + ' L' + (cx - 7) + ' ' + (T.sY + 30) + ' M' + (cx + 6) + ' ' + (T.sY + 6) + ' L' + (cx + 7) + ' ' + (T.sY + 30) + '" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';
        corpo += barra(clarear(cor, -0.15));
    }
    if (topo.tipo === 'camiseta' || topo.tipo === 'camisa' || topo.tipo === 'pijama') {
        corpo += '<path d="M' + (cx - 11) + ' ' + (T.sY + 1) + ' Q' + cx + ' ' + (T.sY + 14) + ' ' + (cx + 11) + ' ' + (T.sY + 1) + '" fill="none" stroke="' + clarear(cor, -0.3) + '" stroke-width="3"/>';
    }
    if (topo.tipo === 'camiseta') {
        corpo += '<path d="M' + (cx + 14) + ' ' + (T.sY + 30) + ' C' + (cx + 6) + ' ' + (T.sY + 24) + ' ' + (cx + 8) + ' ' + (T.sY + 17) + ' ' + (cx + 12) + ' ' + (T.sY + 17) + ' C' + (cx + 13.5) + ' ' + (T.sY + 17) + ' ' + (cx + 14) + ' ' + (T.sY + 19) + ' ' + (cx + 14) + ' ' + (T.sY + 20) + ' C' + (cx + 14) + ' ' + (T.sY + 19) + ' ' + (cx + 14.5) + ' ' + (T.sY + 17) + ' ' + (cx + 16) + ' ' + (T.sY + 17) + ' C' + (cx + 20) + ' ' + (T.sY + 17) + ' ' + (cx + 22) + ' ' + (T.sY + 24) + ' ' + (cx + 14) + ' ' + (T.sY + 30) + ' Z" fill="#fff" opacity="0.85"/>';
    }
    if (topo.tipo === 'camisa' || topo.tipo === 'pijama') {
        if (topo.tipo === 'camisa') corpo += '<path d="M' + (cx - 14) + ' ' + T.sY + ' L' + (cx - 2) + ' ' + (T.sY + 14) + ' L' + (cx - 4) + ' ' + (T.sY + 2) + ' Z M' + (cx + 14) + ' ' + T.sY + ' L' + (cx + 2) + ' ' + (T.sY + 14) + ' L' + (cx + 4) + ' ' + (T.sY + 2) + ' Z" fill="#fff" stroke="#90a4ae" stroke-width="1.5"/>';
        [0.35, 0.55, 0.75].forEach(t => { corpo += '<circle cx="' + cx + '" cy="' + (T.sY + (T.hipY - T.sY) * t) + '" r="2.2" fill="' + clarear(cor, -0.35) + '"/>'; });
    }
    if (vestido) {
        corpo += '<path d="M' + (cx - T.hipW + 1) + ' ' + (T.hipY - 32) + ' Q' + cx + ' ' + (T.hipY - 26) + ' ' + (cx + T.hipW - 1) + ' ' + (T.hipY - 32) + '" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>';
        corpo += '<path d="M' + (cx - 8) + ' ' + (T.hipY - 36) + ' L' + (cx - 1) + ' ' + (T.hipY - 30) + ' L' + (cx - 8) + ' ' + (T.hipY - 24) + ' Z M' + (cx + 8) + ' ' + (T.hipY - 36) + ' L' + (cx + 1) + ' ' + (T.hipY - 30) + ' L' + (cx + 8) + ' ' + (T.hipY - 24) + ' Z" fill="#fff"/>';
        for (let k = -2; k <= 2; k++) corpo += '<circle cx="' + (cx + k * (largB / 2.4)) + '" cy="' + (baixoT + 4 - Math.abs(k)) + '" r="5" fill="' + clarear(cor, -0.15) + '"/>';
    }

    // ---------- Cinto, colar e cachecol (por cima da roupa) ----------
    if (e.acessorios === 'cinto' && !vestido) {
        corpo += '<rect x="' + (cx - T.hipW - 1) + '" y="' + (T.hipY - 16) + '" width="' + (T.hipW * 2 + 2) + '" height="8" rx="3" fill="#5d4037" stroke="#3e2723" stroke-width="1.5"/>';
        corpo += '<rect x="' + (cx - 6) + '" y="' + (T.hipY - 18) + '" width="12" height="12" rx="2" fill="none" stroke="#ffd54f" stroke-width="3"/>';
    }
    if (e.acessorios === 'cola') {
        corpo += '<path d="M' + (cx - 18) + ' ' + (T.sY + 1) + ' Q' + cx + ' ' + (T.sY + 26) + ' ' + (cx + 18) + ' ' + (T.sY + 1) + '" fill="none" stroke="#ffd54f" stroke-width="2"/>';
        [[-14, 9], [-7, 15], [7, 15], [14, 9]].forEach(c => { corpo += '<circle cx="' + (cx + c[0]) + '" cy="' + (T.sY + c[1]) + '" r="3" fill="#f48fb1"/>'; });
        corpo += '<path d="M' + cx + ' ' + (T.sY + 17) + ' L' + (cx + 6) + ' ' + (T.sY + 24) + ' L' + cx + ' ' + (T.sY + 33) + ' L' + (cx - 6) + ' ' + (T.sY + 24) + ' Z" fill="#e91e63" stroke="#ad1457" stroke-width="1"/>';
    }
    if (e.acessorios === 'mochila') {
        corpo += traco([cx - T.sW + 8, T.sY + 2], [cx - T.sW + 6, T.hipY - 20], 6, '#43a047');
        corpo += traco([cx + T.sW - 8, T.sY + 2], [cx + T.sW - 6, T.hipY - 20], 6, '#43a047');
        fundo += '<rect x="' + (cx - T.sW - 8) + '" y="' + (T.sY - 6) + '" width="' + (T.sW * 2 + 16) + '" height="' + (T.hipY - T.sY - 10) + '" rx="12" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/>';
    }

    // ---------- Braços, mangas e mãos ----------
    [0, 1].forEach(i => {
        let b = traco(ombro[i], mao[i], T.legW * 2 - 2, pele.linha) + traco(ombro[i], mao[i], T.legW * 2 - 5, pele.base);
        if (topo.manga > 0) {
            const fim = ponto(ombro[i], mao[i], topo.manga);
            const larg = vestido ? T.legW * 2 + 8 : T.legW * 2 + 2;
            const fm = temEstampa(topo.estampa) ? estampa(cor, topo.estampa) : cor;
            b += traco(ombro[i], fim, larg + 3, clarear(cor, -0.35)) + traco(ombro[i], fim, larg, fm);
            if (topo.manga > 0.9) b += traco(ponto(ombro[i], mao[i], 0.86), fim, larg, clarear(cor, -0.15));
        }
        const mx = mao[i][0], my = mao[i][1] + 3;
        if (e.acessorios === 'luvas') {
            b += '<circle cx="' + mx + '" cy="' + my + '" r="' + (T.legW + 2) + '" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/>';
            b += '<rect x="' + (mx - T.legW) + '" y="' + (my - T.legW - 5) + '" width="' + (T.legW * 2) + '" height="6" rx="3" fill="#fff"/>';
        } else {
            b += '<circle cx="' + mx + '" cy="' + my + '" r="' + (T.legW - 1) + '" fill="' + pele.base + '" stroke="' + pele.linha + '" stroke-width="2"/>';
        }
        // relógio no braço esquerdo, pulseira no direito
        const pulso = ponto(ombro[i], mao[i], 0.8);
        if (e.acessorios === 'relogio' && i === 0) b += '<rect x="' + (pulso[0] - 9) + '" y="' + (pulso[1] - 4) + '" width="18" height="8" rx="3" fill="#5d4037"/><circle cx="' + pulso[0] + '" cy="' + pulso[1] + '" r="6" fill="#fff" stroke="#ffd54f" stroke-width="2.5"/><path d="M' + pulso[0] + ' ' + pulso[1] + ' l0 -3.5 M' + pulso[0] + ' ' + pulso[1] + ' l2.5 0" stroke="#333" stroke-width="1.3"/>';
        if (e.acessorios === 'pulseira' && i === 1) b += '<ellipse cx="' + pulso[0] + '" cy="' + pulso[1] + '" rx="10" ry="4" fill="none" stroke="#ffd54f" stroke-width="3.5"/><circle cx="' + pulso[0] + '" cy="' + (pulso[1] + 4) + '" r="3" fill="#e91e63"/>';
        // objetos nas mãos
        if (e.acessorios === 'ursinho' && i === 0) {
            const ux = mx, uy = my + 4;
            b += '<circle cx="' + (ux - 9) + '" cy="' + (uy - 20) + '" r="5.5" fill="#a1887f" stroke="#6d4c41" stroke-width="1.2"/><circle cx="' + (ux + 9) + '" cy="' + (uy - 20) + '" r="5.5" fill="#a1887f" stroke="#6d4c41" stroke-width="1.2"/>';
            b += '<ellipse cx="' + ux + '" cy="' + (uy + 10) + '" rx="13" ry="15" fill="#a1887f" stroke="#6d4c41" stroke-width="1.5"/><circle cx="' + ux + '" cy="' + (uy - 10) + '" r="12" fill="#a1887f" stroke="#6d4c41" stroke-width="1.5"/>';
            b += '<circle cx="' + (ux - 4) + '" cy="' + (uy - 12) + '" r="1.8" fill="#3e2723"/><circle cx="' + (ux + 4) + '" cy="' + (uy - 12) + '" r="1.8" fill="#3e2723"/><ellipse cx="' + ux + '" cy="' + (uy - 6) + '" rx="4.5" ry="3.2" fill="#d7ccc8"/><circle cx="' + ux + '" cy="' + (uy - 7) + '" r="1.5" fill="#3e2723"/><ellipse cx="' + ux + '" cy="' + (uy + 12) + '" rx="7" ry="8" fill="#d7ccc8"/>';
            b += '<circle cx="' + mx + '" cy="' + my + '" r="' + (T.legW - 1) + '" fill="' + pele.base + '" stroke="' + pele.linha + '" stroke-width="2"/>';
        }
        if (e.acessorios === 'biblia' && i === 0) {
            b += '<rect x="' + (mx - 14) + '" y="' + (my - 8) + '" width="26" height="34" rx="3" fill="#4e342e" stroke="#3e2723" stroke-width="1.5"/><rect x="' + (mx + 10) + '" y="' + (my - 6) + '" width="3" height="30" fill="#fff8e1"/>';
            b += '<path d="M' + (mx - 1) + ' ' + (my - 2) + ' L' + (mx - 1) + ' ' + (my + 20) + ' M' + (mx - 8) + ' ' + (my + 5) + ' L' + (mx + 6) + ' ' + (my + 5) + '" stroke="#ffd54f" stroke-width="3" stroke-linecap="round"/>';
            b += '<circle cx="' + mx + '" cy="' + my + '" r="' + (T.legW - 1) + '" fill="' + pele.base + '" stroke="' + pele.linha + '" stroke-width="2"/>';
        }
        if (e.acessorios === 'guarda_chuva' && i === 1) {
            const topoY = Math.max(16, T.hy - T.hry * 1.9);
            b += '<path d="M' + mx + ' ' + (my + 6) + ' L' + (mx + 6) + ' ' + (topoY + 26) + '" stroke="#5d4037" stroke-width="3.5" stroke-linecap="round"/>';
            b += '<path d="M' + mx + ' ' + (my + 6) + ' Q' + (mx - 7) + ' ' + (my + 18) + ' ' + (mx - 12) + ' ' + (my + 10) + '" stroke="#5d4037" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
            b += '<path d="M' + (mx - 46) + ' ' + (topoY + 32) + ' Q' + (mx + 6) + ' ' + (topoY - 22) + ' ' + (mx + 58) + ' ' + (topoY + 32) + ' Q' + (mx + 45) + ' ' + (topoY + 24) + ' ' + (mx + 32) + ' ' + (topoY + 32) + ' Q' + (mx + 19) + ' ' + (topoY + 24) + ' ' + (mx + 6) + ' ' + (topoY + 32) + ' Q' + (mx - 7) + ' ' + (topoY + 24) + ' ' + (mx - 20) + ' ' + (topoY + 32) + ' Q' + (mx - 33) + ' ' + (topoY + 24) + ' ' + (mx - 46) + ' ' + (topoY + 32) + ' Z" fill="' + estampa('#e53935', 'bolinhas') + '" stroke="#b71c1c" stroke-width="2"/>';
            b += '<circle cx="' + mx + '" cy="' + my + '" r="' + (T.legW - 1) + '" fill="' + pele.base + '" stroke="' + pele.linha + '" stroke-width="2"/>';
        }
        corpo += '<g class="' + (i ? 'braco-dir' : 'braco-esq') + '" style="transform-origin:' + ombro[i][0] + 'px ' + ombro[i][1] + 'px">' + b + '</g>';
    });
    if (e.acessorios === 'cachecol') {
        const c = '#e53935';
        corpo += '<path d="M' + (cx - 20) + ' ' + (T.sY - 6) + ' Q' + cx + ' ' + (T.sY + 6) + ' ' + (cx + 20) + ' ' + (T.sY - 6) + ' L' + (cx + 22) + ' ' + (T.sY + 6) + ' Q' + cx + ' ' + (T.sY + 18) + ' ' + (cx - 22) + ' ' + (T.sY + 6) + ' Z" fill="' + estampa(c, 'listras') + '"' + linha(c) + '/>';
        corpo += '<path d="M' + (cx + 8) + ' ' + (T.sY + 8) + ' L' + (cx + 18) + ' ' + (T.sY + 44) + ' L' + (cx + 4) + ' ' + (T.sY + 44) + ' Z" fill="' + estampa(c, 'listras') + '"' + linha(c) + '/>';
    }

    // ---------- Cabeça ----------
    let cab = '';
    [-1, 1].forEach(s => { cab += '<ellipse cx="' + (T.hx + s * T.hrx * 0.98) + '" cy="' + (T.hy + T.hry * 0.12) + '" rx="' + (T.hrx * 0.17) + '" ry="' + (T.hry * 0.22) + '" fill="' + pele.base + '" stroke="' + pele.linha + '" stroke-width="2"/>'; });
    if (p.id === 'mamae') [-1, 1].forEach(s => { cab += '<circle cx="' + (T.hx + s * T.hrx * 1.0) + '" cy="' + (T.hy + T.hry * 0.38) + '" r="4" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/>'; });
    cab += '<ellipse cx="' + T.hx + '" cy="' + T.hy + '" rx="' + T.hrx + '" ry="' + T.hry + '" fill="' + vol(pele.base) + '" stroke="' + pele.linha + '" stroke-width="2.2"/>';
    [-1, 1].forEach(s => { cab += '<ellipse cx="' + (T.hx + s * T.hrx * 0.58) + '" cy="' + (T.hy + T.hry * 0.4) + '" rx="' + (T.hrx * 0.16) + '" ry="' + (T.hry * 0.11) + '" fill="#ff8a80" opacity="0.45"/>'; });
    const ey = T.hy + T.hry * 0.1;
    const er = T.hrx * 0.17;
    if (exp === 'happy') {
        [-1, 1].forEach(s => { cab += '<path d="M' + (T.hx + s * T.hrx * 0.36 - er) + ' ' + (ey + 2) + ' Q' + (T.hx + s * T.hrx * 0.36) + ' ' + (ey - er * 1.3) + ' ' + (T.hx + s * T.hrx * 0.36 + er) + ' ' + (ey + 2) + '" stroke="#3e2723" stroke-width="3.5" fill="none" stroke-linecap="round"/>'; });
    } else {
        [-1, 1].forEach(s => {
            const ex = T.hx + s * T.hrx * 0.36;
            cab += '<ellipse cx="' + ex + '" cy="' + ey + '" rx="' + er + '" ry="' + (er * 1.18) + '" fill="#fff" stroke="' + pele.linha + '" stroke-width="1"/>';
            const olhaCima = exp === 'think' ? ' transform="translate(' + (er * 0.25) + ' ' + (-er * 0.35) + ')"' : '';
            cab += '<g class="pupila" data-max="' + (er * 0.38).toFixed(1) + '"' + olhaCima + '>' +
                '<circle cx="' + ex + '" cy="' + (ey + 1) + '" r="' + (er * 0.72) + '" fill="' + (p.olhos || '#6d4c41') + '"/>' +
                '<circle cx="' + ex + '" cy="' + (ey + 1) + '" r="' + (er * 0.38) + '" fill="#1b0f0a"/>' +
                '<circle cx="' + (ex - er * 0.28) + '" cy="' + (ey - er * 0.3) + '" r="' + (er * 0.24) + '" fill="#fff"/>' +
                '<circle cx="' + (ex + er * 0.25) + '" cy="' + (ey + er * 0.32) + '" r="' + (er * 0.1) + '" fill="#fff"/></g>';
            if (f) cab += '<path d="M' + (ex + s * er * 0.7) + ' ' + (ey - er * 0.9) + ' l' + (s * 5) + ' -4 M' + (ex + s * er * 0.95) + ' ' + (ey - er * 0.45) + ' l' + (s * 5) + ' -2" stroke="#3e2723" stroke-width="2" stroke-linecap="round"/>';
            cab += '<ellipse class="palpebra" cx="' + ex + '" cy="' + ey + '" rx="' + (er + 1) + '" ry="' + (er * 1.2 + 1) + '" fill="' + pele.base + '"/>';
        });
    }
    [-1, 1].forEach(s => {
        const bx = T.hx + s * T.hrx * 0.36, by = T.hy - T.hry * 0.2 - (exp === 'think' && s > 0 ? 5 : 0);
        cab += '<path d="M' + (bx - er) + ' ' + (by + 1) + ' Q' + bx + ' ' + (by - 4) + ' ' + (bx + er) + ' ' + (by + 1) + '" stroke="' + clarear(cc, -0.2) + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    });
    cab += '<path d="M' + (T.hx - 3) + ' ' + (T.hy + T.hry * 0.3) + ' Q' + T.hx + ' ' + (T.hy + T.hry * 0.36) + ' ' + (T.hx + 3) + ' ' + (T.hy + T.hry * 0.3) + '" stroke="' + pele.linha + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    const my = T.hy + T.hry * 0.52;
    if (exp === 'happy') {
        cab += '<path d="M' + (T.hx - 13) + ' ' + (my - 3) + ' Q' + T.hx + ' ' + (my + 17) + ' ' + (T.hx + 13) + ' ' + (my - 3) + ' Z" fill="#c62828" stroke="#8e1b1b" stroke-width="1.5"/>';
        cab += '<path d="M' + (T.hx - 6) + ' ' + (my + 6) + ' Q' + T.hx + ' ' + (my + 2) + ' ' + (T.hx + 6) + ' ' + (my + 6) + ' Q' + T.hx + ' ' + (my + 11) + ' ' + (T.hx - 6) + ' ' + (my + 6) + ' Z" fill="#ff8a80"/>';
    } else if (exp === 'think') {
        cab += '<ellipse cx="' + (T.hx + 6) + '" cy="' + (my + 2) + '" rx="4" ry="3.5" fill="#c62828"/>';
    } else {
        cab += '<path d="M' + (T.hx - 9) + ' ' + my + ' Q' + T.hx + ' ' + (my + 9) + ' ' + (T.hx + 9) + ' ' + my + '" stroke="#c62828" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    if (p.barba) {
        cab += '<path d="M' + H(-0.95, 0.15) + ' Q' + H(-0.9, 1.05) + ' ' + H(0, 1.12) + ' Q' + H(0.9, 1.05) + ' ' + H(0.95, 0.15) + ' Q' + H(0.7, 0.75) + ' ' + H(0.35, 0.72) + ' Q' + H(0, 0.85) + ' ' + H(-0.35, 0.72) + ' Q' + H(-0.7, 0.75) + ' ' + H(-0.95, 0.15) + ' Z" fill="' + vol(cc) + '"/>';
        cab += '<path d="M' + H(-0.3, 0.42) + ' Q' + H(0, 0.32) + ' ' + H(0.3, 0.42) + '" stroke="' + cc + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    }

    // ---------- Cabelo da frente (a franja nunca cobre os olhos) ----------
    const est = ap.estilo || 'curto';
    const fc = vol(cc), lc = linha(cc);
    const temChapeu = ['gorro', 'bone', 'cowboy', 'pirata'].includes(e.cabeca) || e.acessorios === 'touca';
    if (est !== 'careca') {
        if (est === 'curto' && !f) {
            cab += '<path d="M' + H(-1.02, -0.05) + ' C' + H(-1.12, -1.0) + ' ' + H(-0.4, -1.22) + ' ' + H(0.05, -1.16) + ' C' + H(0.6, -1.2) + ' ' + H(1.14, -0.95) + ' ' + H(1.02, -0.05) + ' L' + H(0.9, -0.1) + ' Q' + H(0.85, -0.45) + ' ' + H(0.6, -0.5) + ' L' + H(0.45, -0.38) + ' L' + H(0.3, -0.55) + ' L' + H(0.1, -0.4) + ' L' + H(-0.1, -0.56) + ' L' + H(-0.3, -0.4) + ' L' + H(-0.5, -0.55) + ' Q' + H(-0.85, -0.45) + ' ' + H(-0.9, -0.1) + ' Z" fill="' + fc + '"' + lc + '/>';
        } else {
            cab += '<path d="M' + H(-1.06, 0.3) + ' C' + H(-1.16, -0.95) + ' ' + H(-0.45, -1.22) + ' ' + H(0, -1.16) + ' C' + H(0.45, -1.22) + ' ' + H(1.16, -0.95) + ' ' + H(1.06, 0.3) + ' L' + H(0.9, 0.3) + ' Q' + H(0.92, -0.2) + ' ' + H(0.7, -0.42) + ' Q' + H(0.45, -0.3) + ' ' + H(0.25, -0.46) + ' Q' + H(0, -0.32) + ' ' + H(-0.22, -0.48) + ' Q' + H(-0.48, -0.3) + ' ' + H(-0.7, -0.42) + ' Q' + H(-0.92, -0.2) + ' ' + H(-0.9, 0.3) + ' Z" fill="' + fc + '"' + lc + '/>';
        }
        if (est === 'curto' && f) cab += '<path d="M' + H(-1.06, 0.2) + ' Q' + H(-1.12, 0.6) + ' ' + H(-0.85, 0.72) + ' L' + H(-0.88, 0.2) + ' Z M' + H(1.06, 0.2) + ' Q' + H(1.12, 0.6) + ' ' + H(0.85, 0.72) + ' L' + H(0.88, 0.2) + ' Z" fill="' + fc + '"/>';
        if (est === 'rabo_cavalo') {
            cab = '<path d="M' + H(0.8, -0.7) + ' Q' + H(1.7, -0.4) + ' ' + H(1.45, 0.9) + ' Q' + H(1.35, 1.25) + ' ' + H(1.15, 1.05) + ' Q' + H(1.3, 0.3) + ' ' + H(0.85, -0.2) + ' Z" fill="' + fc + '"' + lc + '/>' + cab;
            cab += '<circle cx="' + (T.hx + T.hrx * 0.95) + '" cy="' + (T.hy - T.hry * 0.62) + '" r="6" fill="#ec407a" stroke="#ad1457" stroke-width="1.5"/>';
        }
        if (est === 'cocar' && !temChapeu) {
            cab = '<circle cx="' + T.hx + '" cy="' + (T.hy - T.hry * 1.18) + '" r="' + (T.hrx * 0.38) + '" fill="' + fc + '"' + lc + '/>' + cab;
        }
        if (est === 'tranca') {
            for (let k = 0; k < 7; k++) cab += '<ellipse cx="' + (T.hx + T.hrx * (1.0 + (k % 2 ? 0.05 : -0.05))) + '" cy="' + (T.hy + T.hry * (0.35 + k * 0.24)) + '" rx="' + (T.hrx * 0.16) + '" ry="' + (T.hry * 0.15) + '" fill="' + fc + '"' + lc + '/>';
            cab += '<circle cx="' + (T.hx + T.hrx) + '" cy="' + (T.hy + T.hry * 2.08) + '" r="5" fill="#ec407a"/>';
        }
        if (est === 'cacheado') {
            let cachos = '';
            for (let a = 170; a <= 370; a += 22) {
                const rad = a * Math.PI / 180;
                cachos += '<circle cx="' + (T.hx + Math.cos(rad) * T.hrx * 1.02).toFixed(1) + '" cy="' + (T.hy - T.hry * 0.1 + Math.sin(rad) * T.hry).toFixed(1) + '" r="' + (T.hrx * 0.27).toFixed(1) + '" fill="' + fc + '"' + lc + '/>';
            }
            [[-1.08, 0.35], [1.08, 0.35], [-1.0, 0.7], [1.0, 0.7]].forEach(c => { cachos += '<circle cx="' + (T.hx + c[0] * T.hrx) + '" cy="' + (T.hy + c[1] * T.hry) + '" r="' + (T.hrx * 0.22).toFixed(1) + '" fill="' + fc + '"' + lc + '/>'; });
            cab = cachos + cab;
        }
        if (est === 'longo_ondas') {
            [-1, 1].forEach(s => { cab += '<path d="M' + H(s * 1.02, 0.4) + ' Q' + H(s * 1.12, 0.8) + ' ' + H(s * 0.98, 1.1) + ' Q' + H(s * 1.1, 1.4) + ' ' + H(s * 0.98, 1.7) + '" stroke="' + clarear(cc, 0.2) + '" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>'; });
        }
    } else if (p.tamanho === 'bebe' && !temChapeu) {
        cab += '<path d="M' + H(-0.1, -0.98) + ' Q' + H(0.1, -1.45) + ' ' + H(0.3, -1.1) + ' Q' + H(0.1, -1.25) + ' ' + H(0.05, -0.98) + '" stroke="' + cc + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    }

    // ---------- Chapéus e enfeites ----------
    const tc = ti.cabeca || {};
    const corCab = (id) => tc.cor || CORES_CABECA[id];
    const fillCab = (c, padrao) => { const x = tc.estampa || padrao; return temEstampa(x) ? estampa(c, x) : vol(c); };
    const gorro = (c, faixa, pintado) => {
        let g = '<path d="M' + H(-1.08, -0.22) + ' C' + H(-1.1, -1.55) + ' ' + H(1.1, -1.55) + ' ' + H(1.08, -0.22) + ' Z" fill="' + (pintado ? fillCab(c) : vol(c)) + '"' + linha(c) + '/>';
        for (let k = -2; k <= 2; k++) g += '<path d="M' + H(k * 0.32, -1.18 + Math.abs(k) * 0.06) + ' L' + H(k * 0.36, -0.4) + '" stroke="' + clarear(c, -0.2) + '" stroke-width="2" opacity="0.6"/>';
        g += '<rect x="' + (T.hx - T.hrx * 1.12) + '" y="' + (T.hy - T.hry * 0.48) + '" width="' + (T.hrx * 2.24) + '" height="' + (T.hry * 0.3) + '" rx="' + (T.hry * 0.15) + '" fill="' + faixa + '" stroke="' + clarear(faixa, -0.2) + '" stroke-width="1.5"/>';
        g += '<circle cx="' + T.hx + '" cy="' + (T.hy - T.hry * 1.32) + '" r="' + (T.hrx * 0.22) + '" fill="' + faixa + '" stroke="' + clarear(faixa, -0.2) + '" stroke-width="1.5"/>';
        return g;
    };
    if (e.acessorios === 'touca' && e.cabeca !== 'gorro') cab += gorro('#66bb6a', '#fff59d');
    switch (e.cabeca) {
        case 'gorro': cab += gorro(corCab('gorro'), '#ffffff', true); break;
        case 'bone': {
            const c = corCab('bone');
            cab += '<path d="M' + H(-1.04, -0.3) + ' C' + H(-1.06, -1.45) + ' ' + H(1.06, -1.45) + ' ' + H(1.04, -0.3) + ' Z" fill="' + fillCab(c) + '"' + linha(c) + '/>';
            cab += '<ellipse cx="' + T.hx + '" cy="' + (T.hy - T.hry * 0.32) + '" rx="' + (T.hrx * 1.15) + '" ry="' + (T.hry * 0.17) + '" fill="' + clarear(c, -0.18) + '"' + linha(c) + '/>';
            cab += '<circle cx="' + T.hx + '" cy="' + (T.hy - T.hry * 1.15) + '" r="4" fill="' + clarear(c, -0.3) + '"/>';
            cab += '<path d="M' + H(-0.25, -0.75) + ' L' + H(0, -0.95) + ' L' + H(0.25, -0.75) + '" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>';
            break;
        }
        case 'boina': {
            const c = corCab('boina');
            cab += '<path d="M' + H(-1.15, -0.62) + ' Q' + H(-1.0, -1.35) + ' ' + H(0.1, -1.32) + ' Q' + H(1.25, -1.25) + ' ' + H(1.12, -0.62) + ' Q' + H(0, -0.45) + ' ' + H(-1.15, -0.62) + ' Z" fill="' + fillCab(c) + '"' + linha(c) + '/>';
            cab += '<circle cx="' + (T.hx + T.hrx * 0.1) + '" cy="' + (T.hy - T.hry * 1.35) + '" r="4" fill="' + clarear(c, -0.3) + '"/>';
            break;
        }
        case 'cowboy': {
            const c = corCab('cowboy');
            cab += '<path d="M' + H(-0.62, -0.6) + ' Q' + H(-0.7, -1.6) + ' ' + H(0, -1.45) + ' Q' + H(0.7, -1.6) + ' ' + H(0.62, -0.6) + ' Z" fill="' + fillCab(c) + '"' + linha(c) + '/>';
            cab += '<rect x="' + (T.hx - T.hrx * 0.64) + '" y="' + (T.hy - T.hry * 0.82) + '" width="' + (T.hrx * 1.28) + '" height="7" fill="#5d4037"/>';
            cab += '<path d="M' + H(-1.5, -0.62) + ' Q' + H(-1.45, -0.9) + ' ' + H(-1.2, -0.72) + ' Q' + H(0, -0.45) + ' ' + H(1.2, -0.72) + ' Q' + H(1.45, -0.9) + ' ' + H(1.5, -0.62) + ' Q' + H(0, -0.25) + ' ' + H(-1.5, -0.62) + ' Z" fill="' + clarear(c, -0.1) + '"' + linha(c) + '/>';
            break;
        }
        case 'pirata': {
            cab += '<path d="M' + H(-1.3, -0.5) + ' Q' + H(-1.0, -1.6) + ' ' + H(0, -1.35) + ' Q' + H(1.0, -1.6) + ' ' + H(1.3, -0.5) + ' Q' + H(0, -0.75) + ' ' + H(-1.3, -0.5) + ' Z" fill="#263238" stroke="#000" stroke-width="2"/>';
            cab += '<circle cx="' + T.hx + '" cy="' + (T.hy - T.hry * 1.0) + '" r="' + (T.hrx * 0.16) + '" fill="#fff"/><circle cx="' + (T.hx - 2) + '" cy="' + (T.hy - T.hry * 1.02) + '" r="1.5" fill="#263238"/><circle cx="' + (T.hx + 2) + '" cy="' + (T.hy - T.hry * 1.02) + '" r="1.5" fill="#263238"/>';
            cab += '<path d="M' + H(-0.25, -0.72) + ' L' + H(0.25, -0.86) + ' M' + H(-0.25, -0.86) + ' L' + H(0.25, -0.72) + '" stroke="#fff" stroke-width="2"/>';
            break;
        }
        case 'coroa': {
            cab += '<path d="M' + H(-0.62, -0.72) + ' L' + H(-0.7, -1.38) + ' L' + H(-0.35, -1.02) + ' L' + H(0, -1.55) + ' L' + H(0.35, -1.02) + ' L' + H(0.7, -1.38) + ' L' + H(0.62, -0.72) + ' Z" fill="' + vol('#ffca28') + '" stroke="#f57f17" stroke-width="2" stroke-linejoin="round"/>';
            cab += '<circle cx="' + T.hx + '" cy="' + (T.hy - T.hry * 1.05) + '" r="4.5" fill="#e91e63"/><circle cx="' + (T.hx - T.hrx * 0.4) + '" cy="' + (T.hy - T.hry * 0.92) + '" r="3" fill="#42a5f5"/><circle cx="' + (T.hx + T.hrx * 0.4) + '" cy="' + (T.hy - T.hry * 0.92) + '" r="3" fill="#66bb6a"/>';
            break;
        }
        case 'flores': {
            [[-0.8, -0.72, '#f48fb1'], [-0.4, -1.02, '#ce93d8'], [0, -1.12, '#fff176'], [0.4, -1.02, '#81d4fa'], [0.8, -0.72, '#a5d6a7']].forEach(([x, y, c]) => {
                const fx = T.hx + x * T.hrx, fy = T.hy + y * T.hry;
                for (let k = 0; k < 5; k++) { const a = k * 1.2566; cab += '<circle cx="' + (fx + Math.cos(a) * 5).toFixed(1) + '" cy="' + (fy + Math.sin(a) * 5).toFixed(1) + '" r="4.2" fill="' + c + '"/>'; }
                cab += '<circle cx="' + fx + '" cy="' + fy + '" r="3" fill="#ffb300"/>';
            });
            break;
        }
        case 'laco': {
            const c = corCab('laco'), bx = T.hx + T.hrx * 0.55, by = T.hy - T.hry * 0.92;
            cab += '<path d="M' + bx + ' ' + by + ' L' + (bx - 20) + ' ' + (by - 13) + ' Q' + (bx - 25) + ' ' + by + ' ' + (bx - 20) + ' ' + (by + 13) + ' Z M' + bx + ' ' + by + ' L' + (bx + 20) + ' ' + (by - 13) + ' Q' + (bx + 25) + ' ' + by + ' ' + (bx + 20) + ' ' + (by + 13) + ' Z" fill="' + fillCab(c, 'bolinhas') + '"' + linha(c) + '/>';
            cab += '<circle cx="' + bx + '" cy="' + by + '" r="6" fill="' + c + '"' + linha(c) + '/>';
            break;
        }
        case 'orelhas': {
            cab += '<path d="M' + H(-0.95, -0.7) + ' Q' + H(0, -1.32) + ' ' + H(0.95, -0.7) + '" stroke="#ec407a" stroke-width="5" fill="none" stroke-linecap="round"/>';
            [-1, 1].forEach(s => {
                cab += '<path d="M' + H(s * 0.85, -0.78) + ' L' + H(s * 0.95, -1.5) + ' L' + H(s * 0.35, -1.08) + ' Z" fill="' + fc + '"' + lc + '/>';
                cab += '<path d="M' + H(s * 0.78, -0.92) + ' L' + H(s * 0.86, -1.32) + ' L' + H(s * 0.5, -1.08) + ' Z" fill="#f48fb1"/>';
            });
            break;
        }
    }
    if (e.acessorios === 'oculos') {
        [-1, 1].forEach(s => { cab += '<rect x="' + (T.hx + s * T.hrx * 0.36 - er * 1.35) + '" y="' + (ey - er * 1.1) + '" width="' + (er * 2.7) + '" height="' + (er * 2.1) + '" rx="' + (er * 0.8) + '" fill="#263238" opacity="0.85" stroke="#ff4081" stroke-width="3"/>'; });
        cab += '<path d="M' + (T.hx - T.hrx * 0.36 + er * 1.35) + ' ' + (ey - 2) + ' L' + (T.hx + T.hrx * 0.36 - er * 1.35) + ' ' + (ey - 2) + '" stroke="#ff4081" stroke-width="3"/>';
        [-1, 1].forEach(s => { cab += '<path d="M' + (T.hx + s * T.hrx * 0.25) + ' ' + (ey - er * 0.7) + ' l' + (s * -4) + ' 6" stroke="#fff" stroke-width="2" opacity="0.7" stroke-linecap="round"/>'; });
    }

    return '<defs>' + defs + '</defs>' + fundo + '<g class="corpo">' + corpo + '</g><g class="cabeca">' + cab + '</g>';
}
