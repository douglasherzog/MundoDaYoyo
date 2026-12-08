// ===== Lembrete de pausa =====
// Conta o tempo que a Yoyo está brincando (só com a tela aberta e ela mexendo).
// Quando passa do tempo escolhido no painel dos pais, a tela fica coberta por uma
// pausa com relógio. Recarregar a página não pula a pausa. O adulto libera
// segurando o botão "Adulto" por 3 segundos.
// Tudo fica guardado só neste aparelho.
(function () {
    var CFG = 'yoyo_pausa_cfg';
    var ESTADO = 'yoyo_pausa';
    var PASSO = 5;            // segundos entre cada conferida
    var PARADA = 90;          // sem tocar na tela por mais que isso não conta

    // (no formato fala: '...' para o coletor de frases achar e gravar a voz)
    var FALAS = {
        inicio: { fala: 'Hora da pausa! Vamos descansar os olhinhos, beber água e espreguiçar.' },
        aviso: { fala: 'Falta um minutinho para a pausa.' },
        fim: { fala: 'Pronto! A pausa acabou. Pode voltar a brincar!' }
    };

    var SUGESTOES = [
        { emoji: '💧', rotulo: 'Beber um copo de água' },
        { emoji: '🙆‍♀️', rotulo: 'Espreguiçar bem alto' },
        { emoji: '👀', rotulo: 'Olhar pela janela, bem longe' },
        { emoji: '🤸‍♀️', rotulo: 'Pular como um sapinho' },
        { emoji: '🧸', rotulo: 'Dar um abraço em alguém' }
    ];

    function ler(chave, padrao) {
        try { return JSON.parse(localStorage.getItem(chave)) || padrao; } catch (e) { return padrao; }
    }
    function gravar(chave, valor) {
        try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
    }
    function hoje() {
        var d = new Date();
        return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
    }

    function config() {
        var c = ler(CFG, {});
        return {
            jogar: typeof c.jogar === 'number' ? c.jogar : 20,
            pausa: typeof c.pausa === 'number' ? c.pausa : 5
        };
    }

    function estado() {
        var e = ler(ESTADO, {});
        if (e.dia !== hoje()) e = { dia: hoje(), seg: 0, hoje: 0, pausaAte: e.pausaAte || 0 };
        e.seg = e.seg || 0;
        e.hoje = e.hoje || 0;
        return e;
    }

    var ultimoToque = Date.now();
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (t) {
        document.addEventListener(t, function () { ultimoToque = Date.now(); }, true);
    });

    function falarAgora(texto) {
        if (typeof falar === 'function') falar(texto, { interromper: true });
    }

    // ---------- Tela da pausa ----------
    var tela = null, relogio = null, fimTimer = null;

    function criarTela() {
        if (tela) return tela;
        tela = document.createElement('div');
        tela.id = 'yoyo-pausa';
        var dicas = SUGESTOES.map(function (s) {
            return '<li><span>' + s.emoji + '</span>' + s.rotulo + '</li>';
        }).join('');
        tela.innerHTML =
            '<div class="pausa-caixa">' +
            '<div class="pausa-emoji">😴</div>' +
            '<h2 class="pausa-titulo">Hora da pausa!</h2>' +
            '<p class="pausa-sub">Vamos descansar os olhinhos um pouco.</p>' +
            '<ul class="pausa-dicas">' + dicas + '</ul>' +
            '<div class="pausa-relogio" id="pausa-relogio">5:00</div>' +
            '<button class="pausa-voltar" id="pausa-voltar" hidden>▶️ Voltar a brincar</button>' +
            '<button class="pausa-adulto" id="pausa-adulto" title="Segure 3 segundos">🔒 Adulto</button>' +
            '</div>';
        document.body.appendChild(tela);
        relogio = tela.querySelector('#pausa-relogio');

        tela.querySelector('#pausa-voltar').addEventListener('click', function () {
            esconderTela();
        });

        // Adulto: segurar 3 segundos libera na hora
        var segurando = null;
        var adulto = tela.querySelector('#pausa-adulto');
        adulto.addEventListener('pointerdown', function (ev) {
            ev.preventDefault();
            adulto.classList.add('segurando');
            segurando = setTimeout(function () {
                adulto.classList.remove('segurando');
                liberar();
            }, 3000);
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
            adulto.addEventListener(t, function () {
                clearTimeout(segurando);
                adulto.classList.remove('segurando');
            });
        });
        return tela;
    }

    function formatar(ms) {
        var s = Math.max(0, Math.ceil(ms / 1000));
        var m = Math.floor(s / 60);
        s = s % 60;
        return m + ':' + (s < 10 ? '0' : '') + s;
    }

    function mostrarTela(falarInicio) {
        criarTela();
        tela.classList.add('visivel');
        tela.classList.remove('acabou');
        tela.querySelector('#pausa-voltar').hidden = true;
        tela.querySelector('.pausa-emoji').textContent = '😴';
        tela.querySelector('.pausa-titulo').textContent = 'Hora da pausa!';
        document.documentElement.classList.add('em-pausa');
        if (falarInicio) falarAgora(FALAS.inicio.fala);
        atualizarRelogio();
    }

    function atualizarRelogio() {
        clearTimeout(fimTimer);
        var e = estado();
        var falta = (e.pausaAte || 0) - Date.now();
        if (falta > 0) {
            relogio.textContent = formatar(falta);
            fimTimer = setTimeout(atualizarRelogio, 500);
        } else {
            acabouPausa();
        }
    }

    function acabouPausa() {
        if (!tela) return;
        var e = estado();
        e.pausaAte = 0;
        e.seg = 0;
        gravar(ESTADO, e);
        relogio.textContent = '0:00';
        tela.classList.add('acabou');
        tela.querySelector('.pausa-emoji').textContent = '🌟';
        tela.querySelector('.pausa-titulo').textContent = 'A pausa acabou!';
        tela.querySelector('#pausa-voltar').hidden = false;
        falarAgora(FALAS.fim.fala);
    }

    function esconderTela() {
        clearTimeout(fimTimer);
        if (tela) tela.classList.remove('visivel');
        document.documentElement.classList.remove('em-pausa');
        ultimoToque = Date.now();
    }

    function liberar() {
        var e = estado();
        e.pausaAte = 0;
        e.seg = 0;
        gravar(ESTADO, e);
        esconderTela();
    }

    function comecarPausa() {
        var c = config();
        var e = estado();
        e.pausaAte = Date.now() + c.pausa * 60000;
        e.avisou = false;
        gravar(ESTADO, e);
        mostrarTela(true);
    }

    // ---------- Aviso de 1 minuto ----------
    function aviso() {
        var a = document.createElement('div');
        a.className = 'pausa-aviso';
        a.textContent = '⏰ Falta 1 minutinho para a pausa';
        document.body.appendChild(a);
        setTimeout(function () { a.classList.add('saindo'); }, 5000);
        setTimeout(function () { a.remove(); }, 6000);
        falarAgora(FALAS.aviso.fala);
    }

    // ---------- Contagem ----------
    var ultimoPasso = Date.now();

    function passo() {
        var agora = Date.now();
        var decorrido = (agora - ultimoPasso) / 1000;
        ultimoPasso = agora;
        var c = config();
        var e = estado();

        if (e.pausaAte && e.pausaAte > agora) {
            if (!tela || !tela.classList.contains('visivel')) mostrarTela(false);
            return;
        }
        if (tela && tela.classList.contains('visivel')) return;   // esperando "Voltar a brincar"

        // Ficou longe do jogo mais que o tempo da pausa: já descansou
        if (e.ultimo && agora - e.ultimo > c.pausa * 60000) { e.seg = 0; e.avisou = false; }

        var ativa = document.visibilityState === 'visible' && (agora - ultimoToque) / 1000 < PARADA;
        if (ativa) {
            var soma = Math.min(decorrido, PASSO * 2);
            e.seg += soma;
            e.hoje += soma;
            e.ultimo = agora;
        }

        if (c.jogar > 0) {
            var limite = c.jogar * 60;
            if (ativa && !e.avisou && limite > 120 && e.seg >= limite - 60 && e.seg < limite) {
                e.avisou = true;
                gravar(ESTADO, e);
                aviso();
                return;
            }
            if (e.seg >= limite) {
                gravar(ESTADO, e);
                comecarPausa();
                return;
            }
        }
        gravar(ESTADO, e);
    }

    function iniciar() {
        var e = estado();
        if (e.pausaAte && e.pausaAte > Date.now()) mostrarTela(false);
        else if (e.pausaAte) acabouOuLimpa(e);
        setInterval(passo, PASSO * 1000);
    }

    function acabouOuLimpa(e) {
        // Pausa terminou com o app fechado: zera e deixa brincar
        e.pausaAte = 0;
        e.seg = 0;
        e.avisou = false;
        gravar(ESTADO, e);
    }

    window.YoyoPausa = {
        config: config,
        definir: function (jogar, pausa) {
            gravar(CFG, { jogar: jogar, pausa: pausa });
        },
        minutosHoje: function () { return Math.floor(estado().hoje / 60); },
        minutosDesdePausa: function () { return Math.floor(estado().seg / 60); },
        liberar: liberar,
        // para testes
        _passo: passo
    };

    if (document.body) iniciar();
    else document.addEventListener('DOMContentLoaded', iniciar);
})();
