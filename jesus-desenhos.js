// ===== Meu Amigo Jesus: desenhos (Jesus, pessoas e cenários) =====
// Tudo em SVG simples e leve (notebook antigo). Área do cenário: 960 x 400.
// Regra: posição sempre no atributo transform do <g> de fora; as animações em
// CSS ficam num <g> de dentro (senão o CSS apaga a posição).
// Pés dos personagens perto de y = 335 (o topo e o pé do cenário podem ser cortados).

const JD = (function () {
    let uid = 0;

    // Alvos (o que a Yoyo toca) ficam em 3 camadas: posição (atributo) >
    // "mover" (o CSS move a cada etapa) > "alvo" (pulsa e recebe o toque)
    function g(x, y, s, conteudo, cls, extra) {
        let dentro = conteudo;
        if (cls && /(^|\s)alvo(\s|$)/.test(cls)) {
            const nome = cls.replace(/(^|\s)alvo(\s|$)/, ' ').trim();
            dentro = '<g class="mover ' + nome + '"><g class="alvo">' + conteudo + '</g></g>';
        } else if (cls) {
            dentro = '<g class="' + cls + '">' + conteudo + '</g>';
        }
        return '<g transform="translate(' + x + ' ' + y + ')' + (s && s !== 1 ? ' scale(' + s + ')' : '') + '"' + (extra || '') + '>' + dentro + '</g>';
    }
    function grad(id, cores, horizontal) {
        return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '">' +
            cores.map((c, i) => '<stop offset="' + (i / (cores.length - 1)).toFixed(2) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
    }
    function radial(id, cor, op) {
        return '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + cor + '" stop-opacity="' + (op || 0.9) + '"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></radialGradient>';
    }
    function braco(ox, oy, cx, cy, hx, hy, roupa, contorno, pele, grossura) {
        const w = grossura || 10;
        const d = 'M' + ox + ' ' + oy + ' Q' + cx + ' ' + cy + ' ' + hx + ' ' + hy;
        return '<path d="' + d + '" fill="none" stroke="' + contorno + '" stroke-width="' + (w + 3) + '" stroke-linecap="round"/>' +
            '<path d="' + d + '" fill="none" stroke="' + roupa + '" stroke-width="' + w + '" stroke-linecap="round"/>' +
            '<circle cx="' + hx + '" cy="' + hy + '" r="' + (w * 0.5) + '" fill="' + pele + '"/>';
    }

    // ---------- Jesus ----------
    // Pés em (0,0), altura ~170. Poses: normal, abraco, aceno, ora, chama
    const PELE_J = '#d9a066', PELE_J_S = '#c08850', CABELO_J = '#5d4037';
    const BRACOS_J = {
        normal: [[-30, -92, -31, -68], [30, -92, 31, -68]],
        abraco: [[-44, -112, -62, -126], [44, -112, 62, -126]],
        aceno:  [[-30, -92, -31, -68], [36, -122, 40, -152]],
        ora:    [[-30, -96, -4, -114], [30, -96, 4, -114]],
        chama:  [[-30, -92, -31, -68], [40, -104, 58, -114]]
    };
    function jesus(pose, opcoes) {
        opcoes = opcoes || {};
        const b = BRACOS_J[pose] || BRACOS_J.normal;
        let s = '';
        if (opcoes.brilho) s += '<circle cx="0" cy="-90" r="120" fill="url(#' + opcoes.brilho + ')"/>';
        // cabelo de trás
        s += '<path d="M-21 -142 Q-24 -110 -16 -106 L16 -106 Q24 -110 21 -142 Q20 -166 0 -166 Q-20 -166 -21 -142Z" fill="' + CABELO_J + '"/>';
        // pés
        s += '<ellipse cx="-12" cy="-3" rx="9" ry="4" fill="' + PELE_J + '"/><ellipse cx="12" cy="-3" rx="9" ry="4" fill="' + PELE_J + '"/>' +
            '<path d="M-19 -4 L-5 -4 M5 -4 L19 -4" stroke="#8d6e63" stroke-width="2"/>';
        // túnica branca
        s += '<path d="M-22 -120 Q-31 -62 -37 -7 Q0 -2 37 -7 Q31 -62 22 -120 Q0 -127 -22 -120Z" fill="#fdfdfd" stroke="#cfd8dc" stroke-width="2"/>' +
            '<path d="M-6 -60 Q-8 -30 -10 -8 M8 -60 Q10 -30 12 -8" stroke="#eceff1" stroke-width="3" fill="none"/>';
        // faixa azul (manto)
        s += '<path d="M12 -122 L25 -117 Q6 -84 -24 -48 L-31 -58 Q-2 -90 12 -122Z" fill="#1e88e5"/>';
        // cinto
        s += '<path d="M-28 -72 Q0 -66 28 -72" stroke="#a1887f" stroke-width="4" fill="none" stroke-linecap="round"/>';
        // braços
        s += braco(-20, -114, b[0][0], b[0][1], b[0][2], b[0][3], '#fdfdfd', '#cfd8dc', PELE_J);
        s += braco(20, -114, b[1][0], b[1][1], b[1][2], b[1][3], '#fdfdfd', '#cfd8dc', PELE_J);
        // pescoço e cabeça
        s += '<rect x="-5" y="-128" width="10" height="9" fill="' + PELE_J_S + '"/>';
        s += '<ellipse cx="0" cy="-143" rx="16" ry="18" fill="' + PELE_J + '"/>';
        // barba curta
        s += '<path d="M-15 -142 Q-15 -122 0 -121 Q15 -122 15 -142 Q12 -131 0 -130 Q-12 -131 -15 -142Z" fill="' + CABELO_J + '"/>';
        // franja
        s += '<path d="M-17 -146 Q-15 -163 0 -162 Q15 -163 17 -146 Q9 -156 0 -154 Q-9 -156 -17 -146Z" fill="' + CABELO_J + '"/>';
        // rosto
        s += '<ellipse cx="-6" cy="-145" rx="2.2" ry="2.8" fill="#3e2723"/><ellipse cx="6" cy="-145" rx="2.2" ry="2.8" fill="#3e2723"/>' +
            '<circle cx="-5.3" cy="-146" r="0.8" fill="#fff"/><circle cx="6.7" cy="-146" r="0.8" fill="#fff"/>' +
            '<path d="M-9 -151 Q-6 -153 -3 -151 M3 -151 Q6 -153 9 -151" stroke="#4e342e" stroke-width="1.3" fill="none"/>' +
            '<path d="M-6 -134 Q0 -129 6 -134" stroke="#fff3e0" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
            '<circle cx="-11" cy="-138" r="3" fill="#ef9a9a" opacity="0.45"/><circle cx="11" cy="-138" r="3" fill="#ef9a9a" opacity="0.45"/>';
        return s;
    }

    // ---------- Pessoas ----------
    // o: { h, pele, roupa, cabelo, menina, lenco, barba, pose, alt, olhosFechados, cajado, sorriso }
    const PELES = ['#e0ac80', '#c68a5c', '#d9a066', '#a8714a', '#f0c8a0'];
    function pessoa(o) {
        const h = o.h || 140, r = h * 0.12, hy = -h + r, ombro = -h + 2.2 * r, larg = h * 0.13;
        const pele = o.pele || PELES[0], roupa = o.roupa || '#8d6e63', cab = o.cabelo || '#4e342e';
        const cont = '#00000022';
        let s = '';
        if (o.cachos) {
            [[-1.05, 0.2], [1.05, 0.2], [-1.15, 0.9], [1.15, 0.9], [-1.05, 1.6], [1.05, 1.6], [-0.8, 2.1], [0.8, 2.1], [-0.75, -0.6], [0.75, -0.6]].forEach(([cx, cy]) => {
                s += '<circle cx="' + (cx * r) + '" cy="' + (hy + cy * r) + '" r="' + (r * 0.55) + '" fill="' + cab + '"/>';
            });
        } else if (o.menina) s += '<path d="M' + (-r * 1.1) + ' ' + (hy - r * 0.3) + ' Q' + (-r * 1.3) + ' ' + (hy + r * 1.6) + ' ' + (-r * 0.6) + ' ' + (hy + r * 1.7) + ' L' + (r * 0.6) + ' ' + (hy + r * 1.7) + ' Q' + (r * 1.3) + ' ' + (hy + r * 1.6) + ' ' + (r * 1.1) + ' ' + (hy - r * 0.3) + 'Z" fill="' + cab + '"/>';
        // pés e túnica
        s += '<ellipse cx="' + (-larg * 0.45) + '" cy="-2" rx="' + (h * 0.05) + '" ry="' + (h * 0.025) + '" fill="#6d4c41"/><ellipse cx="' + (larg * 0.45) + '" cy="-2" rx="' + (h * 0.05) + '" ry="' + (h * 0.025) + '" fill="#6d4c41"/>';
        s += '<path d="M' + (-larg) + ' ' + ombro + ' Q' + (-larg * 1.3) + ' ' + (ombro * 0.5) + ' ' + (-larg * 1.5) + ' -5 Q0 -1 ' + (larg * 1.5) + ' -5 Q' + (larg * 1.3) + ' ' + (ombro * 0.5) + ' ' + larg + ' ' + ombro + ' Q0 ' + (ombro - 5) + ' ' + (-larg) + ' ' + ombro + 'Z" fill="' + roupa + '" stroke="' + cont + '" stroke-width="2"/>';
        if (o.faixa) s += '<path d="M' + (-larg * 1.1) + ' ' + (ombro * 0.55) + ' Q0 ' + (ombro * 0.5) + ' ' + (larg * 1.1) + ' ' + (ombro * 0.55) + '" stroke="' + o.faixa + '" stroke-width="' + (h * 0.03) + '" fill="none"/>';
        // braços (pose principal e pose alternativa, trocadas pelo CSS com .feito)
        s += bracosPessoa(o.pose || 'baixo', h, larg, ombro, roupa, pele, 'pose-a');
        if (o.alt) s += bracosPessoa(o.alt, h, larg, ombro, roupa, pele, 'pose-b');
        if (o.alt) s = '<g class="tem-alt">' + s;
        if (o.cajado) s += '<path d="M' + (larg * 1.9) + ' -2 L' + (larg * 1.9) + ' ' + (-h * 1.05) + ' Q' + (larg * 1.9) + ' ' + (-h * 1.18) + ' ' + (larg * 1.3) + ' ' + (-h * 1.12) + '" stroke="#795548" stroke-width="' + (h * 0.025) + '" fill="none" stroke-linecap="round"/>';
        if (o.gola) {
            s += '<path d="M' + (-larg * 1.05) + ' ' + (ombro - 1) + ' Q0 ' + (ombro + h * 0.13) + ' ' + (larg * 1.05) + ' ' + (ombro - 1) + ' Q0 ' + (ombro + h * 0.03) + ' ' + (-larg * 1.05) + ' ' + (ombro - 1) + 'Z" fill="#fff" stroke="#e0e0e0" stroke-width="1"/>';
            [[-0.55, 0.05], [0.55, 0.05]].forEach(([fx, fy]) => {
                const cx = fx * larg, cy = ombro + h * fy;
                s += '<circle cx="' + (cx - 2) + '" cy="' + cy + '" r="2.2" fill="#e53935"/><circle cx="' + (cx + 2) + '" cy="' + (cy + 1) + '" r="2.2" fill="#e53935"/><path d="M' + (cx - 2) + ' ' + (cy - 2) + ' L' + cx + ' ' + (cy - 6) + ' L' + (cx + 2) + ' ' + (cy - 1) + '" stroke="#43a047" stroke-width="1" fill="none"/>';
            });
            s += '<path d="M0 ' + (ombro + h * 0.06) + ' L0 ' + (ombro + h * 0.4) + '" stroke="#e53935" stroke-width="' + (h * 0.025) + '"/>';
        }
        // cabeça
        s += '<ellipse cx="0" cy="' + hy + '" rx="' + r + '" ry="' + (r * 1.05) + '" fill="' + pele + '"/>';
        if (o.barba) s += '<path d="M' + (-r * 0.95) + ' ' + hy + ' Q' + (-r * 0.9) + ' ' + (hy + r * 1.25) + ' 0 ' + (hy + r * 1.3) + ' Q' + (r * 0.9) + ' ' + (hy + r * 1.25) + ' ' + (r * 0.95) + ' ' + hy + ' Q' + (r * 0.6) + ' ' + (hy + r * 0.65) + ' 0 ' + (hy + r * 0.6) + ' Q' + (-r * 0.6) + ' ' + (hy + r * 0.65) + ' ' + (-r * 0.95) + ' ' + hy + 'Z" fill="' + cab + '"/>';
        if (o.lenco) {
            s += '<path d="M' + (-r * 1.25) + ' ' + (hy + r * 1.3) + ' Q' + (-r * 1.4) + ' ' + (hy - r * 1.5) + ' 0 ' + (hy - r * 1.35) + ' Q' + (r * 1.4) + ' ' + (hy - r * 1.5) + ' ' + (r * 1.25) + ' ' + (hy + r * 1.3) + ' Q' + (r * 0.9) + ' ' + (hy - r * 0.6) + ' 0 ' + (hy - r * 0.75) + ' Q' + (-r * 0.9) + ' ' + (hy - r * 0.6) + ' ' + (-r * 1.25) + ' ' + (hy + r * 1.3) + 'Z" fill="' + o.lenco + '"/>';
        } else {
            s += '<path d="M' + (-r) + ' ' + (hy - r * 0.1) + ' Q' + (-r) + ' ' + (hy - r * 1.25) + ' 0 ' + (hy - r * 1.15) + ' Q' + r + ' ' + (hy - r * 1.25) + ' ' + r + ' ' + (hy - r * 0.1) + ' Q' + (r * 0.5) + ' ' + (hy - r * 0.7) + ' 0 ' + (hy - r * 0.65) + ' Q' + (-r * 0.5) + ' ' + (hy - r * 0.7) + ' ' + (-r) + ' ' + (hy - r * 0.1) + 'Z" fill="' + cab + '"/>';
        }
        if (o.laco) s += '<g transform="translate(' + (r * 0.75) + ' ' + (hy - r * 0.85) + ')"><path d="M0 0 L' + (-r * 0.45) + ' ' + (-r * 0.3) + ' L' + (-r * 0.45) + ' ' + (r * 0.3) + 'Z M0 0 L' + (r * 0.45) + ' ' + (-r * 0.3) + ' L' + (r * 0.45) + ' ' + (r * 0.3) + 'Z" fill="' + o.laco + '"/><circle r="' + (r * 0.12) + '" fill="#ec407a"/></g>';
        // rosto
        const ex = r * 0.38, ey = hy - r * 0.05;
        const abertos = '<g class="olhos-abertos"><circle cx="' + (-ex) + '" cy="' + ey + '" r="' + (r * 0.13) + '" fill="#3e2723"/><circle cx="' + ex + '" cy="' + ey + '" r="' + (r * 0.13) + '" fill="#3e2723"/></g>';
        const fechados = '<g class="olhos-fechados"><path d="M' + (-ex - r * 0.15) + ' ' + ey + ' Q' + (-ex) + ' ' + (ey + r * 0.15) + ' ' + (-ex + r * 0.15) + ' ' + ey + ' M' + (ex - r * 0.15) + ' ' + ey + ' Q' + ex + ' ' + (ey + r * 0.15) + ' ' + (ex + r * 0.15) + ' ' + ey + '" stroke="#3e2723" stroke-width="' + (r * 0.09) + '" fill="none" stroke-linecap="round"/></g>';
        s += o.olhosFechados === 'troca' ? fechados + abertos : (o.olhosFechados ? fechados : abertos);
        const boca = o.barba ? '#fff3e0' : '#c62828';
        s += '<path d="M' + (-r * 0.3) + ' ' + (hy + r * 0.38) + ' Q0 ' + (hy + r * (o.sorriso === false ? 0.38 : 0.62)) + ' ' + (r * 0.3) + ' ' + (hy + r * 0.38) + '" stroke="' + boca + '" stroke-width="' + (r * 0.1) + '" fill="none" stroke-linecap="round"/>';
        s += '<circle cx="' + (-r * 0.62) + '" cy="' + (hy + r * 0.25) + '" r="' + (r * 0.18) + '" fill="#ef9a9a" opacity="0.5"/><circle cx="' + (r * 0.62) + '" cy="' + (hy + r * 0.25) + '" r="' + (r * 0.18) + '" fill="#ef9a9a" opacity="0.5"/>';
        return o.alt ? s + '</g>' : s;
    }
    function bracosPessoa(pose, h, larg, ombro, roupa, pele, cls) {
        const w = h * 0.07, e = h * 0.06;
        let p;
        if (pose === 'cima') p = [[-larg - e * 1.5, ombro - h * 0.12, -larg - e * 2, ombro - h * 0.3], [larg + e * 1.5, ombro - h * 0.12, larg + e * 2, ombro - h * 0.3]];
        else if (pose === 'abraco') p = [[-larg - e * 2, ombro - h * 0.02, -larg - e * 3.2, ombro - h * 0.1], [larg + e * 2, ombro - h * 0.02, larg + e * 3.2, ombro - h * 0.1]];
        else if (pose === 'reza') p = [[-larg * 0.9, ombro + h * 0.15, -w * 0.4, ombro + h * 0.06], [larg * 0.9, ombro + h * 0.15, w * 0.4, ombro + h * 0.06]];
        else if (pose === 'ramo') p = [[-larg - e, ombro + h * 0.2, -larg - e * 0.5, ombro + h * 0.32], [larg + e * 1.4, ombro - h * 0.1, larg + e * 1.8, ombro - h * 0.28]];
        else p = [[-larg - e, ombro + h * 0.2, -larg - e * 0.6, ombro + h * 0.34], [larg + e, ombro + h * 0.2, larg + e * 0.6, ombro + h * 0.34]];
        let s = '<g class="' + cls + '">';
        s += braco(-larg * 0.8, ombro + w * 0.6, p[0][0], p[0][1], p[0][2], p[0][3], roupa, '#00000022', pele, w);
        s += braco(larg * 0.8, ombro + w * 0.6, p[1][0], p[1][1], p[1][2], p[1][3], roupa, '#00000022', pele, w);
        if (pose === 'ramo') s += ramo(p[1][2], p[1][3]);
        return s + '</g>';
    }
    function ramo(x, y) {
        let s = '<path d="M' + x + ' ' + y + ' Q' + (x + 4) + ' ' + (y - 30) + ' ' + (x + 2) + ' ' + (y - 55) + '" stroke="#558b2f" stroke-width="3" fill="none"/>';
        for (let k = 0; k < 5; k++) {
            const yy = y - 14 - k * 9;
            s += '<path d="M' + (x + 3) + ' ' + yy + ' q-16 -2 -20 6 M' + (x + 3) + ' ' + yy + ' q16 -2 20 6" stroke="#7cb342" stroke-width="5" fill="none" stroke-linecap="round"/>';
        }
        return s;
    }

    // ---------- Peças de cenário ----------
    function nuvem(x, y, e, cor) {
        cor = cor || '#fff';
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><ellipse cx="0" cy="0" rx="40" ry="16" fill="' + cor + '"/><ellipse cx="22" cy="-10" rx="24" ry="18" fill="' + cor + '"/><ellipse cx="-18" cy="-6" rx="20" ry="14" fill="' + cor + '"/></g>';
    }
    function estrelinhas(lista, cor) {
        return lista.map(([x, y, r], i) => '<circle class="pisca" style="animation-delay:' + (i * 0.4).toFixed(1) + 's" cx="' + x + '" cy="' + y + '" r="' + (r || 2) + '" fill="' + (cor || '#fff') + '"/>').join('');
    }
    function estrela5(r, cor) {
        let d = '';
        for (let k = 0; k < 10; k++) {
            const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
            d += (k ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1) + ' ';
        }
        return '<path d="' + d + 'Z" fill="' + cor + '" stroke="#fff8e1" stroke-width="2" stroke-linejoin="round"/>';
    }
    function coracao(e, cor) {
        return '<path transform="scale(' + e + ')" d="M0 12 C-24 -4 -16 -24 0 -12 C16 -24 24 -4 0 12Z" fill="' + (cor || '#ec407a') + '"/>';
    }
    function arvore(x, y, e) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><rect x="-7" y="-40" width="14" height="40" fill="#795548"/><circle cx="0" cy="-60" r="30" fill="#43a047"/><circle cx="-20" cy="-48" r="20" fill="#388e3c"/><circle cx="20" cy="-46" r="20" fill="#4caf50"/></g>';
    }
    function palmeira(x, y, e) {
        let s = '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><path d="M0 0 Q-6 -50 4 -100" stroke="#8d6e63" stroke-width="10" fill="none"/>';
        [[-50, -88], [-40, -112], [0, -125], [42, -112], [52, -86]].forEach(([dx, dy]) => { s += '<path d="M4 -100 Q' + (dx * 0.5) + ' ' + (dy - 18) + ' ' + dx + ' ' + dy + '" stroke="#43a047" stroke-width="9" fill="none" stroke-linecap="round"/>'; });
        return s + '</g>';
    }
    function casa(x, y, e, cor) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><rect x="-40" y="-60" width="80" height="60" fill="' + (cor || '#ffe0b2') + '" stroke="#d7a86e" stroke-width="2"/><rect x="-44" y="-66" width="88" height="8" fill="#d7a86e"/><rect x="-10" y="-34" width="20" height="34" rx="9" fill="#8d6e63"/><rect x="18" y="-48" width="14" height="12" fill="#5d4037"/></g>';
    }
    function ovelha(x, y, e) {
        return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><rect x="-12" y="-8" width="4" height="10" fill="#5d4037"/><rect x="8" y="-8" width="4" height="10" fill="#5d4037"/><ellipse cx="0" cy="-16" rx="22" ry="14" fill="#fafafa"/><circle cx="-12" cy="-24" r="8" fill="#fafafa"/><circle cx="8" cy="-26" r="9" fill="#fafafa"/><ellipse cx="22" cy="-20" rx="7" ry="8" fill="#5d4037"/></g>';
    }
    function burro(e) {
        return '<g transform="scale(' + e + ')"><rect x="-38" y="-30" width="8" height="30" fill="#757575"/><rect x="20" y="-30" width="8" height="30" fill="#757575"/><ellipse cx="-5" cy="-40" rx="45" ry="20" fill="#9e9e9e"/><path d="M30 -48 L48 -78 L62 -70 L44 -42Z" fill="#9e9e9e"/><ellipse cx="60" cy="-76" rx="16" ry="10" fill="#9e9e9e"/><path d="M50 -86 L46 -104 L54 -88 M58 -86 L60 -104 L64 -86" stroke="#757575" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="64" cy="-79" r="2" fill="#212121"/><path d="M-50 -44 Q-60 -30 -56 -16" stroke="#757575" stroke-width="4" fill="none"/></g>';
    }
    function peixe(cor) {
        return '<ellipse cx="0" cy="0" rx="14" ry="8" fill="' + cor + '"/><path d="M12 0 L24 -8 L24 8Z" fill="' + cor + '"/><circle cx="-6" cy="-2" r="2" fill="#263238"/>';
    }
    function pao() {
        return '<ellipse cx="0" cy="0" rx="16" ry="9" fill="#e0a95f"/><path d="M-8 -4 Q-6 0 -8 4 M0 -6 Q2 0 0 6 M8 -4 Q10 0 8 4" stroke="#b5793a" stroke-width="2" fill="none"/>';
    }
    function cesto(cheio) {
        let s = '';
        if (cheio) s += '<g transform="translate(-10 -26)">' + pao() + '</g><g transform="translate(10 -28) scale(0.8)">' + peixe('#90caf9') + '</g>';
        return s + '<path d="M-26 -22 L26 -22 L20 0 L-20 0Z" fill="#c8a165" stroke="#8d6e63" stroke-width="2"/><path d="M-24 -14 L24 -14 M-22 -6 L22 -6" stroke="#8d6e63" stroke-width="2"/>';
    }
    function barco(e, cor) {
        return '<g transform="scale(' + e + ')"><path d="M-90 -30 L90 -30 Q74 6 0 8 Q-74 6 -90 -30Z" fill="' + (cor || '#8d6e63') + '" stroke="#5d4037" stroke-width="3"/><path d="M-80 -22 L80 -22" stroke="#a1887f" stroke-width="3"/><rect x="-3" y="-120" width="6" height="92" fill="#6d4c41"/><path d="M3 -116 L60 -46 L3 -46Z" fill="#fff8e1" class="vela"/></g>';
    }
    function cruz() {
        return '<rect x="-9" y="-170" width="18" height="170" rx="3" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/><rect x="-60" y="-138" width="120" height="16" rx="3" fill="#8d6e63" stroke="#5d4037" stroke-width="3"/>';
    }
    function pergaminho() {
        return '<rect x="-34" y="-24" width="68" height="48" rx="4" fill="#fff8e1" stroke="#d7a86e" stroke-width="3"/><rect x="-40" y="-30" width="10" height="60" rx="5" fill="#d7a86e"/><rect x="30" y="-30" width="10" height="60" rx="5" fill="#d7a86e"/><path d="M-22 -12 L22 -12 M-22 -2 L22 -2 M-22 8 L14 8" stroke="#a1887f" stroke-width="3"/><path d="M0 -40 L0 -32" stroke="none"/>';
    }

    // Menina "Yoyo" (cabelo castanho, vestido rosa)
    // A Yohana: cabelo castanho-escuro comprido e cacheado, vestido rosa com
    // golinha branca de cerejinhas e lacinho rosa (foto do aniversário de 4 anos)
    function yoyo(pose, h) {
        return pessoa({ h: h || 100, pele: '#f6d5bd', roupa: '#f8bbd0', cabelo: '#4e342e', cachos: true, gola: true, laco: '#f48fb1', pose: pose || 'reza' });
    }
    // A família na cena final: papai Douglas, mamãe Tamara e o Elyah
    function familia() {
        return g(640, 345, 1, pessoa({ h: 150, pele: '#eec39f', roupa: '#f48fb1', cabelo: '#2b1b17', menina: true, pose: 'abraco' })) +
            g(745, 345, 1, pessoa({ h: 165, pele: '#f2cdb0', roupa: '#37474f', cabelo: '#3e2723', barba: true, pose: 'abraco', faixa: '#66bb6a' })) +
            g(590, 345, 1, pessoa({ h: 62, pele: '#f2cdb0', roupa: '#fafafa', cabelo: '#4e342e', pose: 'cima' }));
    }

    // Base de todo cenário: céu + chão
    function base(u, ceu, chao, chaoY) {
        return '<defs>' + grad(u + 'ceu', ceu) + grad(u + 'chao', chao) + radial(u + 'luz', '#fff59d', 0.85) + '</defs>' +
            '<rect width="960" height="400" fill="url(#' + u + 'ceu)"/>' +
            '<rect y="' + (chaoY || 300) + '" width="960" height="' + (400 - (chaoY || 300)) + '" fill="url(#' + u + 'chao)"/>';
    }

    // ---------- Cenários ----------
    // Cada cenário devolve o SVG com todos os "estados" desenhados; o CSS revela
    // cada etapa pelas classes passo-1, passo-2... e fim no <svg>.
    const CENARIOS = {
        nascimento(u) {
            let s = base(u, ['#0d1b3e', '#1f3a68', '#33507f'], ['#2e3b2a', '#1e281b'], 300);
            s += estrelinhas([[90, 120, 2], [260, 90, 1.5], [400, 140, 2], [620, 110, 1.5], [760, 80, 2], [880, 150, 1.5], [180, 200, 1.5], [700, 190, 1.5]]);
            s += '<path d="M0 310 Q160 250 320 300 T640 290 T960 300 L960 400 L0 400Z" fill="#26331f"/>';
            // estábulo
            s += '<g transform="translate(560 335)"><rect x="-120" y="-120" width="240" height="120" fill="#5d4037"/><rect x="-108" y="-108" width="216" height="108" fill="#3e2723"/>' +
                '<path d="M-140 -112 L0 -180 L140 -112 L128 -100 L0 -164 L-128 -100Z" fill="#8d6e63"/><rect x="-125" y="-120" width="12" height="120" fill="#795548"/><rect x="113" y="-120" width="12" height="120" fill="#795548"/>' +
                '<path d="M-100 -2 Q0 -26 100 -2" fill="#fbc02d" opacity="0.8"/></g>';
            s += '<circle cx="560" cy="270" r="110" fill="url(#' + u + 'luz)" class="luz-presepio"/>';
            s += g(470, 335, 1, pessoa({ h: 130, pele: PELES[0], roupa: '#90caf9', lenco: '#1e88e5', menina: true, pose: 'reza' }));
            s += g(655, 335, 1, pessoa({ h: 150, pele: PELES[1], roupa: '#a1887f', cabelo: '#4e342e', barba: true, cajado: true }));
            // manjedoura com o bebê
            s += '<g transform="translate(560 335)"><path d="M-40 -34 L40 -34 L30 0 L-30 0Z" fill="#a1887f" stroke="#6d4c41" stroke-width="3"/><path d="M-38 -34 Q0 -46 38 -34" fill="#fdd835"/>' +
                '<ellipse cx="0" cy="-42" rx="26" ry="11" fill="#fff8e1"/><circle cx="-16" cy="-46" r="10" fill="' + PELE_J + '"/><path d="M-19 -46 q2 2 4 0 M-15 -46 q2 2 4 0" stroke="#3e2723" stroke-width="1.4" fill="none"/>' +
                '<circle cx="-16" cy="-46" r="15" fill="none" stroke="#ffe082" stroke-width="2.5" opacity="0.9"/></g>';
            s += ovelha(400, 340, 0.9) + ovelha(735, 342, 0.8);
            // reis magos (andam a cada toque)
            let magos = '';
            [['#7b1fa2', '#ffd54f', PELES[3]], ['#c62828', '#fff', PELES[2]], ['#2e7d32', '#ffd54f', PELES[1]]].forEach(([c, coroa, pele], i) => {
                magos += '<g transform="translate(' + (i * 55) + ' 0)">' + pessoa({ h: 125, pele: pele, roupa: c, cabelo: '#3e2723', barba: i !== 2, faixa: '#ffd54f' }) +
                    '<path d="M-12 -125 L-12 -140 L-6 -132 L0 -142 L6 -132 L12 -140 L12 -125Z" fill="' + coroa + '"/></g>';
            });
            s += g(40, 345, 0.9, magos, 'magos');
            // estrela guia (alvo)
            s += g(170, 110, 1, '<g class="raios">' + [0, 45, 90, 135].map(a => '<rect x="-3" y="-58" width="6" height="116" fill="#fff59d" opacity="0.7" transform="rotate(' + a + ')"/>').join('') + '</g>' +
                '<circle r="36" fill="url(#' + u + 'luz)"/>' + estrela5(30, '#ffd54f'), 'alvo estrela-guia', ' data-i="0"');
            return s;
        },

        batismo(u) {
            let s = base(u, ['#81d4fa', '#b3e5fc', '#e1f5fe'], ['#7cb342', '#558b2f'], 250);
            s += '<g class="ceu-aberto"><rect width="960" height="400" fill="url(#' + u + 'ceu2)" opacity="0"/></g>';
            s += arvore(80, 260, 1.1) + arvore(880, 262, 1.2) + palmeira(160, 262, 0.9);
            // rio Jordão
            s += '<path d="M0 270 Q480 250 960 270 L960 400 L0 400Z" fill="#29b6f6"/>' +
                '<g class="ondas">' + [290, 320, 355].map(y => '<path d="M-60 ' + y + ' q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#e1f5fe" stroke-width="3" fill="none" opacity="0.7"/>').join('') + '</g>';
            // luz do céu (aparece)
            s += '<path class="feixe" d="M440 40 L520 40 L590 330 L370 330Z" fill="#fff59d" opacity="0"/>';
            s += g(480, 345, 1.05, jesus('ora'));
            s += g(640, 345, 1, pessoa({ h: 150, pele: PELES[3], roupa: '#8d6e63', cabelo: '#3e2723', barba: true, pose: 'abraco', faixa: '#5d4037' }));
            // água na frente das pernas
            s += '<path d="M0 305 Q480 290 960 305 L960 400 L0 400Z" fill="#4fc3f7" opacity="0.75"/>';
            // pomba
            s += g(480, 60, 1, '<g class="pomba"><ellipse cx="0" cy="0" rx="18" ry="11" fill="#fff"/><circle cx="16" cy="-6" r="8" fill="#fff"/><path d="M22 -6 L30 -4 L22 -2Z" fill="#ffb300"/><path d="M-4 -4 Q-20 -34 -36 -20 Q-20 -14 -4 -2Z M2 -4 Q18 -34 34 -22 Q18 -14 2 -2Z" fill="#fafafa" stroke="#e0e0e0"/><circle cx="18" cy="-8" r="1.5" fill="#263238"/></g>');
            // nuvem (alvo)
            s += g(480, 70, 1, nuvem(0, 0, 1.6) + nuvem(-60, 14, 1) + nuvem(64, 12, 1.1), 'alvo nuvem-alvo', ' data-i="0"');
            return s.replace('</defs>', grad(u + 'ceu2', ['#fff59d', '#fffde7']) + '</defs>');
        },

        deserto(u) {
            let s = base(u, ['#ffcc80', '#ffe0b2', '#fff3e0'], ['#e0a96d', '#c48a4c'], 290);
            s += '<circle cx="820" cy="90" r="46" fill="#fff176"/><circle cx="820" cy="90" r="70" fill="#fff176" opacity="0.3"/>';
            s += '<path d="M0 300 Q200 240 420 295 Q640 250 960 295 L960 400 L0 400Z" fill="#d9a05b"/>';
            s += '<path d="M90 330 q20 -40 50 -10 q30 -26 40 10Z" fill="#a1887f"/><path d="M770 335 q24 -50 60 -12 q22 -18 34 12Z" fill="#8d6e63"/>';
            s += g(480, 345, 1.05, jesus('normal'));
            // anjos que aparecem no fim (Mt 4,11)
            s += '<g class="anjos">' + [[330, 150], [630, 150]].map(([x, y]) => g(x, y, 0.55, '<path d="M-34 -60 Q-80 -110 -60 -40Z M34 -60 Q80 -110 60 -40Z" fill="#fffde7" stroke="#ffe082" stroke-width="3"/>' + pessoa({ h: 120, pele: '#f0c8a0', roupa: '#fffde7', cabelo: '#fdd835', menina: true, pose: 'cima' }) + '<ellipse cx="0" cy="-122" rx="14" ry="4" fill="none" stroke="#fdd835" stroke-width="3"/>')).join('') + '</g>';
            // escolhas: pão (pedra) e Palavra de Deus
            s += g(260, 320, 1.6, '<ellipse cx="0" cy="6" rx="26" ry="6" fill="#00000022"/>' + pao(), 'alvo escolha-pao', ' data-i="pao"');
            s += g(700, 300, 1.15, '<circle r="60" fill="url(#' + u + 'luz)"/>' + pergaminho(), 'alvo escolha-palavra', ' data-i="palavra"');
            return s;
        },

        pescadores(u) {
            let s = base(u, ['#4fc3f7', '#b3e5fc', '#e1f5fe'], ['#ffe0b2', '#ffcc80'], 280);
            s += nuvem(160, 80, 1) + nuvem(720, 60, 0.8);
            s += '<path d="M0 230 L960 230 L960 290 Q700 300 380 285 Q180 278 0 300Z" fill="#039be5"/>' +
                '<g class="ondas">' + [250, 268].map(y => '<path d="M-60 ' + y + ' q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#b3e5fc" stroke-width="3" fill="none"/>').join('') + '</g>';
            s += g(640, 262, 0.9, barco(1));
            s += g(420, 244, 1, '<g class="salta">' + peixe('#ffb74d') + '</g>') + g(860, 252, 1, '<g class="salta" style="animation-delay:1.2s">' + peixe('#90caf9') + '</g>');
            s += g(160, 345, 1.05, jesus('chama'));
            const pesc = [
                [600, 238, 0.7, PELES[1], '#8d6e63', 'Pedro'], [690, 238, 0.7, PELES[3], '#5d4037', 'André'],
                [400, 345, 1, PELES[0], '#00897b', 'Tiago'], [520, 345, 1, PELES[2], '#f9a825', 'João']
            ];
            pesc.forEach(([x, y, e, pele, roupa], i) => {
                s += g(x, y, e, pessoa({ h: 140, pele: pele, roupa: roupa, cabelo: '#3e2723', barba: i < 3, pose: 'baixo', alt: 'cima' }), 'alvo pessoa-alvo segue', ' data-i="' + i + '"');
            });
            return s;
        },

        monte(u) {
            let s = base(u, ['#81d4fa', '#e1f5fe'], ['#81c784', '#66bb6a'], 280);
            s += nuvem(140, 70, 0.9) + nuvem(800, 90, 1.1);
            s += '<path d="M220 300 Q480 150 740 300Z" fill="#7cb342"/><path d="M0 310 Q200 270 400 300 Q700 250 960 300 L960 400 L0 400Z" fill="#8bc34a"/>';
            s += g(480, 232, 0.8, jesus('aceno'));
            const ouv = [[230, 345, PELES[0], '#ef5350', true], [400, 360, PELES[3], '#5c6bc0', false], [600, 360, PELES[1], '#26a69a', true], [760, 345, PELES[2], '#ab47bc', false]];
            ouv.forEach(([x, y, pele, roupa, menina], i) => {
                s += g(x, y, 1, pessoa({ h: 120, pele: pele, roupa: roupa, cabelo: '#4e342e', menina: menina, lenco: menina ? '#ffcc80' : null, pose: 'baixo', alt: 'cima' }) +
                    '<g transform="translate(0 -150)"><g class="coracao-pop">' + coracao(1.2) + '</g></g>', 'alvo pessoa-alvo', ' data-i="' + i + '"');
            });
            return s;
        },

        criancas(u) {
            let s = base(u, ['#ffe0b2', '#fff8e1'], ['#aed581', '#8bc34a'], 290);
            s += casa(120, 300, 1) + casa(840, 300, 1.1, '#ffccbc') + arvore(250, 300, 1);
            s += '<path d="M380 400 Q470 330 480 300 L520 300 Q530 330 620 400Z" fill="#d7ccc8"/>';
            s += g(560, 330, 0.9, pessoa({ h: 150, pele: PELES[1], roupa: '#8d6e63', barba: true }));
            s += g(400, 330, 0.9, pessoa({ h: 150, pele: PELES[3], roupa: '#00897b', barba: true }));
            s += g(480, 350, 1.05, jesus('abraco'));
            const kids = [[150, 360, PELES[0], '#e91e63', true, 160], [280, 365, PELES[3], '#42a5f5', false, 90], [700, 365, PELES[1], '#ffb300', true, -100], [830, 360, PELES[2], '#66bb6a', false, -170]];
            kids.forEach(([x, y, pele, roupa, menina, dx], i) => {
                s += g(x, y, 1, pessoa({ h: 90, pele: pele, roupa: roupa, cabelo: menina ? '#6d4c41' : '#3e2723', menina: menina, pose: 'baixo', alt: 'cima' }), 'alvo pessoa-alvo corre', ' data-i="' + i + '" style="--dx:' + dx + 'px"');
            });
            return s;
        },

        curaciego(u) {
            let s = base(u, ['#ffe0b2', '#fff3e0'], ['#e6c9a0', '#d7b98a'], 290);
            s += casa(130, 300, 1.2) + casa(330, 300, 1, '#ffecb3') + casa(800, 300, 1.25, '#ffe0b2') + palmeira(600, 300, 0.9);
            s += g(250, 345, 1.05, jesus('chama'), 'jesus-anda');
            s += g(640, 345, 1, '<g class="cego">' + pessoa({ h: 130, pele: PELES[3], roupa: '#9e9e9e', cabelo: '#424242', barba: true, olhosFechados: 'troca', pose: 'baixo', alt: 'cima' }) +
                '<path class="bengala" d="M30 -2 L42 -80" stroke="#795548" stroke-width="4" stroke-linecap="round"/></g>' +
                '<g class="brilhos">' + [[-14, -118], [14, -122], [0, -136]].map(([x, y]) => '<g transform="translate(' + x + ' ' + y + ')">' + estrela5(7, '#ffeb3b') + '</g>').join('') + '</g>', 'alvo cego-alvo', ' data-i="0"');
            return s;
        },

        paes(u) {
            let s = base(u, ['#81d4fa', '#e1f5fe'], ['#9ccc65', '#7cb342'], 270);
            s += '<path d="M0 280 Q480 230 960 280 L960 400 L0 400Z" fill="#8bc34a"/>';
            // multidão
            let multi = '';
            for (let k = 0; k < 16; k++) multi += g(40 + k * 60, 268 + (k % 2) * 8, 0.45, pessoa({ h: 120, pele: PELES[k % 5], roupa: ['#ef5350', '#5c6bc0', '#26a69a', '#ffb300', '#ab47bc', '#8d6e63'][k % 6], lenco: k % 3 === 0 ? '#ffcc80' : null, menina: k % 3 === 0, pose: 'baixo', alt: 'cima' }));
            s += '<g class="multidao">' + multi + '</g>';
            s += g(480, 350, 1.05, jesus('abraco'));
            s += g(330, 352, 1, pessoa({ h: 85, pele: PELES[2], roupa: '#ffb300', cabelo: '#3e2723' }));
            // pães e peixes que aparecem
            [[220, 330], [260, 345], [175, 345], [200, 305], [245, 308]].forEach(([x, y], i) => {
                s += g(x, y, 1.2, '<g class="comida c' + (i + 1) + '">' + (i % 2 ? peixe('#90caf9') : pao()) + '</g>');
            });
            // 12 cestos cheios (fim)
            let cestos = '';
            for (let k = 0; k < 12; k++) cestos += g(700 + (k % 6) * 38 + (k > 5 ? 19 : 0), 360 - (k > 5 ? 26 : 0), 0.7, cesto(true));
            s += '<g class="cestos-fim">' + cestos + '</g>';
            s += g(380, 360, 1.2, cesto(true), 'alvo cesto-alvo', ' data-i="0"');
            return s;
        },

        aguas(u) {
            let s = base(u, ['#1a2a3a', '#2c3e50', '#455a64'], ['#1565c0', '#0d47a1'], 230);
            s += '<g class="tempestade"> <path d="M560 100 L530 160 L560 158 L520 230 L590 146 L560 148 L590 100Z" fill="#fff59d" class="raio"/>' + nuvem(220, 100, 1.4, '#546e7a') + nuvem(560, 90, 1.6, '#546e7a') + '</g>';
            s += '<g class="calma"><rect width="960" height="230" fill="#ffcc80" opacity="0.55"/><circle cx="820" cy="120" r="40" fill="#fff59d"/></g>';
            s += '<g class="ondas-fortes">' + [250, 290, 335, 375].map((y, i) => '<path d="M-80 ' + y + ' q40 -' + (18 - i * 2) + ' 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#90caf9" stroke-width="4" fill="none" opacity="0.8"/>').join('') + '</g>';
            s += g(780, 300, 0.85, '<g class="barco-balanca">' + barco(1, '#6d4c41') +
                g(-50, -30, 0.6, pessoa({ h: 120, pele: PELES[1], roupa: '#8d6e63', barba: true, pose: 'cima', sorriso: false })) +
                g(40, -30, 0.6, pessoa({ h: 120, pele: PELES[3], roupa: '#00897b', barba: true, pose: 'cima', sorriso: false })) + '</g>');
            s += g(180, 330, 1, '<ellipse cx="0" cy="-2" rx="40" ry="7" fill="#bbdefb" opacity="0.6"/>' + jesus('chama'), 'alvo jesus-alvo', ' data-i="0"');
            return s;
        },

        zaqueu(u) {
            let s = base(u, ['#81d4fa', '#e1f5fe'], ['#e6c9a0', '#d7b98a'], 290);
            s += casa(820, 300, 1.4, '#ffe0b2');
            s += '<g class="casa-luz"><circle cx="820" cy="240" r="90" fill="url(#' + u + 'luz)"/></g>';
            // sicômoro grande
            s += '<g transform="translate(560 340)"><path d="M-22 0 Q-14 -90 -8 -150 L8 -150 Q14 -90 22 0Z" fill="#795548"/><path d="M-6 -120 Q-60 -150 -90 -170 M6 -130 Q60 -160 90 -175" stroke="#795548" stroke-width="12" fill="none" stroke-linecap="round"/>' +
                '<circle cx="0" cy="-230" r="80" fill="#43a047"/><circle cx="-90" cy="-190" r="55" fill="#388e3c"/><circle cx="90" cy="-195" r="58" fill="#4caf50"/></g>';
            let povo = '';
            [[360, '#5c6bc0'], [420, '#ef5350'], [690, '#ffb300']].forEach(([x, c], i) => { povo += g(x, 350, 1, pessoa({ h: 140, pele: PELES[i + 1], roupa: c, barba: i !== 1, lenco: i === 1 ? '#ffcc80' : null, menina: i === 1 })); });
            s += povo;
            s += g(200, 345, 1.05, jesus('aceno'));
            s += g(560, 175, 0.85, pessoa({ h: 110, pele: PELES[0], roupa: '#7b1fa2', cabelo: '#3e2723', barba: true, pose: 'cima', alt: 'abraco' }), 'alvo zaqueu-alvo', ' data-i="0"');
            return s;
        },

        jerusalem(u) {
            let s = base(u, ['#ffe082', '#fff8e1'], ['#e6c9a0', '#d7b98a'], 290);
            // muralha e portão
            s += '<rect x="0" y="160" width="960" height="140" fill="#e6c48a"/>';
            for (let x = 0; x < 960; x += 48) s += '<rect x="' + x + '" y="144" width="30" height="20" fill="#e6c48a"/>';
            s += '<path d="M400 300 L400 210 Q480 150 560 210 L560 300Z" fill="#8d6e63"/>';
            s += palmeira(120, 300, 1) + palmeira(860, 300, 1.1);
            // mantos no chão
            s += '<path d="M330 360 l60 -6 l10 14 l-60 6Z" fill="#e57373"/><path d="M560 366 l60 -6 l10 14 l-60 6Z" fill="#64b5f6"/>';
            s += g(480, 360, 1, burro(1.1) + g(10, -55, 0.85, jesus('aceno')));
            s += '<g class="hosana">' + '<rect x="350" y="96" width="260" height="56" rx="28" fill="#fff" stroke="#fdd835" stroke-width="5"/><text x="480" y="136" text-anchor="middle" font-size="36" font-weight="bold" fill="#f57f17" font-family="sans-serif">HOSANA!</text></g>';
            [[200, '#ef5350', PELES[0]], [300, '#26a69a', PELES[3]], [660, '#ab47bc', PELES[1]], [770, '#ffb300', PELES[2]]].forEach(([x, c, pele], i) => {
                s += g(x, 350, 1, '<g class="balanca-ramo">' + pessoa({ h: 125, pele: pele, roupa: c, barba: i % 2 === 1, menina: i % 2 === 0, lenco: i % 2 === 0 ? '#ffcc80' : null, pose: 'ramo' }) + '</g>', 'alvo pessoa-alvo', ' data-i="' + i + '"');
            });
            return s;
        },

        ceia(u) {
            let s = base(u, ['#5d4037', '#795548'], ['#4e342e', '#3e2723'], 300);
            s += '<rect x="120" y="60" width="120" height="110" rx="55" fill="#1a237e" opacity="0.8"/><rect x="720" y="60" width="120" height="110" rx="55" fill="#1a237e" opacity="0.8"/>' + estrelinhas([[160, 100], [200, 130], [760, 110], [800, 90]]);
            s += '<g class="luz-ceia"><circle cx="480" cy="220" r="200" fill="url(#' + u + 'luz)"/></g>';
            const disc = [[220, PELES[1], '#8d6e63'], [300, PELES[3], '#00897b'], [380, PELES[0], '#f9a825'], [580, PELES[2], '#5c6bc0'], [660, PELES[4], '#ef5350'], [740, PELES[1], '#7cb342']];
            disc.forEach(([x, pele, c], i) => { s += g(x, 300, 0.9, pessoa({ h: 140, pele: pele, roupa: c, barba: i !== 2, cabelo: '#3e2723' })); });
            s += g(480, 300, 1, jesus('abraco'));
            // mesa
            s += '<rect x="140" y="270" width="680" height="30" rx="6" fill="#a1887f" stroke="#6d4c41" stroke-width="3"/><rect x="160" y="300" width="20" height="70" fill="#8d6e63"/><rect x="780" y="300" width="20" height="70" fill="#8d6e63"/>';
            // pão (parte em dois) e cálice
            s += g(420, 268, 1.6, '<g class="pao-a">' + '<path d="M-16 0 A16 9 0 0 1 0 -9 L0 9 A16 9 0 0 1 -16 0Z" fill="#e0a95f"/>' + '</g><g class="pao-b"><path d="M16 0 A16 9 0 0 0 0 -9 L0 9 A16 9 0 0 0 16 0Z" fill="#d89b4c"/></g>', 'alvo pao-alvo', ' data-i="0"');
            s += g(545, 270, 1.4, '<path d="M-12 -30 L12 -30 Q12 -10 0 -8 Q-12 -10 -12 -30Z" fill="#ffd54f" stroke="#f9a825" stroke-width="2"/><rect x="-2" y="-9" width="4" height="8" fill="#f9a825"/><ellipse cx="0" cy="0" rx="9" ry="3" fill="#f9a825"/><ellipse cx="0" cy="-27" rx="10" ry="3" fill="#ad1457"/>', 'alvo calice-alvo', ' data-i="1"');
            return s;
        },

        cruz(u) {
            let s = base(u, ['#3949ab', '#7e57c2', '#f8bbd0'], ['#8d6e63', '#6d4c41'], 300);
            s += '<path d="M260 330 Q480 200 700 330Z" fill="#a1887f"/>';
            s += '<g class="amor-grande"><circle cx="480" cy="200" r="160" fill="url(#' + u + 'luz)"/><g transform="translate(480 210)">' + coracao(4.5, '#f06292') + '</g></g>';
            s += g(480, 290, 1, cruz());
            s += g(760, 345, 1, yoyo('reza', 95));
            // corações para tocar
            [[230, 140], [180, 260], [800, 180]].forEach(([x, y], i) => {
                s += g(x, y, 1, '<g class="flutua" style="animation-delay:' + i * 0.6 + 's">' + coracao(1.8, ['#ec407a', '#ab47bc', '#ef5350'][i]) + '</g>', 'alvo coracao-alvo', ' data-i="' + i + '" style="--vx:' + (480 - x) + 'px;--vy:' + (210 - y) + 'px"');
            });
            return s;
        },

        ressurreicao(u) {
            let s = base(u, ['#ffb74d', '#ffe082', '#e1f5fe'], ['#9ccc65', '#7cb342'], 290);
            s += '<circle cx="120" cy="250" r="60" fill="#fff59d" class="sol"/>';
            s += arvore(80, 300, 1) + arvore(900, 300, 1.1);
            // túmulo
            s += '<path d="M500 330 Q500 150 650 140 Q800 150 820 330Z" fill="#9e9e9e" stroke="#757575" stroke-width="4"/>';
            s += '<path d="M600 330 Q600 240 660 236 Q720 240 720 330Z" fill="#212121"/>';
            s += '<g class="tumulo-luz"><path d="M600 330 Q600 240 660 236 Q720 240 720 330Z" fill="#fff59d"/></g>';
            s += [[450, 350, '#f48fb1'], [520, 360, '#fff176'], [860, 355, '#ce93d8'], [380, 360, '#ffab91']].map(([x, y, c]) => '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0 L0 -16" stroke="#43a047" stroke-width="3"/><circle cy="-20" r="7" fill="' + c + '"/><circle cy="-20" r="3" fill="#ffb300"/></g>').join('');
            s += g(370, 220, 0.6, '<path d="M-34 -60 Q-80 -110 -60 -40Z M34 -60 Q80 -110 60 -40Z" fill="#fffde7" stroke="#ffe082" stroke-width="3"/>' + pessoa({ h: 140, pele: '#f0c8a0', roupa: '#fffde7', cabelo: '#fdd835', pose: 'cima' }) + '<ellipse cx="0" cy="-142" rx="16" ry="4" fill="none" stroke="#fdd835" stroke-width="3"/>', 'anjo-tumulo');
            s += g(260, 345, 1.05, jesus('abraco', { brilho: u + 'luz' }), 'jesus-vivo');
            s += g(660, 330, 1, '<circle cx="0" cy="-48" r="58" fill="#8d8d8d" stroke="#616161" stroke-width="4"/><path d="M-30 -70 Q-10 -60 -20 -30 M10 -90 Q25 -60 30 -40" stroke="#757575" stroke-width="3" fill="none"/>', 'alvo pedra-alvo', ' data-i="0"');
            return s;
        },

        final(u) {
            let s = base(u, ['#81d4fa', '#e1f5fe'], ['#9ccc65', '#7cb342'], 290);
            ['#ef5350', '#ffa726', '#ffee58', '#66bb6a', '#42a5f5', '#ab47bc'].forEach((c, i) => {
                s += '<path d="M180 300 A300 260 0 0 1 780 300" stroke="' + c + '" stroke-width="14" fill="none" transform="translate(0 ' + (i * 14) + ')"/>';
            });
            s += '<circle cx="480" cy="230" r="170" fill="url(#' + u + 'luz)"/>';
            s += g(460, 345, 1.1, jesus('abraco'));
            s += g(390, 345, 1, yoyo('abraco', 92));
            s += familia();
            [[260, 140], [700, 120], [860, 200], [150, 230]].forEach(([x, y], i) => { s += g(x, y, 1, '<g class="flutua" style="animation-delay:' + i * 0.5 + 's">' + coracao(1.3, ['#ec407a', '#ab47bc', '#ef5350', '#f06292'][i]) + '</g>'); });
            return s;
        }
    };

    function cenario(id) {
        const u = 'j' + (++uid) + '-';
        const fn = CENARIOS[id];
        if (!fn) return '';
        return '<svg class="cena-svg cena-' + id + '" viewBox="0 0 960 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' + fn(u) + '</svg>';
    }

    return { cenario: cenario, jesus: jesus, pessoa: pessoa };
})();
