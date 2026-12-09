// ===== Navegação fácil para a Yoyo (4 anos) =====
// Um botão só para voltar, sempre no mesmo lugar (canto de cima, à esquerda),
// grande e redondo, com a figura do lugar para onde ele leva:
//   - dentro de um jogo: a figura do mundo do jogo (🔤 🔢 🌈 🎮) -> volta para esse mundo
//   - dentro de um mundo: a casinha 🏠 -> volta para a tela dos 4 mundos
//   - na tela dos 4 mundos: não aparece (já é o começo)
// Os botões antigos ("Início", "⬅️ Mundos") ficam escondidos.
(function () {
    var MUNDOS = {
        letras: { icone: '🔤', nome: 'Mundo das Letras', c1: '#FF6B9D', c2: '#FF9A8B' },
        numeros: { icone: '🔢', nome: 'Mundo dos Números', c1: '#4D96FF', c2: '#6BCBFF' },
        descobertas: { icone: '🌈', nome: 'Mundo das Descobertas', c1: '#6BCB77', c2: '#3DA35D' },
        brincadeiras: { icone: '🎮', nome: 'Mundo das Brincadeiras', c1: '#FFB830', c2: '#FF8C42' }
    };
    // Cada jogo e o mundo onde ele mora (igual ao index.html)
    var JOGO_MUNDO = {
        'silabas': 'letras', 'alfabeto': 'letras', 'letra-inicial': 'letras', 'maiusculas': 'letras', 'palavras': 'letras',
        'ditado': 'letras', 'frases': 'letras', 'historias': 'letras', 'cantigas': 'letras', 'rimas': 'letras',
        'ordem': 'letras', 'antonimos': 'letras', 'magical': 'letras',
        'numeros': 'numeros', 'contar': 'numeros', 'formar-numeros': 'numeros', 'formas': 'numeros', 'tamanhos': 'numeros',
        'sequencia': 'numeros', 'sombra': 'numeros', 'mesmo-diferente': 'numeros', 'nao-encaixa': 'numeros',
        'antes-depois': 'numeros', 'relogio': 'numeros', 'domino': 'numeros',
        'cores': 'descobertas', 'animais': 'descobertas', 'frutas': 'descobertas', 'corpo': 'descobertas',
        'emocoes': 'descobertas', 'vestir': 'descobertas', 'semana': 'descobertas', 'meu-amigo-jesus': 'descobertas',
        'unicornio': 'descobertas',
        'memorias': 'brincadeiras', 'bichinhos': 'brincadeiras', 'basquete': 'brincadeiras', 'joaninha': 'brincadeiras',
        'pescar': 'brincadeiras', 'quebra': 'brincadeiras', 'piano': 'brincadeiras', 'repete-som': 'brincadeiras',
        'desenhar': 'brincadeiras'
    };

    // Jogos com telas dentro deles: o mesmo botão primeiro volta para o começo
    // do jogo (mostrando a figura do jogo) e só depois para o mundo.
    function $(id) { return document.getElementById(id); }
    function visivel(el) { return el && !el.hidden && el.offsetParent !== null; }
    var SUBTELAS = {
        'joaninha': {
            icone: '🐞',
            dentro: function () { var a = $('areaJogo'); return a && a.classList.contains('ativo'); },
            voltar: function () { $('btnVoltar').click(); }
        },
        'historias': {
            icone: '📚',
            dentro: function () { return visivel($('historia-palco')); },
            voltar: function () { if (typeof mostrarEscolha === 'function') mostrarEscolha(); }
        },
        'cantigas': {
            icone: '🎵',
            dentro: function () { return visivel($('cantiga-palco')); },
            voltar: function () { if (typeof mostrarEscolha === 'function') mostrarEscolha(); }
        },
        'vestir': {
            icone: '👗',
            dentro: function () { return !visivel($('select-screen')); },
            voltar: function () {
                var b = document.querySelector('.vestir-tela:not([hidden]) [id$="-voltar"]');
                if (b) b.click();
            }
        }
    };

    // ----- Modo leve (computador fraco, como o notebook da Yoyo) -----
    // Desliga só as animações de enfeite que ficam rodando sem parar (fundo
    // arco-íris, brilhos, estrelinhas piscando). O que ajuda a jogar continua.
    // Liga sozinho em processadores de 1 ou 2 núcleos; o adulto pode forçar com
    // localStorage yoyo_modo_leve = '1' (ligado) ou '0' (desligado).
    (function () {
        var escolha = null;
        try { escolha = localStorage.getItem('yoyo_modo_leve'); } catch (e) { /* ignora */ }
        var fraco = (navigator.hardwareConcurrency || 4) <= 2;
        if (escolha === '1' || (escolha !== '0' && fraco)) document.documentElement.classList.add('modo-leve');
    })();

    var pagina = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
    var noMenu = pagina === 'index';

    function guardar(chave, valor) {
        try { if (valor) sessionStorage.setItem(chave, valor); else sessionStorage.removeItem(chave); } catch (e) { /* ignora */ }
    }

    function criarBotao(tag) {
        var b = document.createElement(tag);
        b.className = 'nav-voltar';
        b.setAttribute('aria-label', 'Voltar');
        b.innerHTML = '<span class="nav-seta">⬅</span><span class="nav-icone"></span>';
        document.body.appendChild(b);
        document.body.classList.add('tem-nav-voltar');
        return b;
    }

    function iniciar() {
        if (noMenu) {
            document.body.classList.add('nav-menu');
            // Dentro de um mundo: casinha que volta para os 4 mundos
            var btn = criarBotao('button');
            btn.type = 'button';
            btn.querySelector('.nav-icone').textContent = '🏠';
            btn.style.setProperty('--nav-c1', '#B57EDC');
            btn.style.setProperty('--nav-c2', '#7E57C2');
            btn.addEventListener('click', function () {
                var visivel = document.querySelector('.mundo-jogos:not([hidden]) .mundo-voltar');
                if (visivel) visivel.click();
            });
            return;
        }

        var id = JOGO_MUNDO[pagina];
        var mundo = MUNDOS[id];
        if (!mundo) return;
        // Ao voltar, o menu abre direto neste mundo (mesmo se o jogo veio dos favoritos)
        guardar('mundoAberto', id);
        var link = criarBotao('a');
        link.href = 'index.html';
        var icone = link.querySelector('.nav-icone');
        link.style.setProperty('--nav-c1', mundo.c1);
        link.style.setProperty('--nav-c2', mundo.c2);
        var sub = SUBTELAS[pagina];
        function estaDentro() { try { return !!(sub && sub.dentro()); } catch (e) { return false; } }
        function atualizarIcone() {
            var novo = estaDentro() ? sub.icone : mundo.icone;
            if (icone.textContent !== novo) {
                icone.textContent = novo;
                link.classList.remove('nav-trocou');
                void link.offsetWidth;
                link.classList.add('nav-trocou');
            }
        }
        icone.textContent = mundo.icone;
        if (sub) setInterval(atualizarIcone, 400);
        link.addEventListener('click', function (ev) {
            if (typeof playClick === 'function') playClick();
            if (estaDentro()) {
                ev.preventDefault();
                ev.stopImmediatePropagation(); // não deixa a transição trocar de página
                try { sub.voltar(); } catch (e) { /* ignora */ }
                setTimeout(atualizarIcone, 50);
                return;
            }
            guardar('mundoAberto', id);
            guardar('voltouDoJogo', '1'); // o menu fala o nome do mundo ao chegar
        }, true);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();

    window.YoyoNavegacao = { mundos: MUNDOS, jogoMundo: JOGO_MUNDO };
})();
