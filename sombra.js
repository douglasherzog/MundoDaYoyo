// ===== Qual é a sombra? =====
// Aparece a sombra preta de um desenho; a Yoyo toca no desenho colorido certo.
const desenhos = [
    { emoji: '🐘', nome: 'o elefante' },
    { emoji: '🦒', nome: 'a girafa' },
    { emoji: '🐢', nome: 'a tartaruga' },
    { emoji: '🐇', nome: 'o coelho' },
    { emoji: '🦋', nome: 'a borboleta' },
    { emoji: '🐌', nome: 'o caracol' },
    { emoji: '🦀', nome: 'o caranguejo' },
    { emoji: '🐓', nome: 'o galo' },
    { emoji: '🐈', nome: 'o gato' },
    { emoji: '🐕', nome: 'o cachorro' },
    { emoji: '🦆', nome: 'o pato' },
    { emoji: '🐳', nome: 'a baleia' },
    { emoji: '🍌', nome: 'a banana' },
    { emoji: '🍎', nome: 'a maçã' },
    { emoji: '🍐', nome: 'a pera' },
    { emoji: '☂️', nome: 'o guarda-chuva' },
    { emoji: '✈️', nome: 'o avião' },
    { emoji: '🚲', nome: 'a bicicleta' },
    { emoji: '🎸', nome: 'o violão' },
    { emoji: '🔑', nome: 'a chave' },
    { emoji: '⭐', nome: 'a estrela' },
    { emoji: '🌙', nome: 'a lua' },
    { emoji: '🏠', nome: 'a casa' },
    { emoji: '✂️', nome: 'a tesoura' }
];

const elementos = {
    sombra: document.getElementById('sombra'),
    opcoes: document.getElementById('opcoes'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos')
};

let rodada = 0, pontos = 0, atual = null, anterior = null, travado = false;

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
    do { atual = desenhos[Math.floor(Math.random() * desenhos.length)]; } while (atual === anterior);
    anterior = atual;

    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = (rodada / RODADAS * 100) + '%'; bar.textContent = rodada + ' / ' + RODADAS; }

    elementos.sombra.textContent = atual.emoji;
    elementos.sombra.classList.remove('revelada');
    elementos.feedback.textContent = '';
    elementos.feedback.className = 'feedback';
    falar('De quem é essa sombra?');

    const outros = embaralharLista(desenhos.filter(d => d !== atual)).slice(0, YoyoModo.opcoes(4) - 1);
    elementos.opcoes.innerHTML = '';
    embaralharLista([atual].concat(outros)).forEach(op => {
        const btn = document.createElement('button');
        btn.className = 'sombra-opcao';
        btn.textContent = op.emoji;
        btn.addEventListener('click', () => verificar(op, btn));
        elementos.opcoes.appendChild(btn);
    });
}

function verificar(op, btn) {
    if (travado) return;
    if (op === atual) {
        travado = true;
        pontos += 10;
        elementos.pontos.textContent = pontos;
        elementos.sombra.classList.add('revelada'); // a sombra ganha cor
        btn.classList.add('certa');
        elementos.feedback.textContent = 'Isso! É ' + atual.nome + '!';
        elementos.feedback.className = 'feedback success';
        playSuccess();
        falar('Isso! É ' + atual.nome + '!');
        setTimeout(iniciarRodada, 2600);
    } else {
        btn.classList.add('errada');
        btn.disabled = true;
        elementos.feedback.textContent = 'Tente outro!';
        elementos.feedback.className = 'feedback error';
        playError();
        falar('Tente outro!');
    }
}

function vitoria() {
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    elementos.opcoes.innerHTML = '';
    elementos.sombra.classList.add('revelada');
    elementos.sombra.textContent = '🎉';
    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = '100%'; bar.textContent = RODADAS + ' / ' + RODADAS; }
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar('Parabéns! Você completou o jogo!');
}

iniciarRodada();
