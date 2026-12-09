// ===== Vestir Boneco: cenários desenhados (240 x 420, chão perto de y = 396) =====
// Leves: poucas formas, animação só em CSS (classes cn-*).
let uidCena = 0;

function pinheiro(x, y, e) {
    let p = '<rect x="' + (x - 4 * e) + '" y="' + (y - 4) + '" width="' + (8 * e) + '" height="' + (16 * e) + '" fill="#6d4c41"/>';
    [[0, 46], [20, 38], [38, 30]].forEach(([dy, w]) => {
        p += '<path d="M' + (x - w * e / 2) + ' ' + (y - dy * e) + ' L' + x + ' ' + (y - (dy + 34) * e) + ' L' + (x + w * e / 2) + ' ' + (y - dy * e) + ' Z" fill="#2e7d32"/>';
        p += '<path d="M' + (x - w * e / 3) + ' ' + (y - (dy + 12) * e) + ' L' + x + ' ' + (y - (dy + 34) * e) + ' L' + (x + w * e / 3) + ' ' + (y - (dy + 12) * e) + ' Q' + x + ' ' + (y - (dy + 8) * e) + ' ' + (x - w * e / 3) + ' ' + (y - (dy + 12) * e) + ' Z" fill="#fff"/>';
    });
    return p;
}
function nuvem(x, y, e, cor) {
    cor = cor || '#fff';
    return '<g class="cn-nuvem"><ellipse cx="' + x + '" cy="' + y + '" rx="' + 22 * e + '" ry="' + 10 * e + '" fill="' + cor + '"/><ellipse cx="' + (x + 16 * e) + '" cy="' + (y - 6 * e) + '" rx="' + 15 * e + '" ry="' + 11 * e + '" fill="' + cor + '"/><ellipse cx="' + (x - 14 * e) + '" cy="' + (y - 4 * e) + '" rx="' + 12 * e + '" ry="' + 8 * e + '" fill="' + cor + '"/></g>';
}
function flor(x, y, c) {
    let s = '<path d="M' + x + ' ' + y + ' L' + x + ' ' + (y + 16) + '" stroke="#43a047" stroke-width="2.5"/>';
    for (let k = 0; k < 5; k++) { const a = k * 1.2566; s += '<circle cx="' + (x + Math.cos(a) * 5).toFixed(1) + '" cy="' + (y + Math.sin(a) * 5).toFixed(1) + '" r="4" fill="' + c + '"/>'; }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#ffb300"/>';
}
function grad(id, cores) {
    return '<linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' + cores.map((c, i) => '<stop offset="' + (i / (cores.length - 1)) + '" stop-color="' + c + '"/>').join('') + '</linearGradient>';
}

