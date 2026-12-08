// ===== Álbum de figurinhas =====
// Cada jogo terminado dá uma figurinha nova para o álbum (que fica no menu).
// Quando o álbum está completo, cada vitória dá 3 estrelas extras.
(function () {
    var CHAVE = 'yoyo_figurinhas';

    // Páginas do álbum (12 figurinhas cada)
    var TEMAS = [
        { id: 'selva', emoji: '🌳', nome: 'Selva' },
        { id: 'agua', emoji: '🌊', nome: 'Água' },
        { id: 'jardim', emoji: '🌻', nome: 'Fazenda e jardim' },
        { id: 'magia', emoji: '✨', nome: 'Magia e doces' }
    ];

    // Os ids antigos continuam iguais (ficam guardados no aparelho)
    var FIGURINHAS = [
        { id: 'leao', emoji: '🦁', nome: 'o leão', tema: 'selva' },
        { id: 'girafa', emoji: '🦒', nome: 'a girafa', tema: 'selva' },
        { id: 'elefante', emoji: '🐘', nome: 'o elefante', tema: 'selva' },
        { id: 'panda', emoji: '🐼', nome: 'o panda', tema: 'selva' },
        { id: 'coala', emoji: '🐨', nome: 'o coala', tema: 'selva' },
        { id: 'raposa', emoji: '🦊', nome: 'a raposa', tema: 'selva' },
        { id: 'coruja', emoji: '🦉', nome: 'a coruja', tema: 'selva' },
        { id: 'macaco', emoji: '🐒', nome: 'o macaco', tema: 'selva' },
        { id: 'tigre', emoji: '🐯', nome: 'o tigre', tema: 'selva' },
        { id: 'zebra', emoji: '🦓', nome: 'a zebra', tema: 'selva' },
        { id: 'papagaio', emoji: '🦜', nome: 'o papagaio', tema: 'selva' },
        { id: 'preguica', emoji: '🦥', nome: 'a preguiça', tema: 'selva' },

        { id: 'golfinho', emoji: '🐬', nome: 'o golfinho', tema: 'agua' },
        { id: 'polvo', emoji: '🐙', nome: 'o polvo', tema: 'agua' },
        { id: 'tartaruga', emoji: '🐢', nome: 'a tartaruga', tema: 'agua' },
        { id: 'pinguim', emoji: '🐧', nome: 'o pinguim', tema: 'agua' },
        { id: 'flamingo', emoji: '🦩', nome: 'o flamingo', tema: 'agua' },
        { id: 'baleia', emoji: '🐳', nome: 'a baleia', tema: 'agua' },
        { id: 'peixinho', emoji: '🐠', nome: 'o peixinho', tema: 'agua' },
        { id: 'caranguejo', emoji: '🦀', nome: 'o caranguejo', tema: 'agua' },
        { id: 'tubarao', emoji: '🦈', nome: 'o tubarão', tema: 'agua' },
        { id: 'foca', emoji: '🦭', nome: 'a foca', tema: 'agua' },
        { id: 'sapo', emoji: '🐸', nome: 'o sapo', tema: 'agua' },
        { id: 'pato', emoji: '🦆', nome: 'o pato', tema: 'agua' },

        { id: 'vaca', emoji: '🐄', nome: 'a vaca', tema: 'jardim' },
        { id: 'porquinho', emoji: '🐷', nome: 'o porquinho', tema: 'jardim' },
        { id: 'galinha', emoji: '🐔', nome: 'a galinha', tema: 'jardim' },
        { id: 'cavalo', emoji: '🐴', nome: 'o cavalo', tema: 'jardim' },
        { id: 'ovelha', emoji: '🐑', nome: 'a ovelha', tema: 'jardim' },
        { id: 'borboleta', emoji: '🦋', nome: 'a borboleta', tema: 'jardim' },
        { id: 'joaninha', emoji: '🐞', nome: 'a joaninha', tema: 'jardim' },
        { id: 'abelha', emoji: '🐝', nome: 'a abelha', tema: 'jardim' },
        { id: 'flor', emoji: '🌻', nome: 'o girassol', tema: 'jardim' },
        { id: 'sol', emoji: '☀️', nome: 'o sol', tema: 'jardim' },
        { id: 'nuvem', emoji: '☁️', nome: 'a nuvem', tema: 'jardim' },
        { id: 'pipa', emoji: '🪁', nome: 'a pipa', tema: 'jardim' },

        { id: 'unicornio', emoji: '🦄', nome: 'o unicórnio', tema: 'magia' },
        { id: 'arco-iris', emoji: '🌈', nome: 'o arco-íris', tema: 'magia' },
        { id: 'estrela', emoji: '🌟', nome: 'a estrela', tema: 'magia' },
        { id: 'coroa', emoji: '👑', nome: 'a coroa', tema: 'magia' },
        { id: 'coracao', emoji: '💖', nome: 'o coração', tema: 'magia' },
        { id: 'foguete', emoji: '🚀', nome: 'o foguete', tema: 'magia' },
        { id: 'lua', emoji: '🌙', nome: 'a lua', tema: 'magia' },
        { id: 'castelo', emoji: '🏰', nome: 'o castelo', tema: 'magia' },
        { id: 'sorvete', emoji: '🍦', nome: 'o sorvete', tema: 'magia' },
        { id: 'bolo', emoji: '🎂', nome: 'o bolo', tema: 'magia' },
        { id: 'pirulito', emoji: '🍭', nome: 'o pirulito', tema: 'magia' },
        { id: 'morango', emoji: '🍓', nome: 'o morango', tema: 'magia' }
    ];
    var paginaAlbum = 0;

    function carregar() {
        try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch (e) { return []; }
    }
    function salvar(lista) {
        try { localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) {}
    }
    function fraseNova(f) { return 'Figurinha nova: ' + f.nome + '!'; }

    var ultimaVez = 0;

    // Espera o "Parabéns" do jogo e qualquer aviso de conquista sumir antes de mostrar
    function quandoLivre(fn, tentativas) {
        tentativas = tentativas || 0;
        if (document.querySelector('.badge-popup') && tentativas < 15) {
            setTimeout(function () { quandoLivre(fn, tentativas + 1); }, 600);
            return;
        }
        fn();
    }
    function depois(fn) { setTimeout(function () { quandoLivre(fn); }, 2500); }

    function mostrarPopup(emoji, titulo, texto) {
        var antigo = document.getElementById('figurinha-popup');
        if (antigo) antigo.remove();
        var el = document.createElement('div');
        el.id = 'figurinha-popup';
        el.className = 'figurinha-popup';
        el.innerHTML = '<div class="figurinha-popup-emoji">' + emoji + '</div>' +
            '<div class="figurinha-popup-titulo">' + titulo + '</div>' +
            '<div class="figurinha-popup-texto">' + texto + '</div>';
        el.addEventListener('click', function () { el.remove(); });
        document.body.appendChild(el);
        setTimeout(function () { el.classList.add('saindo'); }, 4200);
        setTimeout(function () { el.remove(); }, 4800);
    }

    // Chamado quando um jogo termina com vitória
    function ganhar() {
        var agora = Date.now();
        if (agora - ultimaVez < 15000) return null; // uma por vitória
        ultimaVez = agora;

        var tenho = carregar();
        var faltam = FIGURINHAS.filter(function (f) { return tenho.indexOf(f.id) === -1; });
        if (!faltam.length) {
            depois(function () {
                if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
                mostrarPopup('📒', 'Álbum completo!', 'Mais 3 estrelas!');
                if (typeof falar === 'function') falar('Seu álbum está completo! Ganhou mais 3 estrelas!');
            });
            return null;
        }
        var nova = faltam[Math.floor(Math.random() * faltam.length)];
        tenho.push(nova.id);
        salvar(tenho);
        if (window.YoyoAchievements && YoyoAchievements.verificar) YoyoAchievements.verificar();
        depois(function () {
            if (typeof playMagic === 'function') playMagic();
            mostrarPopup(nova.emoji, 'Figurinha nova!', tenho.length + ' de ' + FIGURINHAS.length + ' no álbum');
            if (typeof falar === 'function') falar(fraseNova(nova));
        });
        return nova;
    }

    // Monta o álbum dentro de um elemento (usado no menu): abas por tema e as figurinhas da página
    function montarAlbum(container) {
        var tenho = carregar();
        container.innerHTML = '';
        var abas = document.createElement('div');
        abas.className = 'album-abas';
        TEMAS.forEach(function (t, i) {
            var doTema = FIGURINHAS.filter(function (f) { return f.tema === t.id; });
            var quantas = doTema.filter(function (f) { return tenho.indexOf(f.id) !== -1; }).length;
            var aba = document.createElement('button');
            aba.type = 'button';
            aba.className = 'album-aba' + (i === paginaAlbum ? ' ativa' : '') + (quantas === doTema.length ? ' completa' : '');
            aba.innerHTML = '<span class="album-aba-emoji">' + t.emoji + '</span><span>' + t.nome + '</span><small>' + quantas + ' de ' + doTema.length + '</small>';
            aba.addEventListener('click', function () {
                paginaAlbum = i;
                montarAlbum(container);
                if (typeof falar === 'function') falar('Página ' + t.nome, { interromper: true });
            });
            abas.appendChild(aba);
        });
        container.appendChild(abas);

        var grade = document.createElement('div');
        grade.className = 'album-pagina';
        FIGURINHAS.filter(function (f) { return f.tema === TEMAS[paginaAlbum].id; }).forEach(function (f) {
            var tem = tenho.indexOf(f.id) !== -1;
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'figurinha' + (tem ? ' tem' : '');
            b.textContent = tem ? f.emoji : '?';
            b.addEventListener('click', function () {
                if (typeof falar !== 'function') return;
                falar(tem ? f.nome : 'Termine um jogo para ganhar essa figurinha!', { interromper: true });
            });
            grade.appendChild(b);
        });
        container.appendChild(grade);
        return tenho.length;
    }

    window.YoyoFigurinhas = {
        lista: FIGURINHAS,
        temas: TEMAS,
        ganhar: ganhar,
        montarAlbum: montarAlbum,
        quantas: function () { return carregar().length; },
        frases: function () {
            return FIGURINHAS.map(fraseNova).concat(FIGURINHAS.map(function (f) { return f.nome; }),
                TEMAS.map(function (t) { return 'Página ' + t.nome; }),
                ['Termine um jogo para ganhar essa figurinha!', 'Seu álbum está completo! Ganhou mais 3 estrelas!']);
        }
    };
})();
