// ===== Modo 4 anos =====
// Liga no painel dos pais (Ctrl+Shift+A > Config). Fica guardado no aparelho.
// Com o modo ligado:
//   - cada jogo tem 5 rodadas em vez de 10;
//   - aparecem no maximo 3 opcoes para escolher;
//   - os jogos de ler e escrever somem do menu (cartoes com data-dificil).
(function () {
    var CHAVE = 'yoyo_modo_4anos';

    function ligado() {
        try { return localStorage.getItem(CHAVE) === 'sim'; } catch (e) { return false; }
    }

    function aplicarNaPagina() {
        if (document.body) document.body.classList.toggle('modo-4-anos', ligado());
    }

    window.YoyoModo = {
        ligado: ligado,
        definir: function (sim) {
            try { localStorage.setItem(CHAVE, sim ? 'sim' : 'nao'); } catch (e) {}
            aplicarNaPagina();
        },
        // Quantas rodadas o jogo tem
        rodadas: function (normal) { return ligado() ? Math.max(3, Math.ceil(normal / 2)) : normal; },
        // Quantas opcoes aparecem para escolher (contando a certa)
        opcoes: function (normal) { return ligado() ? Math.min(normal, 3) : normal; }
    };

    // Usado pelos jogos no lugar do numero fixo 10
    window.RODADAS = window.YoyoModo.rodadas(10);

    if (document.body) aplicarNaPagina();
    else document.addEventListener('DOMContentLoaded', aplicarNaPagina);
})();
