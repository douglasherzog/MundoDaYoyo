// ===== Emoções =====
// Dois tipos de rodada, alternando:
//  1. Situação: a voz conta o que aconteceu com a Yoyo e pergunta como ela se sente.
//  2. Rosto: a voz pede "Toque no rosto triste" e ela acha o rostinho.
// Depois de acertar uma situação, a voz dá uma dica de como lidar com o sentimento.
const emocoes = [
    { id: 'feliz', emoji: '😊', nome: 'feliz', ficou: 'ficou feliz', rosto: 'rosto feliz', dica: 'Que bom! Sorrir é muito gostoso.' },
    { id: 'triste', emoji: '😢', nome: 'triste', ficou: 'ficou triste', rosto: 'rosto triste', dica: 'Quando ficamos tristes, um abraço ajuda.' },
    { id: 'brava', emoji: '😠', nome: 'brava', ficou: 'ficou brava', rosto: 'rosto bravo', dica: 'Quando ficamos bravos, respiramos fundo e contamos até três.' },
    { id: 'medo', emoji: '😨', nome: 'com medo', ficou: 'ficou com medo', rosto: 'rosto com medo', dica: 'Quando temos medo, podemos chamar o papai ou a mamãe.' },
    { id: 'surpresa', emoji: '😲', nome: 'surpresa', ficou: 'ficou surpresa', rosto: 'rosto surpreso', dica: 'Surpresas deixam a gente de boca aberta!' },
    { id: 'sono', emoji: '😴', nome: 'com sono', ficou: 'ficou com sono', rosto: 'rosto com sono', dica: 'Hora de descansar e dormir bem.' }
];

const situacoes = [
    { cena: '🦄🎁', texto: 'A Yoyo ganhou um presente de aniversário.', emocao: 'feliz' },
    { cena: '👵🏡', texto: 'A vovó chegou para visitar a Yoyo.', emocao: 'feliz' },
    { cena: '🎠☀️', texto: 'Hoje a Yoyo vai brincar no parque!', emocao: 'feliz' },
    { cena: '🍦💥', texto: 'O sorvete da Yoyo caiu no chão.', emocao: 'triste' },
    { cena: '🎈💨', texto: 'O balão da Yoyo voou para longe.', emocao: 'triste' },
    { cena: '👋🚗', texto: 'O amiguinho foi embora e a Yoyo ficou sozinha.', emocao: 'triste' },
    { cena: '🧱💥', texto: 'Alguém derrubou a torre de blocos que a Yoyo fez.', emocao: 'brava' },
    { cena: '🧸✋', texto: 'Pegaram o brinquedo da Yoyo sem pedir.', emocao: 'brava' },
    { cena: '⛈️⚡', texto: 'Fez um trovão bem forte lá fora.', emocao: 'medo' },
    { cena: '🌑🏠', texto: 'A luz apagou e ficou tudo escuro.', emocao: 'medo' },
    { cena: '🐕💬', texto: 'Um cachorro grande latiu bem alto.', emocao: 'medo' },
    { cena: '🎉🚪', texto: 'Abriram a porta e gritaram: surpresa!', emocao: 'surpresa' },
    { cena: '🌈😮', texto: 'De repente, apareceu um arco-íris no céu.', emocao: 'surpresa' },
    { cena: '🌙🛏️', texto: 'Já é noite, e a Yoyo brincou o dia inteiro.', emocao: 'sono' },
    { cena: '🥱📖', texto: 'A mamãe está lendo uma história bem baixinho na hora de dormir.', emocao: 'sono' }
];

const PERGUNTA = 'Como a Yoyo se sente?';
const porId = id => emocoes.find(e => e.id === id);
function fraseRosto(e) { return 'Toque no ' + e.rosto + '.'; }
function fraseCertaRosto(e) { return 'Isso! Esse é o ' + e.rosto + '!'; }
function fraseCertaSituacao(e) { return 'Isso! Ela ' + e.ficou + '.'; }

const elementos = {
    cena: document.getElementById('emocao-emoji'),
    texto: document.getElementById('emocao-hint'),
    options: document.getElementById('opcoes'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos')
};

let rodada = 0, pontos = 0, atual = null, tipo = 'situacao', travado = false;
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
    tipo = rodada % 2 === 1 ? 'situacao' : 'rosto';

    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = (rodada / RODADAS * 100) + '%'; bar.textContent = rodada + ' / ' + RODADAS; }
    elementos.feedback.textContent = '';
    elementos.feedback.className = 'feedback';

    let certa;
    if (tipo === 'situacao') {
        const livres = situacoes.filter(s => !usadas.includes(s));
        atual = embaralharLista(livres.length ? livres : situacoes)[0];
        usadas.push(atual);
        certa = porId(atual.emocao);
        elementos.cena.textContent = atual.cena;
        elementos.texto.textContent = atual.texto + ' ' + PERGUNTA;
        falar(atual.texto + ' ' + PERGUNTA, { interromper: true });
    } else {
        // não repete a emoção da rodada anterior
        const anterior = atual && atual.emocao ? atual.emocao : (atual && atual.id);
        certa = embaralharLista(emocoes.filter(e => e.id !== anterior))[0];
        atual = certa;
        elementos.cena.textContent = '🔍';
        elementos.texto.textContent = fraseRosto(certa);
        falar(fraseRosto(certa), { interromper: true });
    }
    elementos.cena.classList.remove('entrando');
    void elementos.cena.offsetWidth;
    elementos.cena.classList.add('entrando');

    const outras = embaralharLista(emocoes.filter(e => e !== certa)).slice(0, YoyoModo.opcoes(4) - 1);
    elementos.options.innerHTML = '';
    embaralharLista([certa].concat(outras)).forEach(op => {
        const btn = document.createElement('button');
        btn.className = 'cantiga-opcao emocao-opcao';
        // na rodada de rosto, só o rostinho (sem o nome escrito)
        btn.innerHTML = '<span class="cantiga-opcao-emoji">' + op.emoji + '</span>' + (tipo === 'situacao' ? '<span>' + op.nome + '</span>' : '');
        btn.addEventListener('click', () => verificar(op, certa, btn));
        elementos.options.appendChild(btn);
    });
}

function verificar(op, certa, btn) {
    if (travado) return;
    if (op === certa) {
        travado = true;
        pontos += 10;
        elementos.pontos.textContent = pontos;
        btn.classList.add('certa');
        elementos.cena.textContent = certa.emoji;
        playSuccess();
        if (tipo === 'situacao') {
            elementos.feedback.textContent = fraseCertaSituacao(certa) + ' ' + certa.dica;
            elementos.feedback.className = 'feedback success';
            falar(fraseCertaSituacao(certa), { interromper: true });
            falar(certa.dica);
            setTimeout(iniciarRodada, 6500);
        } else {
            elementos.feedback.textContent = fraseCertaRosto(certa);
            elementos.feedback.className = 'feedback success';
            falar(fraseCertaRosto(certa), { interromper: true });
            setTimeout(iniciarRodada, 2800);
        }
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
    elementos.cena.textContent = '🥳';
    elementos.texto.textContent = 'Parabéns! Você conhece as emoções!';
    const bar = document.getElementById('progress-bar');
    if (bar) { bar.style.width = '100%'; bar.textContent = RODADAS + ' / ' + RODADAS; }
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    falar('Parabéns! Você conhece as emoções!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
}

iniciarRodada();
