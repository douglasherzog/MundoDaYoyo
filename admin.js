(function () {
    const ADMIN_URL = "http://127.0.0.1:8765";
    let painel = null;

    function criarPainel() {
        if (painel) return painel;

        painel = document.createElement("div");
        painel.id = "admin-panel";
        painel.innerHTML = `
            <div class="admin-content">
                <h2>Configurações do Adulto</h2>
                <div class="admin-tabs">
                    <button class="admin-tab active" data-tab="settings">⚙️ Config</button>
                    <button class="admin-tab" data-tab="progress">📊 Progresso</button>
                </div>
                <div class="admin-tab-content" id="admin-tab-settings">
                    <label class="admin-modo">
                        <input type="checkbox" id="admin-modo-4anos">
                        <span><strong>Modo 4 anos</strong><br>Jogos mais fáceis: 5 rodadas, no máximo 3 opções e sem os jogos de ler e escrever.</span>
                    </label>
                    <div class="admin-pausa">
                        <strong>⏰ Lembrete de pausa</strong>
                        <label>Pausa depois de
                            <select id="admin-pausa-jogar">
                                <option value="0">desligado</option>
                                <option value="10">10 min</option>
                                <option value="15">15 min</option>
                                <option value="20">20 min</option>
                                <option value="30">30 min</option>
                                <option value="45">45 min</option>
                                <option value="60">1 hora</option>
                            </select>
                            brincando
                        </label>
                        <label>A pausa dura
                            <select id="admin-pausa-dura">
                                <option value="2">2 min</option>
                                <option value="3">3 min</option>
                                <option value="5">5 min</option>
                                <option value="10">10 min</option>
                                <option value="15">15 min</option>
                            </select>
                        </label>
                        <span id="admin-pausa-hoje" class="admin-pausa-hoje"></span>
                    </div>
                    <div class="admin-offline" id="admin-offline">
                        <strong>📶 Jogar sem internet</strong>
                        <span id="admin-offline-texto">Verificando...</span>
                        <div class="admin-offline-barra"><div id="admin-offline-progresso"></div></div>
                        <button id="admin-offline-baixar" class="admin-btn admin-offline-btn">📥 Guardar tudo agora</button>
                    </div>
                    <div class="admin-volume">
                        <label for="admin-volume-slider">Volume do sistema</label>
                        <input type="range" id="admin-volume-slider" min="0" max="100" value="70">
                        <span id="admin-volume-value">70%</span>
                    </div>
                    <div class="admin-buttons">
                        <button id="admin-sair" class="admin-btn admin-sair">🚪 Sair para o Linux</button>
                        <button id="admin-terminal" class="admin-btn admin-terminal">🖥️ Terminal</button>
                        <button id="admin-reboot" class="admin-btn admin-reboot">🔄 Reiniciar</button>
                        <button id="admin-shutdown" class="admin-btn admin-shutdown">⏻ Desligar</button>
                        <button id="admin-close" class="admin-btn admin-close">↩️ Voltar ao jogo</button>
                    </div>
                </div>
                <div class="admin-tab-content" id="admin-tab-progress" style="display:none">
                    <div id="admin-progress-content"></div>
                    <div class="admin-buttons">
                        <button id="admin-close2" class="admin-btn admin-close">↩️ Voltar ao jogo</button>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(painel);

        const modo = painel.querySelector("#admin-modo-4anos");
        modo.checked = !!(window.YoyoModo && YoyoModo.ligado());
        modo.addEventListener("change", () => {
            if (!window.YoyoModo) return;
            YoyoModo.definir(modo.checked);
            // recarrega para o jogo aberto ja usar o modo novo
            setTimeout(() => location.reload(), 300);
        });

        ligarOffline();
        ligarPausa();

        const slider = painel.querySelector("#admin-volume-slider");
        const valor = painel.querySelector("#admin-volume-value");

        slider.addEventListener("input", () => {
            valor.textContent = `${slider.value}%`;
        });

        slider.addEventListener("change", () => {
            ajustarVolume(parseInt(slider.value, 10));
        });

        painel.querySelector("#admin-terminal").addEventListener("click", () => {
            enviarComando("/terminal");
            esconderPainel();
        });

        painel.querySelector("#admin-shutdown").addEventListener("click", () => {
            if (confirm("Desligar o computador?")) {
                enviarComando("/shutdown");
            }
        });

        painel.querySelector("#admin-sair").addEventListener("click", () => {
            if (!confirm("Abrir a tela do Linux para sair ou trocar de usuário?")) return;
            esconderPainel();
            fetch(ADMIN_URL + "/fechar", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: "{}"
            }).then((resp) => {
                if (!resp.ok) throw new Error("rota nao existe");
            }).catch(() => {
                alert("O painel dos pais não está instalado neste computador (veja os-setup/instalar-painel-dos-pais.sh). Use Ctrl+Alt+S.");
            });
        });

        painel.querySelector("#admin-reboot").addEventListener("click", () => {
            if (confirm("Reiniciar o computador?")) {
                enviarComando("/reboot");
            }
        });

        painel.querySelector("#admin-close").addEventListener("click", esconderPainel);
        painel.querySelector("#admin-close2").addEventListener("click", esconderPainel);

        painel.querySelectorAll(".admin-tab").forEach(function (tab) {
            tab.addEventListener("click", function () {
                painel.querySelectorAll(".admin-tab").forEach(function (t) { t.classList.remove("active"); });
                tab.classList.add("active");
                var tabName = tab.dataset.tab;
                painel.querySelector("#admin-tab-settings").style.display = tabName === "settings" ? "" : "none";
                painel.querySelector("#admin-tab-progress").style.display = tabName === "progress" ? "" : "none";
                if (tabName === "progress") renderProgress();
                painel.querySelector(".admin-content").scrollTop = 0;
            });
        });

        painel.addEventListener("click", (evento) => {
            if (evento.target === painel) esconderPainel();
        });

        return painel;
    }

    function mostrarPainel() {
        criarPainel();
        painel.classList.add("visible");
        pedirStatusOffline();
        mostrarTempoHoje();
    }

    // ----- Lembrete de pausa (pausa.js) -----
    function ligarPausa() {
        const jogar = painel.querySelector("#admin-pausa-jogar");
        const dura = painel.querySelector("#admin-pausa-dura");
        if (!window.YoyoPausa) { painel.querySelector(".admin-pausa").hidden = true; return; }
        const c = YoyoPausa.config();
        jogar.value = String(c.jogar);
        dura.value = String(c.pausa);
        const salvar = () => {
            YoyoPausa.definir(parseInt(jogar.value, 10), parseInt(dura.value, 10));
            dura.disabled = jogar.value === "0";
        };
        dura.disabled = jogar.value === "0";
        jogar.addEventListener("change", salvar);
        dura.addEventListener("change", salvar);
    }

    function mostrarTempoHoje() {
        const alvo = painel && painel.querySelector("#admin-pausa-hoje");
        if (!alvo || !window.YoyoPausa) return;
        const m = YoyoPausa.minutosHoje();
        const h = Math.floor(m / 60);
        const tempo = h ? h + " h " + (m % 60) + " min" : m + " min";
        alvo.textContent = "Hoje ela já brincou " + tempo + ".";
    }

    // ----- Modo sem internet: mostra quanto já está guardado no aparelho -----
    function ligarOffline() {
        const texto = painel.querySelector("#admin-offline-texto");
        const barra = painel.querySelector("#admin-offline-progresso");
        const botao = painel.querySelector("#admin-offline-baixar");
        if (!("serviceWorker" in navigator) || location.protocol === "file:") {
            texto.textContent = "Este navegador não guarda o jogo para usar sem internet.";
            botao.hidden = true;
            return;
        }
        navigator.serviceWorker.addEventListener("message", (e) => {
            const d = e.data || {};
            if (d.tipo !== "offline") return;
            const feitos = d.app[0] + d.vozes[0];
            const total = d.app[1] + d.vozes[1];
            const pct = total ? Math.floor(feitos * 100 / total) : 0;
            barra.style.width = pct + "%";
            if (d.pronto) {
                texto.textContent = "✅ Tudo guardado: funciona sem internet (" + d.vozes[1] + " falas).";
            } else if (d.baixando) {
                texto.textContent = "Guardando... " + pct + "% (" + d.vozes[0] + " de " + d.vozes[1] + " falas). Deixe a internet ligada.";
            } else if (total) {
                texto.textContent = "Guardado " + pct + "%. " + (d.erro ? "Ligue a internet e toque em Guardar tudo agora." : "Toque em Guardar tudo agora para terminar.");
            } else {
                texto.textContent = "Ainda não guardado. Ligue a internet e toque em Guardar tudo agora.";
            }
            botao.disabled = !!d.baixando;
        });
        botao.addEventListener("click", () => {
            navigator.serviceWorker.ready.then((reg) => reg.active && reg.active.postMessage({ tipo: "sincronizar", forcar: true }));
        });
    }

    function pedirStatusOffline() {
        if (!("serviceWorker" in navigator) || location.protocol === "file:") return;
        navigator.serviceWorker.ready.then((reg) => reg.active && reg.active.postMessage({ tipo: "status" }));
    }

    function esconderPainel() {
        if (painel) painel.classList.remove("visible");
    }

    function enviarComando(rota, corpo) {
        fetch(ADMIN_URL + rota, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: corpo ? JSON.stringify(corpo) : "{}"
        }).catch(() => {
            console.log("Servidor admin nao respondeu. Verifique se ele esta rodando.");
        });
    }

    function ajustarVolume(nivel) {
        enviarComando("/volume", { nivel });
    }

    function renderProgress() {
        var container = document.getElementById("admin-progress-content");
        if (!container) return;

        var stats = {};
        try { stats = JSON.parse(localStorage.getItem("yoyo_stats")) || {}; } catch (e) {}
        var earned = [];
        try { earned = JSON.parse(localStorage.getItem("yoyo_achievements")) || []; } catch (e) {}
        var stars = 0;
        try { stars = parseInt(localStorage.getItem("mundodayoyo_estrelas"), 10) || 0; } catch (e) {}

        var gamesPlayed = stats.gamesPlayed || {};
        var gameCount = Object.keys(gamesPlayed).length;
        var totalPlays = Object.values(gamesPlayed).reduce(function (a, b) { return a + b; }, 0);
        var maxStreak = stats.maxStreak || 0;
        var dailyStreak = window.YoyoAchievements ? YoyoAchievements.diasSeguidos() : (stats.dailyStreak || 0);
        var perfectGames = stats.perfectGames || 0;

        var badgeCount = earned.length;

        var gameNames = {
            'silabas': 'Palavras', 'numeros': 'Números', 'contar': 'Contar Objetos',
            'alfabeto': 'Alfabeto', 'frases': 'Frases', 'memorias': 'Memória',
            'magical': 'Mundo Mágico', 'cores': 'Cores', 'formas': 'Formas',
            'animais': 'Animais', 'letra-inicial': 'Letra Inicial',
            'maiusculas': 'Maiúsculas/Minúsculas', 'rimas': 'Rimas',
            'palavras': 'Formar Palavras', 'sequencia': 'Sequência Lógica',
            'ordem': 'Ordem Alfabética', 'ditado': 'Ditado', 'antonimos': 'Opostos',
            'relogio': 'Horas', 'corpo': 'Meu Corpo', 'desenhar': 'Desenhar/Colorir',
            'frutas': 'Frutas e Vegetais', 'emocoes': 'Emoções', 'tamanhos': 'Grande/Pequeno',
            'bichinhos': 'Caça Bichinhos', 'mesmo-diferente': 'Mesmo/Diferente',
            'nao-encaixa': 'O que não encaixa', 'antes-depois': 'Antes e Depois',
            'unicornio': 'Meu Unicórnio', 'semana': 'A Semana da Yoyo',
            'meu-amigo-jesus': 'Meu Amigo Jesus', 'pescar': 'Pescaria',
            'vestir': 'Vestir Boneco', 'domino': 'Dominó', 'formar-numeros': 'Formar Números',
            'sombra': 'Qual é a sombra?', 'quebra': 'Quebra-cabeça', 'piano': 'Piano dos bichos',
            'joaninha': 'Joaninha', 'basquete': 'Basquete', 'repete-som': 'Repete o Som'
        };

        var html = '<div style="margin-bottom:20px">';
        html += '<div style="display:flex;gap:15px;flex-wrap:wrap;margin-bottom:15px">';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">⭐ ' + stars + '</div><div class="admin-stat-label">Estrelas</div></div>';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">🎮 ' + gameCount + '</div><div class="admin-stat-label">Jogos diferentes</div></div>';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">🔥 ' + maxStreak + '</div><div class="admin-stat-label">Maior sequência</div></div>';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">🏆 ' + badgeCount + '</div><div class="admin-stat-label">Conquistas</div></div>';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">📅 ' + dailyStreak + '</div><div class="admin-stat-label">Dias seguidos</div></div>';
        html += '<div class="admin-stat-card"><div class="admin-stat-num">💯 ' + perfectGames + '</div><div class="admin-stat-label">Jogos perfeitos</div></div>';
        html += '</div>';
        html += montarRelatorio(gameNames);

        if (gameCount > 0) {
            html += '<h3 style="color:#6c5ce7;margin-bottom:10px">Jogos mais jogados</h3>';
            var sorted = Object.keys(gamesPlayed).sort(function (a, b) { return gamesPlayed[b] - gamesPlayed[a]; });
            sorted.forEach(function (g) {
                var name = gameNames[g] || g;
                var plays = gamesPlayed[g];
                var barWidth = Math.min(plays / sorted.reduce(function (m, k) { return Math.max(m, gamesPlayed[k]); }, 1) * 100, 100);
                html += '<div style="margin-bottom:8px"><span style="font-size:0.9rem">' + name + '</span>';
                html += '<div style="background:#e0e0e0;border-radius:10px;height:18px;overflow:hidden;margin-top:3px">';
                html += '<div style="background:linear-gradient(90deg,#6c5ce7,#a29bfe);height:100%;width:' + barWidth + '%;border-radius:10px"></div></div>';
                html += '<span style="font-size:0.8rem;color:#999">' + plays + ' vez' + (plays > 1 ? 'es' : '') + '</span></div>';
            });
        } else {
            html += '<p style="color:#999;text-align:center">A Yoyo ainda não jogou nada. Deixe ela explorar! 🦄</p>';
        }

        html += '</div>';
        container.innerHTML = html;

        container.querySelectorAll('[data-periodo]').forEach(function (b) {
            b.addEventListener('click', function () {
                periodoRelatorio = parseInt(b.dataset.periodo, 10);
                renderProgress();
            });
        });
        var zerar = container.querySelector('#admin-zerar-relatorio');
        if (zerar) zerar.addEventListener('click', function () {
            if (!confirm('Apagar o relatório de acertos e erros? As estrelas e figurinhas continuam.')) return;
            localStorage.removeItem('yoyo_respostas');
            renderProgress();
        });
    }

    // Jogos de brincar livre: nao tem resposta errada, ficam fora da analise
    var JOGOS_LIVRES = ['alfabeto', 'basquete', 'bichinhos', 'desenhar', 'formar-numeros',
        'pescar', 'meu-amigo-jesus', 'piano', 'semana', 'unicornio'];
    var periodoRelatorio = 7;

    function somarRespostas(jogo, dias) {
        if (!dias) return { a: jogo.a || 0, e: jogo.e || 0 };
        var limite = new Date();
        limite.setDate(limite.getDate() - (dias - 1));
        var corte = limite.getFullYear() + '-' + String(limite.getMonth() + 1).padStart(2, '0') + '-' + String(limite.getDate()).padStart(2, '0');
        var a = 0, e = 0;
        Object.keys(jogo.dias || {}).forEach(function (d) {
            if (d >= corte) { a += jogo.dias[d][0]; e += jogo.dias[d][1]; }
        });
        return { a: a, e: e };
    }

    function montarRelatorio(gameNames) {
        var dados = {};
        try { dados = JSON.parse(localStorage.getItem('yoyo_respostas')) || {}; } catch (e) {}

        var html = '<div class="relatorio">';
        html += '<h3>✅ Acertos e erros</h3>';
        html += '<div class="relatorio-periodo">';
        [[7, 'Últimos 7 dias'], [30, 'Últimos 30 dias'], [0, 'Desde o começo']].forEach(function (p) {
            html += '<button data-periodo="' + p[0] + '" class="' + (periodoRelatorio === p[0] ? 'ativo' : '') + '">' + p[1] + '</button>';
        });
        html += '</div>';

        var linhas = [];
        Object.keys(dados).forEach(function (id) {
            if (JOGOS_LIVRES.indexOf(id) !== -1) return;
            var s = somarRespostas(dados[id], periodoRelatorio);
            var total = s.a + s.e;
            if (!total) return;
            linhas.push({ id: id, nome: gameNames[id] || id, a: s.a, e: s.e, total: total, pct: Math.round(s.a * 100 / total) });
        });

        if (!linhas.length) {
            html += '<p class="relatorio-vazio">Ainda não há respostas neste período. O relatório aparece conforme a Yoyo joga. Tudo fica guardado só neste aparelho.</p></div>';
            return html;
        }

        var MINIMO = 5;
        var reforcar = linhas.filter(function (l) { return l.total >= MINIMO && l.pct < 75; })
            .sort(function (x, y) { return x.pct - y.pct; });
        var bem = linhas.filter(function (l) { return l.total >= MINIMO && l.pct >= 90; })
            .sort(function (x, y) { return y.pct - x.pct || y.total - x.total; });

        function lista(titulo, classe, itens, vazio) {
            var h = '<div class="relatorio-bloco ' + classe + '"><h4>' + titulo + '</h4>';
            if (!itens.length) return h + '<p>' + vazio + '</p></div>';
            h += '<ul>';
            itens.slice(0, 5).forEach(function (l) {
                h += '<li><strong>' + l.nome + '</strong>: acertou ' + l.pct + '% (' + l.e + ' erro' + (l.e === 1 ? '' : 's') + ' em ' + l.total + ')</li>';
            });
            return h + '</ul></div>';
        }
        html += lista('💪 Para reforçar', 'reforcar', reforcar, 'Nenhum jogo com muitos erros. 🎉');
        html += lista('🌟 Vai muito bem', 'bem', bem, 'Ainda poucas respostas para dizer.');

        html += '<h4>Todos os jogos</h4>';
        linhas.sort(function (x, y) { return x.pct - y.pct; }).forEach(function (l) {
            html += '<div class="relatorio-linha"><div class="relatorio-nome"><span>' + l.nome + '</span><span>' + l.a + ' ✔ · ' + l.e + ' ✘</span></div>';
            html += '<div class="relatorio-barra"><div class="certo" style="width:' + l.pct + '%"></div><div class="errado" style="width:' + (100 - l.pct) + '%"></div></div></div>';
        });
        html += '<p class="relatorio-nota">"Para reforçar" mostra jogos com 5 respostas ou mais e menos de 75% de acertos. Os dados ficam só neste aparelho; nada é enviado pela internet.</p>';
        html += '<button id="admin-zerar-relatorio" class="relatorio-zerar">🗑️ Zerar relatório</button>';
        return html + '</div>';
    }

    // Sem teclado (tablet/celular): segurar o dedo 3 segundos no titulo abre o painel
    let segurando = null;
    document.addEventListener("pointerdown", (evento) => {
        if (!evento.target.closest || !evento.target.closest("header h1")) return;
        segurando = setTimeout(mostrarPainel, 3000);
    });
    ["pointerup", "pointercancel", "pointerleave"].forEach((tipo) => {
        document.addEventListener(tipo, () => { clearTimeout(segurando); segurando = null; });
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.ctrlKey && evento.shiftKey && evento.key.toLowerCase() === "a") {
            evento.preventDefault();
            mostrarPainel();
        }
    });
})();
