// ===== Vestir Boneco: efeitos (sons de cada peça, música do desfile, modo econômico, palco) =====
// Tudo é feito na hora pelo próprio navegador: nenhum arquivo de som ou imagem para baixar.

/* ====== MODO ECONÔMICO AUTOMÁTICO ======
   Mede quantos quadros por segundo a tela consegue desenhar. Se o computador
   ficar lento (menos de ~28 quadros por segundo duas vezes seguidas), liga o
   modo econômico: tira os movimentos de enfeite e deixa só o essencial.
   Fica lembrado no aparelho por 7 dias; depois testa de novo.
   Para testar: vestir.html?eco=1 (liga) ou ?eco=0 (nunca liga). */
const VestirEco = (() => {
    const CHAVE = 'yoyo_vestir_eco';
    const DIAS = 7;
    let ligado = false;
    let desligadoPorUrl = false;
    const avisar = [];

    function ligar(motivo, lembrar) {
        if (ligado) return;
        ligado = true;
        document.documentElement.classList.add('eco');
        if (lembrar) { try { localStorage.setItem(CHAVE, JSON.stringify({ t: Date.now(), motivo: motivo })); } catch (e) {} }
        try { console.info('[Vestir] modo econômico ligado: ' + motivo); } catch (e) {}
        avisar.forEach(f => { try { f(motivo); } catch (e) {} });
    }

    const pedido = new URLSearchParams(location.search).get('eco');
    if (pedido === '1') ligar('pedido no endereço', false);
    else if (pedido === '0') desligadoPorUrl = true;
    else {
        try {
            const salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
            if (salvo && Date.now() - salvo.t < DIAS * 864e5) ligar('lembrado: ' + salvo.motivo, false);
        } catch (e) {}
        if (!ligado && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) ligar('sistema pede menos movimento', false);
    }

    // Medidor de quadros por segundo (janelas de 4 segundos)
    let inicio = 0, ultimo = 0, quadros = 0, lentos = 0, ruins = 0;
    const JANELA = 4000;
    function medir(t) {
        if (ligado || desligadoPorUrl) return;
        if (document.hidden || !inicio) { inicio = t; ultimo = t; quadros = 0; lentos = 0; }
        else {
            const dt = t - ultimo;
            ultimo = t;
            if (dt > 1000) { inicio = t; quadros = 0; lentos = 0; }   // aba escondida ou pausa: recomeça
            else { quadros++; if (dt > 50) lentos++; }
            if (t - inicio >= JANELA) {
                const fps = quadros * 1000 / (t - inicio);
                if (fps < 28 || lentos > quadros * 0.25) ruins++;
                else ruins = Math.max(0, ruins - 1);
                if (ruins >= 2) ligar('computador lento (' + Math.round(fps) + ' quadros por segundo)', true);
                inicio = t; quadros = 0; lentos = 0;
            }
        }
        if (!ligado) requestAnimationFrame(medir);
    }
    if (!ligado && !desligadoPorUrl) requestAnimationFrame(medir);

    return {
        ligado: () => ligado,
        aoLigar: (f) => avisar.push(f),
        ligar: (motivo) => ligar(motivo || 'manual', true),
    };
})();
function eco() { return VestirEco.ligado(); }

