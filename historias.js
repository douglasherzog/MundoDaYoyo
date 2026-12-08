// ===== Histórias da Yoyo =====
// Escolhe uma história, ouve página por página (a voz gravada lê e a página
// passa sozinha) e no fim responde perguntas tocando no desenho certo.
const HISTORIAS = [
    {
        id: 'estrelinha', titulo: 'A estrelinha perdida', emoji: '⭐',
        paginas: [
            { cena: '🌙🏡', texto: 'Era uma noite bonita. A Yoyo olhava o céu pela janela.' },
            { cena: '💫⭐🌳', texto: 'De repente, uma estrelinha caiu do céu, bem no jardim!' },
            { cena: '🦄⭐😢', texto: 'A estrelinha estava triste. Ela queria voltar para casa, lá no céu.' },
            { cena: '🦉💡', texto: 'A coruja teve uma ideia: vamos pedir ajuda ao balão!' },
            { cena: '🎈⭐☁️', texto: 'A estrelinha subiu no balão, bem alto, até as nuvens.' },
            { cena: '🌌⭐😊', texto: 'Lá em cima, a estrelinha voltou a brilhar. Obrigada, amigos!' }
        ],
        perguntas: [
            { pergunta: 'O que caiu do céu?', certa: ['⭐', 'a estrelinha'], erradas: [['🍎', 'a maçã'], ['⚽', 'a bola']] },
            { pergunta: 'Quem teve a ideia de pedir ajuda?', certa: ['🦉', 'a coruja'], erradas: [['🐶', 'o cachorro'], ['🐸', 'o sapo']] },
            { pergunta: 'Como a estrelinha voltou para o céu?', certa: ['🎈', 'de balão'], erradas: [['🚲', 'de bicicleta'], ['🚂', 'de trem']] }
        ]
    },
    {
        id: 'patinho', titulo: 'O patinho e a chuva', emoji: '🦆',
        paginas: [
            { cena: '🦆🏞️', texto: 'O patinho Pipo morava perto da lagoa.' },
            { cena: '🌧️🦆😨', texto: 'Um dia, começou a chover. O Pipo ficou com medo e se escondeu.' },
            { cena: '🐸☔', texto: 'O sapo chegou pulando: não tenha medo, a chuva é amiga!' },
            { cena: '🌱🌷💧', texto: 'A chuva dá água para as plantas e para as flores.' },
            { cena: '🦆💦😄', texto: 'O Pipo pulou nas poças e fez splash, splash! Que divertido!' },
            { cena: '🌈🦆🐸', texto: 'Quando a chuva parou, apareceu um arco-íris lindo.' }
        ],
        perguntas: [
            { pergunta: 'Quem tinha medo da chuva?', certa: ['🦆', 'o patinho'], erradas: [['🐱', 'o gato'], ['🐘', 'o elefante']] },
            { pergunta: 'Quem ajudou o patinho?', certa: ['🐸', 'o sapo'], erradas: [['🦁', 'o leão'], ['🐝', 'a abelha']] },
            { pergunta: 'O que apareceu no céu no final?', certa: ['🌈', 'o arco-íris'], erradas: [['🚀', 'o foguete'], ['🌙', 'a lua']] }
        ]
    },
    {
        id: 'sementinha', titulo: 'A sementinha', emoji: '🌱',
        paginas: [
            { cena: '🦄🌰', texto: 'A Yoyo ganhou uma sementinha bem pequenininha.' },
            { cena: '🪴🦄', texto: 'Ela plantou a sementinha num vaso com terra.' },
            { cena: '💧☀️🪴', texto: 'Todo dia, a Yoyo dava água, e o sol dava calor.' },
            { cena: '🌱⏳', texto: 'A Yoyo esperou, esperou... e um broto verde apareceu!' },
            { cena: '🌿🌿', texto: 'O broto cresceu, cresceu, e ficou cheio de folhas.' },
            { cena: '🌻😊', texto: 'Um dia, nasceu um girassol amarelo, grande e bonito!' }
        ],
        perguntas: [
            { pergunta: 'O que a Yoyo plantou?', certa: ['🌰', 'a sementinha'], erradas: [['🍪', 'o biscoito'], ['🧸', 'o ursinho']] },
            { pergunta: 'O que a plantinha precisa para crescer?', certa: ['💧', 'água'], erradas: [['🍬', 'bala'], ['📺', 'televisão']] },
            { pergunta: 'Que flor nasceu no final?', certa: ['🌻', 'o girassol'], erradas: [['🌹', 'a rosa'], ['🌷', 'a tulipa']] }
        ]
    },
    {
        id: 'aniversario', titulo: 'O aniversário do ursinho', emoji: '🧸',
        paginas: [
            { cena: '🧸🎉', texto: 'Hoje é o aniversário do ursinho Bento!' },
            { cena: '🐰🎁', texto: 'A coelha trouxe um presente embrulhado com laço.' },
            { cena: '🐘🎈', texto: 'O elefante trouxe balões coloridos.' },
            { cena: '🦄🍓🎂', texto: 'A Yoyo ajudou a fazer um bolo de morango.' },
            { cena: '🎶👏', texto: 'Todos cantaram parabéns e bateram palmas.' },
            { cena: '🧸🍰🐰🐘', texto: 'O Bento dividiu o bolo com todos os amigos. Que festa feliz!' }
        ],
        perguntas: [
            { pergunta: 'De quem era o aniversário?', certa: ['🧸', 'do ursinho'], erradas: [['🐶', 'do cachorro'], ['🐟', 'do peixe']] },
            { pergunta: 'O que o elefante trouxe?', certa: ['🎈', 'balões'], erradas: [['🍌', 'bananas'], ['📚', 'livros']] },
            { pergunta: 'Qual era o sabor do bolo?', certa: ['🍓', 'morango'], erradas: [['🍫', 'chocolate'], ['🍋', 'limão']] }
        ]
    },
    {
        id: 'noe', titulo: 'Noé e a arca', emoji: '🚢',
        paginas: [
            { cena: '👴❤️', texto: 'Noé era um homem bom, que amava a Deus.' },
            { cena: '🔨🚢', texto: 'Deus pediu a Noé: construa um barco bem grande, uma arca!' },
            { cena: '🦒🦒🐘🐘', texto: 'Os animais entraram na arca, de dois em dois.' },
            { cena: '🌧️🌊🚢', texto: 'Choveu muitos dias e a água cobriu tudo. Mas a arca boiava.' },
            { cena: '🕊️🌿', texto: 'Uma pombinha voltou com um raminho verde. A chuva acabou!' },
            { cena: '🌈🙏', texto: 'Deus colocou um arco-íris no céu, como uma promessa de amor.' }
        ],
        perguntas: [
            { pergunta: 'Quem construiu a arca?', certa: ['👴', 'Noé'], erradas: [['👸', 'a princesa'], ['🧑‍🚀', 'o astronauta']] },
            { pergunta: 'Quem trouxe o raminho verde?', certa: ['🕊️', 'a pombinha'], erradas: [['🦅', 'a águia'], ['🐔', 'a galinha']] },
            { pergunta: 'O que Deus colocou no céu?', certa: ['🌈', 'o arco-íris'], erradas: [['⭐', 'a estrela'], ['☁️', 'a nuvem']] }
        ]
    }
];

