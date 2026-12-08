// ===== Álbum de figurinhas =====
// Cada jogo terminado dá uma figurinha nova para o álbum (que fica no menu).
// Quando o álbum está completo, cada vitória dá 3 estrelas extras.
(function () {
    var CHAVE = 'yoyo_figurinhas';

    var FIGURINHAS = [
        { id: 'leao', emoji: '🦁', nome: 'o leão' },
        { id: 'unicornio', emoji: '🦄', nome: 'o unicórnio' },
        { id: 'borboleta', emoji: '🦋', nome: 'a borboleta' },
        { id: 'golfinho', emoji: '🐬', nome: 'o golfinho' },
        { id: 'panda', emoji: '🐼', nome: 'o panda' },
        { id: 'girafa', emoji: '🦒', nome: 'a girafa' },
        { id: 'tartaruga', emoji: '🐢', nome: 'a tartaruga' },
        { id: 'coruja', emoji: '🦉', nome: 'a coruja' },
        { id: 'pinguim', emoji: '🐧', nome: 'o pinguim' },
        { id: 'raposa', emoji: '🦊', nome: 'a raposa' },
        { id: 'coala', emoji: '🐨', nome: 'o coala' },
        { id: 'joaninha', emoji: '🐞', nome: 'a joaninha' },
        { id: 'polvo', emoji: '🐙', nome: 'o polvo' },
        { id: 'elefante', emoji: '🐘', nome: 'o elefante' },
        { id: 'flamingo', emoji: '🦩', nome: 'o flamingo' },
        { id: 'abelha', emoji: '🐝', nome: 'a abelha' },
        { id: 'arco-iris', emoji: '🌈', nome: 'o arco-íris' },
        { id: 'estrela', emoji: '🌟', nome: 'a estrela' },
        { id: 'sorvete', emoji: '🍦', nome: 'o sorvete' },
        { id: 'bolo', emoji: '🎂', nome: 'o bolo' },
        { id: 'foguete', emoji: '🚀', nome: 'o foguete' },
        { id: 'coroa', emoji: '👑', nome: 'a coroa' },
        { id: 'flor', emoji: '🌻', nome: 'o girassol' },
        { id: 'coracao', emoji: '💖', nome: 'o coração' }
    ];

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
        depois(function () {
            if (typeof playMagic === 'function') playMagic();
            mostrarPopup(nova.emoji, 'Figurinha nova!', tenho.length + ' de ' + FIGURINHAS.length + ' no álbum');
            if (typeof falar === 'function') falar(fraseNova(nova));
        });
        return nova;
    }

    // Monta o álbum dentro de um elemento (usado no menu)
    function montarAlbum(container) {
        var tenho = carregar();
        container.innerHTML = '';
        FIGURINHAS.forEach(function (f) {
            var tem = tenho.indexOf(f.id) !== -1;
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'figurinha' + (tem ? ' tem' : '');
            b.textContent = tem ? f.emoji : '?';
            b.addEventListener('click', function () {
                if (typeof falar !== 'function') return;
                falar(tem ? f.nome : 'Termine um jogo para ganhar essa figurinha!', { interromper: true });
            });
            container.appendChild(b);
        });
        return tenho.length;
    }

    window.YoyoFigurinhas = {
        lista: FIGURINHAS,
        ganhar: ganhar,
        montarAlbum: montarAlbum,
        quantas: function () { return carregar().length; },
        frases: function () {
            return FIGURINHAS.map(fraseNova).concat(FIGURINHAS.map(function (f) { return f.nome; }),
                ['Termine um jogo para ganhar essa figurinha!', 'Seu álbum está completo! Ganhou mais 3 estrelas!']);
        }
    };
})();