/* ====== SONS ====== */
const VestirSom = (() => {
    let ruidoBuf = null;
    function ctx() {
        const c = (typeof audioCtx !== 'undefined') ? audioCtx : null;
        if (c && c.state === 'suspended') c.resume();
        return c;
    }
    function ruido(c) {
        if (!ruidoBuf) {
            ruidoBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
            const d = ruidoBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        return ruidoBuf;
    }
    // Um tom com começo e fim suaves (f2: frequência no final, para escorregar)
    function tom(c, saida, t, f1, f2, dur, tipo, vol) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = tipo || 'sine';
        o.frequency.setValueAtTime(f1, t);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(saida || c.destination);
        o.start(t); o.stop(t + dur + 0.03);
    }
    // Chiado (pano, zíper, tênis, palmas): ruído passando por um filtro
    function chiado(c, saida, t, dur, freq, q, vol, freqFim, tipo) {
        const src = c.createBufferSource();
        src.buffer = ruido(c);
        const f = c.createBiquadFilter();
        f.type = tipo || 'bandpass';
        f.frequency.setValueAtTime(freq, t);
        if (freqFim) f.frequency.exponentialRampToValueAtTime(freqFim, t + dur);
        f.Q.value = q || 1;
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur / 3));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(f); f.connect(g); g.connect(saida || c.destination);
        src.start(t, Math.random() * 0.5); src.stop(t + dur + 0.03);
    }

    const SONS = {
        plop(c, t) { tom(c, null, t, 240, 950, 0.09, 'sine', 0.4); tom(c, null, t + 0.06, 700, 500, 0.08, 'sine', 0.12); },
        tocToc(c, t) {
            [0, 0.17].forEach(d => {
                tom(c, null, t + d, 820, 620, 0.06, 'triangle', 0.32);
                chiado(c, null, t + d, 0.03, 2600, 3, 0.2);
            });
        },
        pof(c, t) { tom(c, null, t, 180, 90, 0.14, 'sine', 0.35); chiado(c, null, t, 0.12, 500, 0.8, 0.12, null, 'lowpass'); },
        ziper(c, t) {
            for (let i = 0; i < 20; i++) chiado(c, null, t + i * 0.021, 0.014, 1800 + i * 140, 6, 0.32);
            chiado(c, null, t, 0.45, 1500, 0.7, 0.06, 4200);
        },
        ting(c, t) { tom(c, null, t, 2637, null, 0.9, 'sine', 0.2); tom(c, null, t, 3951, null, 0.55, 'sine', 0.07); tom(c, null, t + 0.002, 5274, null, 0.3, 'sine', 0.04); },
        pano(c, t) { chiado(c, null, t, 0.32, 700, 0.9, 0.3, 2600); chiado(c, null, t + 0.12, 0.22, 2400, 0.9, 0.15, 900); },
        vupt(c, t) { chiado(c, null, t, 0.28, 2600, 1, 0.3, 600); tom(c, null, t + 0.18, 300, 520, 0.08, 'sine', 0.12); },
        sininho(c, t) { [1568, 2093, 2637].forEach((f, i) => tom(c, null, t + i * 0.07, f, null, 0.35, 'sine', 0.13)); },
        tictac(c, t) { [0, 0.22].forEach((d, i) => { chiado(c, null, t + d, 0.025, i ? 2400 : 3400, 6, 0.35); tom(c, null, t + d, i ? 1500 : 2000, null, 0.03, 'square', 0.05); }); },
        splash(c, t) { tom(c, null, t, 520, 160, 0.16, 'sine', 0.35); chiado(c, null, t + 0.02, 0.3, 2400, 0.8, 0.22, 500, 'lowpass'); tom(c, null, t + 0.12, 900, 1400, 0.06, 'sine', 0.1); },
        cortina(c, t) { chiado(c, null, t, 0.8, 500, 0.6, 0.12, 1800); [784, 988, 1175, 1568].forEach((f, i) => tom(c, null, t + 0.35 + i * 0.08, f, null, 0.3, 'triangle', 0.1)); },
        flash(c, t) { tom(c, null, t, 2000, 4000, 0.18, 'sine', 0.03); chiado(c, null, t + 0.18, 0.03, 3200, 2, 0.4); chiado(c, null, t + 0.25, 0.04, 1800, 2, 0.3); },
    };

    function tocar(nome) {
        const c = ctx();
        if (!c || !SONS[nome]) return;
        try { SONS[nome](c, c.currentTime + 0.01); } catch (e) {}
    }

    // Qual som cada peça faz ao ser vestida
    function daPeca(etapa, id) {
        if (etapa === 'cabeca') return id === 'nenhum' ? 'pano' : id === 'coroa' ? 'ting' : 'plop';
        if (etapa === 'tronco') return ['casaco', 'jaqueta', 'moletom', 'capa_chuva'].includes(id) ? 'ziper' : 'pano';
        if (etapa === 'pernas') return 'vupt';
        if (etapa === 'pes') return id === 'pantufa' ? 'pof' : 'tocToc';
        if (etapa === 'acessorios') return id === 'oculos' ? 'ting' : id === 'relogio' ? 'tictac' : id === 'nada' ? 'pano' : 'sininho';
        return 'pano';
    }

    /* ---- Música própria do desfile (toca enquanto o desfile está aberto) ---- */
    const N = { C2: 65.41, F2: 87.31, G2: 98, A2: 110, C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61,
        C5: 523.25, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, D6: 1174.66 };
    const BAIXO = [['C2', 'C2', 'G2', 'A2'], ['F2', 'F2', 'A2', 'C3'], ['G2', 'G2', 'D3', 'F3'], ['C3', 'G2', 'C2', 'E3']];
    const MELODIA = [['E5', 0, 'G5', 0, 'A5', 'G5', 'E5', 0], ['F5', 0, 'A5', 0, 'C6', 'A5', 'F5', 0],
                     ['G5', 0, 'B5', 0, 'D6', 'B5', 'G5', 'F5'], ['E5', 'G5', 'C6', 0, 'G5', 0, 'C5', 0]];
    let musica = null;
    function tocarMusica() {
        pararMusica();
        const c = ctx();
        if (!c) return;
        const mestre = c.createGain();
        mestre.gain.value = 0.55;
        mestre.connect(c.destination);
        const batida = 60 / 116;
        let compasso = 0, proximo = c.currentTime + 0.08;
        function agendar() {
            // agenda um compasso por vez, um pouco antes da hora (leve para o processador)
            while (proximo < c.currentTime + 0.6 && compasso < 24) {
                const b = BAIXO[compasso % 4], m = MELODIA[compasso % 4];
                for (let i = 0; i < 4; i++) {
                    const t = proximo + i * batida;
                    tom(c, mestre, t, N[b[i]], null, batida * 0.9, 'triangle', 0.32);
                    if (i % 2 === 0) tom(c, mestre, t, 130, 45, 0.16, 'sine', 0.45);          // bumbo
                    else chiado(c, mestre, t, 0.09, 1600, 1.2, 0.18);                        // palminha
                    chiado(c, mestre, t + batida / 2, 0.03, 8000, 0.7, 0.07, null, 'highpass'); // chimbal
                }
                m.forEach((n, i) => { if (n) tom(c, mestre, proximo + i * batida / 2, N[n], null, batida * 0.45, 'square', 0.035); });
                proximo += 4 * batida;
                compasso++;
            }
        }
        agendar();
        musica = { mestre: mestre, timer: setInterval(agendar, 250) };
    }
    function pararMusica() {
        if (!musica) return;
        const c = ctx();
        clearInterval(musica.timer);
        const m = musica.mestre;
        musica = null;
        try {
            m.gain.setTargetAtTime(0.0001, c.currentTime, 0.12);
            setTimeout(() => m.disconnect(), 700);
        } catch (e) {}
    }

    return { tocar: tocar, daPeca: daPeca, tocarMusica: tocarMusica, pararMusica: pararMusica };
})();

