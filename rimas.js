// ===== Rimas da Yoyo =====
// Aparece um desenho com a palavra; a voz pergunta qual rima com ela
// e a Yoyo toca no desenho certo (não precisa saber ler).
const gruposRima = [
    [['gato', '🐱'], ['pato', '🦆'], ['rato', '🐭'], ['sapato', '👞'], ['prato', '🍽️']],
    [['pão', '🍞'], ['mão', '✋'], ['limão', '🍋'], ['balão', '🎈'], ['leão', '🦁'], ['avião', '✈️'], ['violão', '🎸']],
    [['janela', '🪟'], ['panela', '🍲'], ['vela', '🕯️'], ['estrela', '⭐']],
    [['abelha', '🐝'], ['orelha', '👂'], ['ovelha', '🐑']],
    [['uva', '🍇'], ['luva', '🧤'], ['chuva', '🌧️']],
    [['sino', '🔔'], ['menino', '👦'], ['pepino', '🥒']],
    [['foca', '🦭'], ['boca', '👄'], ['pipoca', '🍿']],
    [['bota', '👢'], ['gota', '💧']],
    [['lua', '🌙'], ['rua', '🛣️']],
    [['sol', '☀️'], ['caracol', '🐌'], ['anzol', '🪝']],
    [['flor', '🌸'], ['tambor', '🥁'], ['trator', '🚜']],
    [['martelo', '🔨'], ['castelo', '🏰'], ['chinelo', '🩴'], ['amarelo', '🟡']],
    [['foguete', '🚀'], ['sorvete', '🍦'], ['patinete', '🛴']],
    [['tomate', '🍅'], ['chocolate', '🍫'], ['abacate', '🥑']],
    [['cenoura', '🥕'], ['tesoura', '✂️']],
    [['coelho', '🐇'], ['joelho', '🦵'], ['espelho', '🪞']]
].map(g => g.map(([palavra, emoji]) => ({ palavra, emoji })));

// Todas as perguntas possíveis (uma palavra e a que rima com ela)
const rimas = [];
gruposRima.forEach((g, gi) => g.forEach(a => g.forEach(b => {
    if (a !== b) rimas.push({ palavra: a.palavra, emoji: a.emoji, correta: b.palavra, emojiCorreta: b.emoji, grupo: gi });
})));

const elementos = {
    display: document.getElementById('rhyme-target'),
    word: document.getElementById('rhyme-word'),
    options: document.getElementById('rhymes'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos')
};

let rodada = 0, pontos = 0, rimaAtual = null, travado = false;
const usadas = [];

function embaralharLista(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function iniciarRodada() {
    if (rodada >= RODADAS) { vitoria(); return; }
    rodada++;
    travado = false;
    // não repete o mesmo grupo de rima em seguida
    let tentativas = 0;
    do { rimaAtual = rimas[Math.floor(Math.random() * rimas.length)]; tentativas++; }
    while (tentativas < 50 && usadas.slice(-4).includes(rimaAtual.grupo));
    usadas.push(rimaAtual.grupo);

    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = (rodada / RODADAS * 100) + '%'; bar.textContent = rodada + ' / ' + RODADAS; }

    elementos.display.innerHTML = '<div class="rima-emoji">' + rimaAtual.emoji + '</div>';
    elementos.word.textContent = rimaAtual.palavra;
    elementos.feedback.textContent = '';
    elementos.feedback.className = 'feedback';

    // distratores: palavras de outros grupos (que não rimam)
    const outros = embaralharLista(gruposRima.filter((g, gi) => gi !== rimaAtual.grupo))
        .slice(0, YoyoModo.opcoes(4) - 1)
        .map(g => g[Math.floor(Math.random() * g.length)]);
    const certa = { palavra: rimaAtual.correta, emoji: rimaAtual.emojiCorreta };
    elementos.options.innerHTML = '';
    embaralharLista([certa].concat(outros)).forEach(op => {
        const btn = document.createElement('button');
        btn.className = 'cantiga-opcao';
        btn.innerHTML = '<span class="cantiga-opcao-emoji">' + op.emoji + '</span><span>' + op.palavra + '</span>';
        btn.addEventListener('click', () => verificar(op, btn));
        elementos.options.appendChild(btn);
    });

    setTimeout(() => falar('Qual palavra rima com ' + rimaAtual.palavra + '?'), 400);
}

function verificar(op, btn) {
    if (travado) return;
    if (op.palavra === rimaAtual.correta) {
        travado = true;
        pontos += 10;
        elementos.pontos.textContent = pontos;
        btn.classList.add('certa');
        elementos.feedback.textContent = 'Isso! ' + rimaAtual.palavra + ' rima com ' + op.palavra + '!';
        elementos.feedback.className = 'feedback success';
        playSuccess();
        falar('Isso! ' + rimaAtual.palavra + ' rima com ' + op.palavra);
        setTimeout(iniciarRodada, 2600);
    } else {
        btn.classList.add('errada');
        btn.disabled = true;
        elementos.feedback.textContent = 'Tente outra!';
        elementos.feedback.className = 'feedback error';
        playError();
        falar('Tente outra!');
    }
}

function vitoria() {
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    elementos.options.innerHTML = '';
    elementos.display.innerHTML = '<div class="rima-emoji">🎉</div>';
    elementos.word.textContent = 'Parabéns!';
    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = '100%'; bar.textContent = RODADAS + ' / ' + RODADAS; }
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar('Parabéns! Você completou o jogo!');
}

iniciarRodada();