const CENAS_SVG = {
    quarto(u, noite) {
        let s = '<defs><pattern id="' + u + 'pp" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="' + (noite ? '#9fa8da' : '#f3e5f5') + '"/><circle cx="6" cy="6" r="2.2" fill="' + (noite ? '#c5cae9' : '#e1bee7') + '"/><path d="M18 14 C15 11.5 15.5 9 17 9 C17.6 9 18 9.5 18 10 C18 9.5 18.4 9 19 9 C20.5 9 21 11.5 18 14 Z" fill="' + (noite ? '#e8eaf6' : '#f8bbd0') + '"/></pattern>' +
            grad(u + 'pi', noite ? ['#a1887f', '#795548'] : ['#d7a86e', '#b9854a']) + grad(u + 'cj', noite ? ['#1a237e', '#3949ab'] : ['#81d4fa', '#e1f5fe']) + '</defs>';
        s += '<rect width="240" height="330" fill="url(#' + u + 'pp)"/><rect y="322" width="240" height="10" fill="#fff" opacity="0.8"/><rect y="330" width="240" height="90" fill="url(#' + u + 'pi)"/>';
        for (let x = 0; x < 260; x += 40) s += '<path d="M' + x + ' 330 L' + (x - 20) + ' 420" stroke="#8d6e63" stroke-width="1.5" opacity="0.45"/>';
        s += '<rect x="14" y="40" width="74" height="92" rx="6" fill="url(#' + u + 'cj)" stroke="#fff" stroke-width="6"/>';
        if (noite) {
            s += '<path d="M62 52 a12 12 0 1 0 12 16 a9 9 0 1 1 -12 -16" fill="#fff59d"/>';
            [[28, 60], [40, 108], [70, 112], [30, 92]].forEach(([x, y], i) => { s += '<circle class="cn-pisca" style="animation-delay:' + i * 0.5 + 's" cx="' + x + '" cy="' + y + '" r="2" fill="#fff"/>'; });
        } else {
            s += nuvem(40, 70, 0.7) + '<circle cx="72" cy="58" r="9" fill="#fff176"/>';
        }
        s += '<path d="M51 40 L51 132 M14 86 L88 86" stroke="#fff" stroke-width="4"/>';
        s += '<path d="M8 34 Q20 90 10 140 L2 140 L2 34 Z M94 34 Q82 90 92 140 L100 140 L100 34 Z" fill="' + (noite ? '#7986cb' : '#f48fb1') + '"/><rect x="2" y="28" width="98" height="8" rx="4" fill="' + (noite ? '#3949ab' : '#ad1457') + '"/>';
        s += '<rect x="180" y="60" width="44" height="40" rx="4" fill="#fff" stroke="#ffb74d" stroke-width="5"/><path d="M202 92 C186 80 190 70 196 70 C199 70 202 73 202 75 C202 73 205 70 208 70 C214 70 218 80 202 92 Z" fill="#ef5350"/>';
        s += '<rect x="176" y="268" width="70" height="60" rx="8" fill="' + (noite ? '#7e57c2' : '#ce93d8') + '"/><rect x="176" y="250" width="70" height="30" rx="10" fill="#fff"/><rect x="170" y="226" width="12" height="104" rx="5" fill="#8d6e63"/><ellipse cx="208" cy="256" rx="22" ry="10" fill="#fce4ec"/>';
        if (noite) {
            s += '<rect x="26" y="262" width="6" height="58" fill="#8d6e63"/><path d="M12 262 L46 262 L38 236 L20 236 Z" fill="#ffe082"/><ellipse cx="29" cy="300" rx="70" ry="60" fill="#fff59d" opacity="0.12" class="cn-pisca"/>';
        } else {
            s += '<text x="18" y="322" font-size="30">🧸</text>';
        }
        s += '<ellipse cx="120" cy="392" rx="96" ry="20" fill="#80cbc4"/><ellipse cx="120" cy="392" rx="80" ry="14" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>';
        return s;
    },
    noite(u) { return CENAS_SVG.quarto(u, true); },
    praia(u) {
        let s = '<defs>' + grad(u + 'c', ['#4fc3f7', '#e1f5fe']) + grad(u + 'm', ['#0288d1', '#4dd0e1']) + grad(u + 'a', ['#ffe9a8', '#f6c96b']) + '</defs>';
        s += '<rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        s += '<g class="cn-gira" style="transform-origin:200px 50px">';
        for (let a = 0; a < 360; a += 30) { const r = a * Math.PI / 180; s += '<path d="M' + (200 + Math.cos(r) * 30).toFixed(1) + ' ' + (50 + Math.sin(r) * 30).toFixed(1) + ' L' + (200 + Math.cos(r) * 40).toFixed(1) + ' ' + (50 + Math.sin(r) * 40).toFixed(1) + '" stroke="#ffca28" stroke-width="4" stroke-linecap="round"/>'; }
        s += '</g><circle cx="200" cy="50" r="22" fill="#ffeb3b" stroke="#ffca28" stroke-width="3"/><circle cx="193" cy="46" r="2.5" fill="#5d4037"/><circle cx="207" cy="46" r="2.5" fill="#5d4037"/><path d="M193 55 Q200 61 207 55" stroke="#5d4037" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
        s += nuvem(50, 60, 1) + '<g class="cn-voa"><path d="M100 40 q6 -6 12 0 q6 -6 12 0" stroke="#37474f" stroke-width="2" fill="none"/></g>';
        s += '<rect y="230" width="240" height="80" fill="url(#' + u + 'm)"/><path d="M-10 236 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="3" fill="none" opacity="0.7"/>';
        s += '<g class="cn-onda"><path d="M-40 296 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 L280 312 L-40 312 Z" fill="#b2ebf2"/></g><text x="150" y="268" font-size="18">⛵</text>';
        s += '<path d="M0 304 Q120 290 240 304 L240 420 L0 420 Z" fill="url(#' + u + 'a)"/>';
        for (let i = 0; i < 18; i++) s += '<circle cx="' + ((i * 53) % 240) + '" cy="' + (320 + (i * 37) % 90) + '" r="1.5" fill="#e0a84a"/>';
        s += '<path d="M40 380 L48 250" stroke="#8d6e63" stroke-width="4"/><path d="M0 270 Q48 210 96 262 Q84 254 72 262 Q60 252 48 260 Q36 252 24 262 Q12 254 0 270 Z" fill="#ef5350"/><path d="M24 262 Q34 230 48 222 Q40 240 48 260 M72 262 Q62 230 48 222" fill="#fff" opacity="0.9"/>';
        s += '<path d="M190 360 L214 360 L210 388 L194 388 Z" fill="#ff7043"/><path d="M190 360 Q202 340 214 360" stroke="#5d4037" stroke-width="2" fill="none"/><text x="20" y="404" font-size="18">🐚</text><text x="196" y="414" font-size="18">⭐</text>';
        return s;
    },
    neve(u) {
        let s = '<defs>' + grad(u + 'c', ['#90a4ae', '#e3f2fd']) + '</defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        s += '<path d="M0 250 Q60 200 120 240 Q180 200 240 240 L240 420 L0 420 Z" fill="#eceff1"/><path d="M0 300 Q120 270 240 300 L240 420 L0 420 Z" fill="#fff"/>';
        s += pinheiro(30, 300, 1.1) + pinheiro(205, 290, 0.9) + pinheiro(80, 250, 0.6) + pinheiro(170, 245, 0.55);
        s += '<circle cx="206" cy="380" r="20" fill="#fff" stroke="#cfd8dc" stroke-width="2"/><circle cx="206" cy="350" r="14" fill="#fff" stroke="#cfd8dc" stroke-width="2"/><circle cx="201" cy="347" r="2" fill="#263238"/><circle cx="211" cy="347" r="2" fill="#263238"/><path d="M206 352 L216 354 L206 356 Z" fill="#ff7043"/>';
        s += '<rect x="194" y="330" width="24" height="5" fill="#263238"/><rect x="199" y="318" width="14" height="13" fill="#263238"/><path d="M190 362 Q206 368 222 362" stroke="#e53935" stroke-width="5" fill="none"/>';
        s += '<g class="cn-cai">';
        for (let i = 0; i < 16; i++) { const x = (i * 47 + 13) % 240, y = (i * 71) % 420, r = 1.5 + (i % 3); s += '<circle cx="' + x + '" cy="' + (y - 420) + '" r="' + r + '" fill="#fff"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff"/>'; }
        return s + '</g>';
    },
    jardim(u) {
        let s = '<defs>' + grad(u + 'c', ['#81d4fa', '#e1f5fe']) + grad(u + 'g', ['#9ccc65', '#689f38']) + '</defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        s += '<circle cx="200" cy="52" r="20" fill="#ffeb3b"/>' + nuvem(60, 56, 1) + nuvem(150, 96, 0.7);
        s += '<path d="M0 270 Q70 230 140 262 Q200 236 240 256 L240 420 L0 420 Z" fill="#aed581"/><path d="M0 310 Q120 290 240 310 L240 420 L0 420 Z" fill="url(#' + u + 'g)"/>';
        // árvore
        s += '<rect x="22" y="200" width="16" height="110" rx="5" fill="#795548"/><circle cx="30" cy="186" r="34" fill="#66bb6a"/><circle cx="8" cy="206" r="22" fill="#4caf50"/><circle cx="52" cy="206" r="22" fill="#4caf50"/><circle cx="20" cy="180" r="4" fill="#e53935"/><circle cx="44" cy="196" r="4" fill="#e53935"/><circle cx="30" cy="210" r="4" fill="#e53935"/>';
        // cerca
        for (let x = 160; x < 240; x += 16) s += '<path d="M' + x + ' 300 L' + x + ' 262 L' + (x + 6) + ' 254 L' + (x + 12) + ' 262 L' + (x + 12) + ' 300 Z" fill="#fff" stroke="#cfd8dc" stroke-width="1.5"/>';
        s += '<rect x="156" y="270" width="84" height="6" fill="#fff"/><rect x="156" y="288" width="84" height="6" fill="#fff"/>';
        [[20, 360, '#f48fb1'], [52, 384, '#ce93d8'], [190, 370, '#fff176'], [218, 392, '#81d4fa'], [170, 400, '#f48fb1']].forEach(([x, y, c]) => { s += flor(x, y, c); });
        s += '<g class="cn-voa2"><text x="0" y="150" font-size="18">🦋</text></g>';
        return s;
    },
    chuva(u) {
        let s = '<defs>' + grad(u + 'c', ['#607d8b', '#b0bec5']) + '</defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        s += '<path d="M10 170 A110 110 0 0 1 230 170" stroke="#ef9a9a" stroke-width="7" fill="none" opacity="0.55"/><path d="M18 170 A102 102 0 0 1 222 170" stroke="#fff59d" stroke-width="7" fill="none" opacity="0.55"/><path d="M26 170 A94 94 0 0 1 214 170" stroke="#a5d6a7" stroke-width="7" fill="none" opacity="0.55"/><path d="M34 170 A86 86 0 0 1 206 170" stroke="#90caf9" stroke-width="7" fill="none" opacity="0.55"/>';
        s += nuvem(60, 50, 1.4, '#eceff1') + nuvem(180, 70, 1.2, '#cfd8dc');
        // casinhas ao fundo
        s += '<rect x="10" y="240" width="60" height="70" fill="#ffccbc"/><path d="M4 242 L40 210 L76 242 Z" fill="#8d6e63"/><rect x="30" y="270" width="18" height="40" fill="#795548"/>';
        s += '<rect x="170" y="230" width="66" height="80" fill="#c5e1a5"/><path d="M164 232 L203 198 L242 232 Z" fill="#a1887f"/><rect x="184" y="250" width="18" height="18" fill="#e1f5fe" stroke="#fff" stroke-width="3"/>';
        s += '<rect y="306" width="240" height="114" fill="#78909c"/><rect y="306" width="240" height="8" fill="#90a4ae"/>';
        s += '<ellipse cx="50" cy="372" rx="34" ry="8" fill="#b3e5fc" opacity="0.8"/><ellipse cx="196" cy="400" rx="30" ry="7" fill="#b3e5fc" opacity="0.8"/>';
        s += '<g class="cn-cai-rapido">';
        for (let i = 0; i < 22; i++) { const x = (i * 41 + 7) % 240, y = (i * 59) % 420; s += '<path d="M' + x + ' ' + (y - 420) + ' l-3 10 M' + x + ' ' + y + ' l-3 10" stroke="#e3f2fd" stroke-width="2" stroke-linecap="round" opacity="0.85"/>'; }
        return s + '</g>';
    },
    festa(u) {
        let s = '<defs>' + grad(u + 'c', ['#fff3e0', '#ffe0b2']) + '</defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        // bandeirinhas
        ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff7043', '#26c6da'].forEach((c, i) => { const x = 6 + i * 34; s += '<path d="M' + x + ' 24 L' + (x + 30) + ' 24 L' + (x + 15) + ' 50 Z" fill="' + c + '"/>'; });
        s += '<path d="M0 22 Q120 34 240 22" stroke="#8d6e63" stroke-width="2" fill="none"/>';
        ['#ef5350', '#ffca28', '#42a5f5', '#ab47bc', '#66bb6a'].forEach((c, i) => { const x = 20 + i * 48; s += '<path d="M' + x + ' 46 L' + (x + 24) + ' 46 L' + (x + 12) + ' 66 Z" fill="' + c + '"/>'; });
        s += '<path d="M0 44 Q120 56 240 44" stroke="#8d6e63" stroke-width="2" fill="none"/>';
        // mesa com bolo
        s += '<rect y="330" width="240" height="90" fill="#ffcc80"/><rect x="160" y="270" width="80" height="12" rx="4" fill="#fff"/><rect x="170" y="282" width="8" height="60" fill="#fff"/><rect x="226" y="282" width="8" height="60" fill="#fff"/>';
        s += '<rect x="176" y="236" width="52" height="34" rx="6" fill="#f8bbd0"/><rect x="176" y="236" width="52" height="10" rx="5" fill="#fff"/><rect x="200" y="220" width="4" height="16" fill="#42a5f5"/><path d="M202 212 Q206 216 202 221 Q198 216 202 212 Z" fill="#ffb300" class="cn-pisca"/>';
        s += '<text x="14" y="318" font-size="28">🎁</text>';
        s += '<g class="cn-sobe">';
        [[30, 200, '#ef5350'], [70, 260, '#42a5f5'], [150, 230, '#ffca28'], [205, 180, '#ab47bc'], [110, 300, '#66bb6a']].forEach(([x, y, c]) => {
            s += '<path d="M' + x + ' ' + (y + 18) + ' q4 14 -2 28" stroke="#9e9e9e" stroke-width="1" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="13" ry="16" fill="' + c + '"/><ellipse cx="' + (x - 4) + '" cy="' + (y - 6) + '" rx="3" ry="5" fill="#fff" opacity="0.5"/>';
        });
        s += '</g>';
        for (let i = 0; i < 14; i++) s += '<rect class="cn-pisca" style="animation-delay:' + (i % 5) * 0.4 + 's" x="' + ((i * 37) % 230) + '" y="' + (80 + (i * 53) % 220) + '" width="5" height="5" fill="' + ['#ef5350', '#ffca28', '#42a5f5', '#66bb6a'][i % 4] + '" transform="rotate(30 ' + ((i * 37) % 230) + ' ' + (80 + (i * 53) % 220) + ')"/>';
        return s;
    },
    igreja(u) {
        let s = '<defs>' + grad(u + 'c', ['#fffde7', '#fff3e0']) + '</defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        // vitral
        s += '<path d="M80 150 L80 70 Q120 20 160 70 L160 150 Z" fill="#fff" stroke="#8d6e63" stroke-width="5"/>';
        [['#ef9a9a', 'M84 148 L84 72 Q100 50 118 44 L118 148 Z'], ['#90caf9', 'M122 148 L122 44 Q140 50 156 72 L156 148 Z']].forEach(([c, d]) => { s += '<path d="' + d + '" fill="' + c + '" opacity="0.8"/>'; });
        s += '<path d="M120 60 L120 140 M100 84 L140 84" stroke="#ffd54f" stroke-width="7" stroke-linecap="round"/><path d="M84 110 L156 110" stroke="#8d6e63" stroke-width="3"/>';
        s += '<path d="M120 150 L60 330 L180 330 Z" fill="#fff59d" opacity="0.25" class="cn-pisca"/>';
        // bancos
        [[0, 300], [180, 300]].forEach(([x, y]) => { s += '<rect x="' + x + '" y="' + y + '" width="60" height="12" rx="3" fill="#a1887f"/><rect x="' + x + '" y="' + (y - 30) + '" width="60" height="12" rx="3" fill="#8d6e63"/><rect x="' + (x + 6) + '" y="' + (y + 12) + '" width="6" height="30" fill="#6d4c41"/><rect x="' + (x + 48) + '" y="' + (y + 12) + '" width="6" height="30" fill="#6d4c41"/>'; });
        s += '<rect y="340" width="240" height="80" fill="#d7ccc8"/><rect x="90" y="340" width="60" height="80" fill="#c62828" opacity="0.85"/>';
        s += flor(30, 360, '#f48fb1') + flor(210, 366, '#ce93d8') + flor(46, 384, '#fff176') + flor(196, 392, '#f48fb1');
        s += '<g class="cn-voa2"><text x="0" y="190" font-size="18">🕊️</text></g>';
        return s;
    },
    palco(u) {
        let s = '<defs><radialGradient id="' + u + 'c" cx="0.5" cy="0.2" r="0.9"><stop offset="0" stop-color="#5c6bc0"/><stop offset="1" stop-color="#1a237e"/></radialGradient></defs><rect width="240" height="420" fill="url(#' + u + 'c)"/>';
        s += '<path d="M120 0 L40 340 L200 340 Z" fill="#fff59d" opacity="0.18" class="cn-pisca"/>';
        s += '<path d="M0 0 L60 0 Q40 120 48 240 Q30 300 0 320 Z" fill="#c62828"/><path d="M240 0 L180 0 Q200 120 192 240 Q210 300 240 320 Z" fill="#c62828"/>';
        s += '<path d="M0 0 L240 0 L240 28 Q180 44 120 28 Q60 44 0 28 Z" fill="#b71c1c"/>';
        s += '<rect y="340" width="240" height="80" fill="#8d6e63"/>';
        for (let x = 0; x < 240; x += 30) s += '<path d="M' + x + ' 340 L' + x + ' 420" stroke="#6d4c41" stroke-width="1.5"/>';
        s += '<ellipse cx="120" cy="388" rx="80" ry="14" fill="#fff59d" opacity="0.35"/>';
        [[70, 80], [170, 100], [100, 140], [150, 60], [60, 190], [190, 170]].forEach(([x, y], i) => { s += '<text class="cn-pisca" style="animation-delay:' + i * 0.35 + 's" x="' + x + '" y="' + y + '" font-size="12">✨</text>'; });
        return s;
    },
};

function montarCena(cena) {
    const f = CENAS_SVG[cena] || CENAS_SVG.quarto;
    return f('c' + (++uidCena) + '_');
}