/* ====== PALCO DO DESFILE (tapete vermelho, holofotes e plateia de bichinhos) ====== */
// Área 360 x 420. O boneco anda do fundo (pequeno) até a frente (grande).
const PALCO_L = 360;
function posicaoNaPassarela(p) {          // p de 0 (fundo) a 1 (frente)
    const s = 0.48 + 0.36 * p;
    const pes = 200 + 204 * p;
    return { s: s, x: PALCO_L / 2 - 120 * s, y: pes - 396 * s };
}

// Cria uma vez as animações do caminhar (calculadas para ficarem exatas)
(function criarAnimacaoDesfile() {
    let k = '@keyframes desfileAndar {';
    const passos = 10;
    for (let i = 0; i <= passos; i++) {
        const p = i / passos, pos = posicaoNaPassarela(p);
        const pulo = i % 2 ? 5 * pos.s : 0, gira = i === passos ? 0 : (i % 2 ? 2 : -2);
        k += (p * 100).toFixed(0) + '% { transform: translate(' + pos.x.toFixed(1) + 'px,' + (pos.y - pulo).toFixed(1) + 'px) scale(' + pos.s.toFixed(3) + ') rotate(' + gira + 'deg); }';
    }
    k += '}';
    const fim = posicaoNaPassarela(1);
    k += '#desfilando { transform-origin: 0 0; transform: translate(' + fim.x.toFixed(1) + 'px,' + fim.y.toFixed(1) + 'px) scale(' + fim.s + '); }';
    k += '#desfilando.andando { animation: desfileAndar 4.4s linear; }';
    k += '@keyframes desfilePose { 0%,100% { transform: translate(' + fim.x.toFixed(1) + 'px,' + fim.y.toFixed(1) + 'px) scale(' + fim.s + '); } 40% { transform: translate(' + (fim.x - 6).toFixed(1) + 'px,' + (fim.y - 8).toFixed(1) + 'px) scale(' + (fim.s * 1.02).toFixed(3) + ') rotate(-3deg); } }';
    k += '#desfilando.pose { animation: desfilePose 1.2s ease-in-out; }';
    const st = document.createElement('style');
    st.textContent = k;
    document.head.appendChild(st);
})();