const CHAVE_LIDAS = 'yoyo_historias_lidas';
const el = {
    escolha: document.getElementById('historias-escolha'),
    palco: document.getElementById('historia-palco'),
    titulo: document.getElementById('historia-titulo'),
    cena: document.getElementById('historia-cena'),
    texto: document.getElementById('historia-texto'),
    pontosPag: document.getElementById('historia-pontos'),
    aviso: document.getElementById('historia-aviso'),
    opcoes: document.getElementById('historia-opcoes'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos'),
    btnVoltar: document.getElementById('btn-voltar-pagina'),
    btnRepetir: document.getElementById('btn-repetir'),
    btnAvancar: document.getElementById('btn-avancar'),
    btnOutra: document.getElementById('btn-outra')
};

let historia = null, pagina = 0, sessao = 0, pontos = 0, perguntas = [], perguntaAtual = 0, travado = false, noFim = false;

function embaralharLista(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Fala e chama a função quando a frase termina (com tempo limite de segurança)
function falarEDepois(texto, depois) {
    let feito = false;
    const minha = sessao;
    const seguir = () => {
        if (feito || minha !== sessao) return;
        feito = true;
        depois();
    };
    falar(texto, { aoTerminar: seguir });
    setTimeout(seguir, 3000 + texto.length * 140);
}
function pararFala() {
    sessao++;
    if (typeof pararTodasFalas === 'function') pararTodasFalas();
}

function lidas() {
    try { return JSON.parse(localStorage.getItem(CHAVE_LIDAS)) || []; } catch (e) { return []; }
}
function fraseInicio(h) { return 'Era uma vez: ' + h.titulo + '!'; }
function fraseCerta(r) { return 'Isso! ' + r[1].charAt(0).toUpperCase() + r[1].slice(1) + '!'; }

// ---------- Escolher ----------
function mostrarEscolha() {
    pararFala();
    historia = null;
    el.palco.hidden = true;
    el.escolha.hidden = false;
    const ja = lidas();
    el.escolha.innerHTML = '';
    HISTORIAS.forEach(h => {
        const b = document.createElement('button');
        b.className = 'cantiga-cartao' + (ja.includes(h.id) ? ' feita' : '');
        b.innerHTML = '<span class="cantiga-cartao-emoji">' + h.emoji + '</span><span>' + h.titulo + '</span>';
        b.addEventListener('click', () => abrir(h));
        el.escolha.appendChild(b);
    });
    falar('Escolha uma história!');
}

function abrir(h) {
    historia = h;
    el.escolha.hidden = true;
    el.palco.hidden = false;
    el.titulo.textContent = h.titulo;
    pararFala();
    noFim = false;
    falarEDepois(fraseInicio(h), () => mostrarPagina(0, true));
    desenharPagina(0);
}

// ---------- Ler ----------
function desenharPagina(i) {
    pagina = i;
    const p = historia.paginas[i];
    el.cena.textContent = p.cena;
    el.cena.classList.remove('entrando');
    void el.cena.offsetWidth;
    el.cena.classList.add('entrando');
    el.texto.textContent = p.texto;
    el.texto.hidden = false;
    el.cena.hidden = false;
    el.opcoes.innerHTML = '';
    el.aviso.textContent = '';
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    el.pontosPag.innerHTML = historia.paginas.map((_, k) => '<span class="' + (k === i ? 'atual' : (k < i ? 'lida' : '')) + '"></span>').join('');
    el.btnVoltar.disabled = i === 0;
    el.btnAvancar.disabled = false;
}

// lendo = true: depois de ler a página, passa sozinha para a próxima
function mostrarPagina(i, lendo) {
    pararFala();
    desenharPagina(i);
    el.texto.classList.add('lendo');
    falarEDepois(historia.paginas[i].texto, () => {
        el.texto.classList.remove('lendo');
        if (!lendo) return;
        setTimeout(() => {
            if (historia && pagina === i && !noFim) proxima(true);
        }, 900);
    });
}

function proxima(lendo) {
    if (pagina < historia.paginas.length - 1) mostrarPagina(pagina + 1, lendo);
    else comecarPerguntas();
}

// ---------- Perguntas ----------
function comecarPerguntas() {
    pararFala();
    noFim = true;
    const quantas = YoyoModo.ligado() ? 2 : historia.perguntas.length;
    perguntas = historia.perguntas.slice(0, quantas);
    perguntaAtual = 0;
    el.texto.hidden = true;
    el.btnAvancar.disabled = true;
    el.pontosPag.innerHTML = '';
    falarEDepois('Agora responda as perguntas!', proximaPergunta);
}

function proximaPergunta() {
    if (perguntaAtual >= perguntas.length) { vitoria(); return; }
    travado = false;
    const q = perguntas[perguntaAtual];
    el.cena.textContent = '🤔';
    el.aviso.textContent = q.pergunta;
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    const ops = [q.certa].concat(q.erradas.slice(0, YoyoModo.opcoes(3) - 1));
    el.opcoes.innerHTML = '';
    embaralharLista(ops).forEach(op => {
        const b = document.createElement('button');
        b.className = 'cantiga-opcao';
        b.innerHTML = '<span class="cantiga-opcao-emoji">' + op[0] + '</span><span>' + op[1] + '</span>';
        b.addEventListener('click', () => responder(op, b));
        el.opcoes.appendChild(b);
    });
    el.opcoes.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    falar(q.pergunta, { interromper: true });
}

function responder(op, botao) {
    if (travado) return;
    const q = perguntas[perguntaAtual];
    if (op === q.certa) {
        travado = true;
        pontos += 10;
        el.pontos.textContent = pontos;
        botao.classList.add('certa');
        el.cena.textContent = q.certa[0];
        el.feedback.textContent = fraseCerta(q.certa);
        el.feedback.className = 'feedback success';
        playSuccess();
        perguntaAtual++;
        falarEDepois(fraseCerta(q.certa), () => setTimeout(proximaPergunta, 500));
    } else {
        botao.classList.add('errada');
        botao.disabled = true;
        el.feedback.textContent = 'Tente outra!';
        el.feedback.className = 'feedback error';
        playError();
        falar('Tente outra!');
    }
}

function vitoria() {
    travado = true;
    el.opcoes.innerHTML = '';
    el.cena.textContent = '🎉📖';
    el.aviso.textContent = 'Você ouviu a história toda!';
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    const ja = lidas();
    if (!ja.includes(historia.id)) {
        ja.push(historia.id);
        try { localStorage.setItem(CHAVE_LIDAS, JSON.stringify(ja)); } catch (e) {}
    }
    falar('Parabéns! Você ouviu a história toda!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    if (window.YoyoAchievements && YoyoAchievements.verificar) YoyoAchievements.verificar();
}

el.btnVoltar.addEventListener('click', () => { if (historia && !noFim && pagina > 0) mostrarPagina(pagina - 1, false); });
el.btnAvancar.addEventListener('click', () => { if (historia && !noFim) proxima(false); });
el.btnRepetir.addEventListener('click', () => {
    if (!historia) return;
    if (noFim && perguntaAtual < perguntas.length) falar(perguntas[perguntaAtual].pergunta, { interromper: true });
    else if (!noFim) mostrarPagina(pagina, false);
});
el.btnOutra.addEventListener('click', mostrarEscolha);

mostrarEscolha();
