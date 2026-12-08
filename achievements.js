/* ====== ACHIEVEMENTS SYSTEM — Badges, tracking, daily bonus ====== */
(function () {
    'use strict';

    var STORAGE_KEY = 'yoyo_achievements';
    var DAILY_KEY = 'yoyo_daily_bonus';
    var TRACK_KEY = 'yoyo_stats';

    /* ===== BADGE DEFINITIONS ===== */
    // desc = o que ela fez (quando já ganhou); meta = o que falta fazer (quando ainda não ganhou)
    function figurinhasTenho() { return window.YoyoFigurinhas ? YoyoFigurinhas.quantas() : 0; }
    function figurinhasTotal() { return window.YoyoFigurinhas ? YoyoFigurinhas.lista.length : 48; }
    function historiasLidas() { try { return (JSON.parse(localStorage.getItem('yoyo_historias_lidas')) || []).length; } catch (e) { return 0; } }
    function cantigasFeitas() { try { return (JSON.parse(localStorage.getItem('yoyo_cantigas_feitas')) || []).length; } catch (e) { return 0; } }
    var BADGES = [
        { id: 'first_star', icon: '⭐', name: 'Primeira Estrela', desc: 'Ganhou sua primeira estrela!', meta: 'Ganhe sua primeira estrela.', condition: function (s) { return s.totalStars >= 1; } },
        { id: 'ten_stars', icon: '🌟', name: 'Dez Estrelas', desc: 'Juntou 10 estrelas!', meta: 'Junte 10 estrelas.', condition: function (s) { return s.totalStars >= 10; } },
        { id: 'fifty_stars', icon: '✨', name: 'Colecionadora', desc: 'Juntou 50 estrelas!', meta: 'Junte 50 estrelas.', condition: function (s) { return s.totalStars >= 50; } },
        { id: 'hundred_stars', icon: '💫', name: 'Centenária', desc: 'Juntou 100 estrelas!', meta: 'Junte 100 estrelas.', condition: function (s) { return s.totalStars >= 100; } },
        { id: 'streak3', icon: '🔥', name: 'Três Seguidos', desc: 'Acertou 3 sem errar!', meta: 'Acerte 3 vezes sem errar.', condition: function (s) { return s.maxStreak >= 3; } },
        { id: 'streak5', icon: '⚡', name: 'Cinco Seguidos', desc: 'Acertou 5 sem errar!', meta: 'Acerte 5 vezes sem errar.', condition: function (s) { return s.maxStreak >= 5; } },
        { id: 'streak10', icon: '🏆', name: 'Imparável!', desc: 'Acertou 10 sem errar!', meta: 'Acerte 10 vezes sem errar.', condition: function (s) { return s.maxStreak >= 10; } },
        { id: 'games5', icon: '🎮', name: 'Exploradora', desc: 'Jogou 5 jogos diferentes!', meta: 'Jogue 5 jogos diferentes.', condition: function (s) { return Object.keys(s.gamesPlayed || {}).length >= 5; } },
        { id: 'games10', icon: '🗺️', name: 'Aventureira', desc: 'Jogou 10 jogos diferentes!', meta: 'Jogue 10 jogos diferentes.', condition: function (s) { return Object.keys(s.gamesPlayed || {}).length >= 10; } },
        { id: 'games_all', icon: '👑', name: 'Rainha do Mundo', desc: 'Jogou 20 jogos diferentes!', meta: 'Jogue 20 jogos diferentes.', condition: function (s) { return Object.keys(s.gamesPlayed || {}).length >= 20; } },
        { id: 'daily3', icon: '📅', name: 'Constância', desc: 'Jogou 3 dias seguidos!', meta: 'Jogue 3 dias seguidos.', condition: function (s) { return s.dailyStreak >= 3; } },
        { id: 'daily7', icon: '🎖️', name: 'Semana Perfeita', desc: 'Jogou 7 dias seguidos!', meta: 'Jogue 7 dias seguidos.', condition: function (s) { return s.dailyStreak >= 7; } },
        { id: 'daily14', icon: '🌞', name: 'Duas Semanas', desc: 'Jogou 14 dias seguidos!', meta: 'Jogue 14 dias seguidos.', condition: function (s) { return s.dailyStreak >= 14; } },
        { id: 'daily30', icon: '🗓️', name: 'Mês Inteiro', desc: 'Jogou 30 dias seguidos!', meta: 'Jogue 30 dias seguidos.', condition: function (s) { return s.dailyStreak >= 30; } },
        { id: 'perfect_game', icon: '💯', name: 'Jogo Perfeito', desc: 'Completou um jogo sem errar!', meta: 'Complete um jogo sem errar.', condition: function (s) { return s.perfectGames >= 1; } },
        { id: 'perfect5', icon: '🎯', name: 'Perfeição', desc: '5 jogos perfeitos!', meta: 'Complete 5 jogos sem errar.', condition: function (s) { return s.perfectGames >= 5; } },
        { id: 'album12', icon: '📗', name: 'Primeiras Figurinhas', desc: 'Juntou 12 figurinhas!', meta: 'Junte 12 figurinhas no álbum.', condition: function () { return figurinhasTenho() >= 12; } },
        { id: 'album24', icon: '📘', name: 'Meio Álbum', desc: 'Juntou 24 figurinhas!', meta: 'Junte 24 figurinhas no álbum.', condition: function () { return figurinhasTenho() >= 24; } },
        { id: 'album_full', icon: '📚', name: 'Álbum Completo', desc: 'Completou o álbum inteiro!', meta: 'Complete o álbum inteiro.', condition: function () { return figurinhasTenho() >= figurinhasTotal(); } },
        { id: 'cantigas', icon: '🎶', name: 'Cantora', desc: 'Completou todas as cantigas!', meta: 'Complete as 6 cantigas.', condition: function () { return cantigasFeitas() >= 6; } },
        { id: 'historias', icon: '📖', name: 'Ouvinte de Histórias', desc: 'Ouviu todas as histórias!', meta: 'Ouça as 5 histórias até o fim.', condition: function () { return historiasLidas() >= 5; } }
    ];

    /* ===== COLLECTIBLES (unicorn accessories) ===== */
    var COLLECTIBLES = [
        { id: 'mane_pink', icon: '💗', name: 'Crina Rosa', starsNeeded: 5 },
        { id: 'mane_rainbow', icon: '🌈', name: 'Crina Arco-íris', starsNeeded: 15 },
        { id: 'crown', icon: '👑', name: 'Coroa Dourada', starsNeeded: 25 },
        { id: 'wings', icon: '🦋', name: 'Asas Mágicas', starsNeeded: 40 },
        { id: 'star_horn', icon: '🌟', name: 'Chifre Estelar', starsNeeded: 60 },
        { id: 'rainbow_tail', icon: '✨', name: 'Rabo Arco-íris', starsNeeded: 80 },
        { id: 'sparkle_aura', icon: '💫', name: 'Aura Brilhante', starsNeeded: 100 },
        { id: 'golden_hooves', icon: '🏅', name: 'Cascos Dourados', starsNeeded: 150 }
    ];

    /* ===== STORAGE HELPERS ===== */
    function loadStats() {
        try {
            var data = JSON.parse(localStorage.getItem(TRACK_KEY));
            if (!data) return { totalStars: 0, maxStreak: 0, gamesPlayed: {}, dailyStreak: 0, perfectGames: 0, lastVisit: null };
            return data;
        } catch (e) {
            return { totalStars: 0, maxStreak: 0, gamesPlayed: {}, dailyStreak: 0, perfectGames: 0, lastVisit: null };
        }
    }

    function saveStats(stats) {
        try { localStorage.setItem(TRACK_KEY, JSON.stringify(stats)); } catch (e) {}
    }

    function loadEarnedBadges() {
        try {
            var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
            return data || [];
        } catch (e) { return []; }
    }

    function saveEarnedBadges(badges) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(badges)); } catch (e) {}
    }

    /* ===== TRACKING ===== */
    function trackGamePlayed(gameId) {
        var stats = loadStats();
        if (!stats.gamesPlayed) stats.gamesPlayed = {};
        stats.gamesPlayed[gameId] = (stats.gamesPlayed[gameId] || 0) + 1;
        saveStats(stats);
        checkBadges(stats);
    }

    function trackStars(totalStars) {
        var stats = loadStats();
        stats.totalStars = totalStars;
        saveStats(stats);
        checkBadges(stats);
    }

    function trackStreak(currentStreak) {
        var stats = loadStats();
        if (currentStreak > (stats.maxStreak || 0)) {
            stats.maxStreak = currentStreak;
            saveStats(stats);
            checkBadges(stats);
        }
    }

    function trackPerfectGame() {
        var stats = loadStats();
        stats.perfectGames = (stats.perfectGames || 0) + 1;
        saveStats(stats);
        checkBadges(stats);
    }

    /* ===== DIAS SEGUIDOS JOGANDO ===== */
    function chaveDia(d) {
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function registrarDiaJogado(stats) {
        var dias = stats.diasJogados || [];
        var hoje = chaveDia(new Date());
        if (dias.indexOf(hoje) === -1) dias.push(hoje);
        stats.diasJogados = dias.slice(-90);
        stats.melhorSequencia = Math.max(stats.melhorSequencia || 0, stats.dailyStreak || 0);
    }
    // Sequência atual: conta para trás a partir de hoje (ou de ontem, se hoje ainda não jogou)
    function sequenciaAtual(stats) {
        var dias = stats.diasJogados || [];
        var d = new Date();
        if (dias.indexOf(chaveDia(d)) === -1) d.setDate(d.getDate() - 1);
        var n = 0;
        while (dias.indexOf(chaveDia(d)) !== -1) { n++; d.setDate(d.getDate() - 1); }
        return n;
    }
    function jogouHoje(stats) { return (stats.diasJogados || []).indexOf(chaveDia(new Date())) !== -1; }

    /* ===== DAILY BONUS ===== */
    function checkDailyBonus() {
        var stats = loadStats();
        var today = new Date().toDateString();
        var lastVisit = stats.lastVisit;

        if (lastVisit === today) return null;

        var yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        var yesterdayStr = yesterday.toDateString();

        if (lastVisit === yesterdayStr) {
            stats.dailyStreak = (stats.dailyStreak || 0) + 1;
        } else {
            stats.dailyStreak = 1;
        }

        stats.lastVisit = today;
        registrarDiaJogado(stats);
        saveStats(stats);
        checkBadges(stats);

        var bonus = Math.min(stats.dailyStreak * 2, 10);
        if (typeof adicionarEstrelas === 'function') {
            adicionarEstrelas(bonus);
        }
        return { streak: stats.dailyStreak, bonus: bonus };
    }

    /* ===== BADGE CHECKING ===== */
    function checkBadges(stats) {
        var earned = loadEarnedBadges();
        var newBadges = [];

        BADGES.forEach(function (badge) {
            if (earned.indexOf(badge.id) === -1 && badge.condition(stats)) {
                earned.push(badge.id);
                newBadges.push(badge);
            }
        });

        if (newBadges.length > 0) {
            saveEarnedBadges(earned);
            newBadges.forEach(function (badge, i) {
                setTimeout(function () { showBadgePopup(badge); }, i * 1200);
            });
        }
    }

    function showBadgePopup(badge) {
        var popup = document.createElement('div');
        popup.className = 'badge-popup';
        popup.style.cssText = [
            'position:fixed', 'top:50%', 'left:50%', 'transform:translate(-50%,-50%)',
            'background:linear-gradient(135deg,#6c5ce7,#a29bfe)', 'color:#fff',
            'padding:25px 40px', 'border-radius:25px', 'z-index:99999',
            'text-align:center', 'box-shadow:0 10px 40px rgba(108,92,231,0.5)',
            'animation:badgePop 0.5s cubic-bezier(0.34,1.56,0.64,1)'
        ].join(';');
        popup.innerHTML =
            '<div style="font-size:4rem;margin-bottom:10px">' + badge.icon + '</div>' +
            '<div style="font-size:1.5rem;font-weight:bold;margin-bottom:5px">Nova Conquista!</div>' +
            '<div style="font-size:1.3rem;margin-bottom:5px">' + badge.name + '</div>' +
            '<div style="font-size:1rem;opacity:0.9">' + badge.desc + '</div>';
        document.body.appendChild(popup);

        if (typeof YoyoMascot !== 'undefined') {
            YoyoMascot.setMood('celebrate');
            YoyoMascot.say('Nova conquista! ' + badge.name + '!');
        }
        if (typeof playVictory === 'function') playVictory();
        if (typeof falar === 'function') falar('Nova conquista: ' + badge.name + '!');

        setTimeout(function () {
            popup.style.transition = 'opacity 0.5s, transform 0.5s';
            popup.style.opacity = '0';
            popup.style.transform = 'translate(-50%,-50%) scale(0.5)';
            setTimeout(function () { popup.remove(); }, 500);
        }, 3000);
    }

    /* ===== PÁGINA DE CONQUISTAS (mundo "Conquistas" do menu) ===== */
    var LETRAS_SEMANA = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

    function fraseDias(n) {
        if (n <= 0) return 'Jogue hoje para começar uma sequência!';
        if (n === 1) return 'Um dia jogando! Volte amanhã para continuar!';
        return n + ' dias seguidos jogando!';
    }
    function fraseBadge(b, tem) { return tem ? b.name + '! ' + b.desc : 'Para ganhar: ' + b.meta; }
    function fraseAcessorio(c, tem) { return tem ? c.name + '!' : 'Junte ' + c.starsNeeded + ' estrelas para ganhar.'; }
    function dizer(texto) { if (typeof falar === 'function') falar(texto, { interromper: true }); }

    function montarConquistas(container) {
        migrarDias();
        var stats = loadStats();
        var earned = loadEarnedBadges();
        var estrelas = typeof carregarEstrelas === 'function' ? carregarEstrelas() : (stats.totalStars || 0);
        var collected = getEarnedCollectibles(estrelas);
        var seq = sequenciaAtual(stats);
        var melhor = Math.max(stats.melhorSequencia || 0, seq);
        container.innerHTML = '';

        // --- Dias seguidos ---
        var caixa = document.createElement('button');
        caixa.type = 'button';
        caixa.className = 'conq-dias' + (seq > 0 ? ' acesa' : '');
        var semana = '';
        for (var i = 6; i >= 0; i--) {
            var d = new Date(); d.setDate(d.getDate() - i);
            var jogou = (stats.diasJogados || []).indexOf(chaveDia(d)) !== -1;
            semana += '<span class="conq-dia' + (jogou ? ' jogou' : '') + (i === 0 ? ' hoje' : '') + '"><b>' + (jogou ? '⭐' : '·') + '</b><small>' + (i === 0 ? 'hoje' : LETRAS_SEMANA[d.getDay()]) + '</small></span>';
        }
        caixa.innerHTML = '<div class="conq-fogo">' + (seq > 0 ? '🔥' : '🌱') + '<span>' + seq + '</span></div>' +
            '<div class="conq-dias-texto"><strong>' + (seq === 1 ? '1 dia jogando' : seq + ' dias seguidos') + '</strong>' +
            '<small>' + (jogouHoje(stats) ? 'Você já jogou hoje! 🎉' : (seq > 0 ? 'Jogue hoje para não perder a sequência!' : 'Jogue hoje para começar!')) + '</small>' +
            '<small>Recorde: ' + melhor + ' dia' + (melhor === 1 ? '' : 's') + '</small></div>' +
            '<div class="conq-semana">' + semana + '</div>';
        caixa.addEventListener('click', function () { dizer(fraseDias(seq)); });
        container.appendChild(caixa);

        // --- Conquistas ---
        var t1 = document.createElement('h3');
        t1.className = 'conq-titulo';
        t1.textContent = '🏆 Conquistas: ' + earned.length + ' de ' + BADGES.length;
        container.appendChild(t1);
        var grade = document.createElement('div');
        grade.className = 'conq-grade';
        BADGES.forEach(function (b) {
            var tem = earned.indexOf(b.id) !== -1;
            var el = document.createElement('button');
            el.type = 'button';
            el.className = 'conq-item' + (tem ? ' tem' : '');
            el.innerHTML = '<span class="conq-icone">' + b.icon + '</span><span class="conq-nome">' + b.name + '</span>' + (tem ? '' : '<span class="conq-cadeado">🔒</span>');
            el.addEventListener('click', function () { dizer(fraseBadge(b, tem)); });
            grade.appendChild(el);
        });
        container.appendChild(grade);

        // --- Acessórios do unicórnio ---
        var t2 = document.createElement('h3');
        t2.className = 'conq-titulo';
        t2.textContent = '🦄 Acessórios do Unicórnio';
        container.appendChild(t2);
        var grade2 = document.createElement('div');
        grade2.className = 'conq-grade';
        COLLECTIBLES.forEach(function (c) {
            var tem = collected.indexOf(c.id) !== -1;
            var el = document.createElement('button');
            el.type = 'button';
            el.className = 'conq-item acessorio' + (tem ? ' tem' : '');
            el.innerHTML = '<span class="conq-icone">' + c.icon + '</span><span class="conq-nome">' + (tem ? c.name : c.starsNeeded + ' ⭐') + '</span>' + (tem ? '' : '<span class="conq-cadeado">🔒</span>');
            el.addEventListener('click', function () { dizer(fraseAcessorio(c, tem)); });
            grade2.appendChild(el);
        });
        container.appendChild(grade2);
        return { conquistas: earned.length, dias: seq };
    }

    // Todas as frases faladas aqui (para gravar com o Piper)
    function frasesConquistas() {
        var f = [fraseDias(0), fraseDias(1)];
        for (var n = 2; n <= 90; n++) f.push(fraseDias(n));
        BADGES.forEach(function (b) { f.push(fraseBadge(b, true), fraseBadge(b, false), 'Nova conquista: ' + b.name + '!'); });
        COLLECTIBLES.forEach(function (c) { f.push(fraseAcessorio(c, true), fraseAcessorio(c, false)); });
        return f;
    }

    function getEarnedCollectibles(totalStars) {
        return COLLECTIBLES.filter(function (c) { return totalStars >= c.starsNeeded; }).map(function (c) { return c.id; });
    }

    /* ===== DAILY BONUS POPUP ===== */
    function showDailyBonusPopup(info) {
        var popup = document.createElement('div');
        popup.style.cssText = [
            'position:fixed', 'top:50%', 'left:50%', 'transform:translate(-50%,-50%)',
            'background:linear-gradient(135deg,#ff9a9e,#fad0c4)', 'color:#fff',
            'padding:30px 50px', 'border-radius:30px', 'z-index:99999',
            'text-align:center', 'box-shadow:0 10px 40px rgba(255,154,158,0.5)',
            'animation:badgePop 0.5s cubic-bezier(0.34,1.56,0.64,1)', 'pointer-events:none'
        ].join(';');
        popup.innerHTML =
            '<div style="font-size:3.5rem;margin-bottom:10px">🎁</div>' +
            '<div style="font-size:1.8rem;font-weight:bold;margin-bottom:8px">Bônus Diário!</div>' +
            '<div style="font-size:1.3rem;margin-bottom:5px">' + (info.streak > 1 ? '🔥 ' + info.streak + ' dias seguidos jogando!' : 'Que bom te ver hoje!') + '</div>' +
            '<div style="font-size:2rem;font-weight:bold">+' + info.bonus + ' ⭐</div>';
        document.body.appendChild(popup);

        if (typeof YoyoMascot !== 'undefined') {
            YoyoMascot.say('Que bom que você voltou! Ganhou ' + info.bonus + ' estrelas de bônus!');
        }

        setTimeout(function () {
            popup.style.transition = 'opacity 0.5s, transform 0.5s';
            popup.style.opacity = '0';
            popup.style.transform = 'translate(-50%,-50%) scale(0.5)';
            setTimeout(function () { popup.remove(); }, 500);
        }, 4000);
    }

    /* ===== INIT ===== */
    var badgeStyle = document.createElement('style');
    badgeStyle.textContent = '@keyframes badgePop{0%{opacity:0;transform:translate(-50%,-50%) scale(0.3)}100%{opacity:1;transform:translate(-50%,-50%) scale(1)}}';
    document.head.appendChild(badgeStyle);

    function init() {
        migrarDias();
        var gameMatch = window.location.pathname.match(/\/([a-z-]+)\.html/i);
        if (gameMatch && gameMatch[1] !== 'index') {
            trackGamePlayed(gameMatch[1]);
            // primeiro jogo do dia: conta mais um dia seguido jogando e dá o bônus
            var bonus = checkDailyBonus();
            if (bonus) {
                setTimeout(function () { showDailyBonusPopup(bonus); }, 1200);
            }
        }

        var stars = typeof carregarEstrelas === 'function' ? carregarEstrelas() : 0;
        trackStars(stars);
    }

    // Quem já jogava antes: monta os dias seguidos a partir da última visita
    function migrarDias() {
        var stats = loadStats();
        if (stats.diasJogados || !stats.lastVisit || !stats.dailyStreak) return;
        var fim = new Date(stats.lastVisit);
        if (isNaN(fim)) return;
        var dias = [];
        for (var i = stats.dailyStreak - 1; i >= 0; i--) {
            var d = new Date(fim); d.setDate(d.getDate() - i); dias.push(chaveDia(d));
        }
        stats.diasJogados = dias;
        stats.melhorSequencia = Math.max(stats.melhorSequencia || 0, stats.dailyStreak);
        saveStats(stats);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    /* ===== GLOBAL API ===== */
    window.YoyoAchievements = {
        trackGamePlayed: trackGamePlayed,
        trackStars: trackStars,
        trackStreak: trackStreak,
        trackPerfectGame: trackPerfectGame,
        checkDailyBonus: checkDailyBonus,
        getStats: loadStats,
        getBadges: function () { return BADGES; },
        getEarnedBadges: loadEarnedBadges,
        getCollectibles: function () { return COLLECTIBLES; },
        getEarnedCollectibles: function () { return getEarnedCollectibles(loadStats().totalStars); },
        montarConquistas: montarConquistas,
        frases: frasesConquistas,
        diasSeguidos: function () { migrarDias(); return sequenciaAtual(loadStats()); },
        verificar: function () { checkBadges(loadStats()); }
    };
})();