// Um bichinho da plateia, com mãozinhas que batem palma
function bichoPlateia(tipo, x, y, e, atraso) {
    const B = {
        gato:   { cor: '#ffb74d', escuro: '#ef6c00' },
        coelho: { cor: '#f5f5f5', escuro: '#bdbdbd' },
        urso:   { cor: '#a1887f', escuro: '#6d4c41' },
        cachorro: { cor: '#d7ccc8', escuro: '#8d6e63' },
        pintinho: { cor: '#fff176', escuro: '#f9a825' },
        unicornio: { cor: '#ffffff', escuro: '#ce93d8' },
    }[tipo];
    const r = 17;
    let s = '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><g class="bicho' + (tipo === 'unicornio' ? ' bicho-chefe' : '') + '" style="animation-delay:' + atraso + 's">';
    // corpo
    s += '<ellipse cx="0" cy="30" rx="18" ry="16" fill="' + B.cor + '" stroke="' + B.escuro + '" stroke-width="2"/>';
    // orelhas e enfeites de trás
    if (tipo === 'gato') s += '<path d="M-15 -8 L-12 -26 L-2 -14 Z M15 -8 L12 -26 L2 -14 Z" fill="' + B.cor + '" stroke="' + B.escuro + '" stroke-width="2"/>';
    if (tipo === 'coelho') s += '<ellipse cx="-7" cy="-26" rx="5" ry="15" fill="#fff" stroke="#bdbdbd" stroke-width="2"/><ellipse cx="7" cy="-26" rx="5" ry="15" fill="#fff" stroke="#bdbdbd" stroke-width="2"/><ellipse cx="-7" cy="-26" rx="2.4" ry="10" fill="#f8bbd0"/><ellipse cx="7" cy="-26" rx="2.4" ry="10" fill="#f8bbd0"/>';
    if (tipo === 'urso') s += '<circle cx="-13" cy="-13" r="6" fill="' + B.cor + '" stroke="' + B.escuro + '" stroke-width="2"/><circle cx="13" cy="-13" r="6" fill="' + B.cor + '" stroke="' + B.escuro + '" stroke-width="2"/>';
    if (tipo === 'cachorro') s += '<ellipse cx="-17" cy="0" rx="6" ry="12" fill="#8d6e63"/><ellipse cx="17" cy="0" rx="6" ry="12" fill="#8d6e63"/>';
    if (tipo === 'unicornio') {
        s += '<path d="M-6 -16 Q-22 -10 -20 14 Q-14 4 -12 -4 Z" fill="#f48fb1"/><path d="M-2 -18 Q-26 -2 -18 26 Q-10 10 -8 -6 Z" fill="#ce93d8"/><path d="M4 -17 Q16 -24 18 -10 Q12 -14 6 -10 Z" fill="#81d4fa"/>';
        s += '<path d="M-10 -12 L-14 -24 L-4 -16 Z M10 -12 L14 -24 L4 -16 Z" fill="#fff" stroke="#ce93d8" stroke-width="1.5"/>';
    }
    // cabeça
    s += '<circle cx="0" cy="0" r="' + r + '" fill="' + B.cor + '" stroke="' + B.escuro + '" stroke-width="2"/>';
    if (tipo === 'unicornio') s += '<path d="M-4 -15 L0 -36 L4 -15 Z" fill="#ffd54f" stroke="#f9a825" stroke-width="1.5"/><path d="M-2.5 -21 L2.5 -23 M-2 -27 L2 -29" stroke="#f9a825" stroke-width="1.2"/>';
    if (tipo === 'pintinho') s += '<path d="M-3 -16 Q0 -26 3 -16" stroke="#f9a825" stroke-width="2.5" fill="none"/>';
    // rosto
    s += '<circle cx="-6" cy="-2" r="2.6" fill="#3e2723"/><circle cx="6" cy="-2" r="2.6" fill="#3e2723"/><circle cx="-5.2" cy="-3" r="0.9" fill="#fff"/><circle cx="6.8" cy="-3" r="0.9" fill="#fff"/>';
    s += '<ellipse cx="-11" cy="5" rx="3.5" ry="2.2" fill="#ff8a80" opacity="0.6"/><ellipse cx="11" cy="5" rx="3.5" ry="2.2" fill="#ff8a80" opacity="0.6"/>';
    if (tipo === 'pintinho') s += '<path d="M-4 4 L0 9 L4 4 Z" fill="#ff9800"/>';
    else if (tipo === 'urso' || tipo === 'cachorro') s += '<ellipse cx="0" cy="6" rx="6" ry="4.5" fill="#efebe9"/><ellipse cx="0" cy="4.5" rx="2.6" ry="1.8" fill="#3e2723"/><path d="M-3 9 Q0 11.5 3 9" stroke="#3e2723" stroke-width="1.4" fill="none"/>';
    else s += '<ellipse cx="0" cy="4" rx="1.8" ry="1.3" fill="#f06292"/><path d="M-4 7 Q-2 10 0 7.5 Q2 10 4 7" stroke="#3e2723" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
    // mãozinhas (batem palma quando a plateia aplaude)
    const mao = tipo === 'unicornio' ? '#e1bee7' : B.cor;
    s += '<g class="mao-e" style="transform-origin:-14px 30px"><ellipse cx="-8" cy="24" rx="5.5" ry="7" fill="' + mao + '" stroke="' + B.escuro + '" stroke-width="1.8"/></g>';
    s += '<g class="mao-d" style="transform-origin:14px 30px"><ellipse cx="8" cy="24" rx="5.5" ry="7" fill="' + mao + '" stroke="' + B.escuro + '" stroke-width="1.8"/></g>';
    return s + '</g></g>';
}

// Monta o palco inteiro, com o boneco (svgBonecoDesfile) andando no tapete
function montarPalcoDesfile(svgBonecoDesfile) {
    const u = 'pd' + Date.now().toString(36);
    let s = '<svg viewBox="0 0 ' + PALCO_L + ' 420" xmlns="http://www.w3.org/2000/svg"><defs>' +
        '<radialGradient id="' + u + 'f" cx="0.5" cy="0.25" r="0.9"><stop offset="0" stop-color="#4a148c"/><stop offset="1" stop-color="#12002b"/></radialGradient>' +
        '<linearGradient id="' + u + 't" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e0000"/><stop offset="1" stop-color="#e53935"/></linearGradient>' +
        '<linearGradient id="' + u + 'h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffde7" stop-opacity="0.75"/><stop offset="1" stop-color="#fff59d" stop-opacity="0.08"/></linearGradient>' +
        '</defs>';
    s += '<rect width="' + PALCO_L + '" height="420" fill="url(#' + u + 'f)"/>';
    // fundo: cortina e letreiro com luzinhas
    s += '<path d="M0 0 L' + PALCO_L + ' 0 L' + PALCO_L + ' 36 Q270 54 180 36 Q90 54 0 36 Z" fill="#b71c1c"/>';
    s += '<text x="180" y="27" text-anchor="middle" font-size="19" font-weight="bold" fill="#ffd54f" stroke="#7f0000" stroke-width="0.6">✨ Desfile da Yoyo ✨</text>';
    for (let i = 0; i < 13; i++) { const x = 60 + i * 20, y = 38 + 7 * Math.abs(Math.sin(Math.PI * (x / 180))); s += '<circle class="cn-pisca" style="animation-delay:' + (i % 3) * 0.4 + 's" cx="' + x + '" cy="' + (y + 4).toFixed(1) + '" r="3" fill="#ffeb3b"/>'; }
    s += '<path d="M0 170 L' + PALCO_L + ' 170 L' + PALCO_L + ' 420 L0 420 Z" fill="#1a0033" opacity="0.55"/>';
    // tapete vermelho em perspectiva, com bordas douradas
    s += '<path d="M150 170 L210 170 L340 420 L20 420 Z" fill="url(#' + u + 't)"/>';
    s += '<path d="M150 170 L20 420 M210 170 L340 420" stroke="#ffd54f" stroke-width="4"/>';
    for (let i = 1; i < 6; i++) { const y = 170 + i * i * 9; s += '<path d="M' + (150 - (y - 170) * 0.52) + ' ' + y + ' L' + (210 + (y - 170) * 0.52) + ' ' + y + '" stroke="#b71c1c" stroke-width="1.5" opacity="0.6"/>'; }
    // holofotes (dois cones de luz que balançam)
    s += '<g class="holofote holofote-e" style="transform-origin:28px 8px"><path d="M28 8 L120 410 L230 410 Z" fill="url(#' + u + 'h)"/></g>';
    s += '<g class="holofote holofote-d" style="transform-origin:332px 8px"><path d="M332 8 L130 410 L240 410 Z" fill="url(#' + u + 'h)"/></g>';
    s += '<rect x="14" y="0" width="28" height="18" rx="5" fill="#424242"/><circle cx="28" cy="16" r="7" fill="#fffde7"/>';
    s += '<rect x="318" y="0" width="28" height="18" rx="5" fill="#424242"/><circle cx="332" cy="16" r="7" fill="#fffde7"/>';
    // plateia do fundo (dos lados do tapete)
    s += bichoPlateia('gato', 50, 214, 0.8, 0) + bichoPlateia('pintinho', 312, 212, 0.75, 0.3);
    // o boneco, com a luz do chão acompanhando
    s += '<g id="desfilando"><ellipse cx="120" cy="398" rx="78" ry="14" fill="#fff59d" opacity="0.35"/>' + svgBonecoDesfile + '</g>';
    // plateia da frente
    s += bichoPlateia('coelho', 36, 296, 1, 0.15) + bichoPlateia('urso', 40, 372, 1.1, 0.45);
    s += bichoPlateia('cachorro', 326, 300, 1, 0.6) + bichoPlateia('unicornio', 318, 372, 1.25, 0.2);
    return s + '</svg>';
}
