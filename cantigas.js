// ===== Cantigas da Yoyo =====
// Escolhe uma cantiga de roda, ouve verso por verso (com o verso aceso na tela)
// e depois completa a palavra que falta tocando no desenho certo.
const CANTIGAS = [
    {
        id: 'aranha', titulo: 'A dona aranha', emoji: '🕷️',
        versos: [
            'A dona aranha subiu pela parede.',
            'Veio a chuva forte e a derrubou.',
            'Já passou a chuva, o sol já vem surgindo.',
            'E a dona aranha continua a subir.'
        ],
        lacunas: [
            { verso: 0, palavra: 'aranha', emoji: '🕷️' },
            { verso: 0, palavra: 'parede', emoji: '🧱' },
            { verso: 1, palavra: 'chuva', emoji: '🌧️' },
            { verso: 2, palavra: 'sol', emoji: '☀️' }
        ]
    },
    {
        id: 'borboletinha', titulo: 'Borboletinha', emoji: '🦋',
        versos: [
            'Borboletinha está na cozinha,',
            'fazendo chocolate para a madrinha.',
            'Poti, poti, perna de pau,',
            'olho de vidro e nariz de pica-pau.'
        ],
        lacunas: [
            { verso: 0, palavra: 'cozinha', emoji: '🍳' },
            { verso: 1, palavra: 'chocolate', emoji: '🍫' },
            { verso: 2, palavra: 'pau', emoji: '🪵' },
            { verso: 3, palavra: 'olho', emoji: '👁️' }
        ]
    },
    {
        id: 'sapo', titulo: 'O sapo não lava o pé', emoji: '🐸',
        versos: [
            'O sapo não lava o pé.',
            'Não lava porque não quer.',
            'Ele mora lá na lagoa,',
            'não lava o pé porque não quer.',
            'Mas que chulé!'
        ],
        lacunas: [
            { verso: 0, palavra: 'sapo', emoji: '🐸' },
            { verso: 0, palavra: 'pé', emoji: '🦶' },
            { verso: 2, palavra: 'lagoa', emoji: '🏞️' },
            { verso: 4, palavra: 'chulé', emoji: '🧦' }
        ]
    },
    {
        id: 'balao', titulo: 'Cai, cai, balão', emoji: '🎈',
        versos: [
            'Cai, cai, balão, cai, cai, balão,',
            'aqui na minha mão.',
            'Não cai não, não cai não, não cai não,',
            'cai na rua do sabão.'
        ],
        lacunas: [
            { verso: 0, palavra: 'balão', emoji: '🎈' },
            { verso: 1, palavra: 'mão', emoji: '✋' },
            { verso: 3, palavra: 'rua', emoji: '🛣️' },
            { verso: 3, palavra: 'sabão', emoji: '🧼' }
        ]
    },
    {
        id: 'rua', titulo: 'Se essa rua fosse minha', emoji: '💎',
        versos: [
            'Se essa rua, se essa rua fosse minha,',
            'eu mandava, eu mandava ladrilhar,',
            'com pedrinhas, com pedrinhas de brilhante,',
            'para o meu, para o meu amor passar.'
        ],
        lacunas: [
            { verso: 0, palavra: 'rua', emoji: '🛣️' },
            { verso: 2, palavra: 'pedrinhas', emoji: '🪨' },
            { verso: 2, palavra: 'brilhante', emoji: '💎' },
            { verso: 3, palavra: 'amor', emoji: '❤️' }
        ]
    },
    {
        id: 'peixe', titulo: 'Peixe vivo', emoji: '🐟',
        versos: [
            'Como pode o peixe vivo',
            'viver fora da água fria?',
            'Como poderei viver,',
            'sem a tua, sem a tua,',
            'sem a tua companhia?'
        ],
        lacunas: [
            { verso: 0, palavra: 'peixe', emoji: '🐟' },
            { verso: 1, palavra: 'água', emoji: '💧' },
            { verso: 1, palavra: 'fria', emoji: '🥶' },
            { verso: 4, palavra: 'companhia', emoji: '👫' }
        ]
    }
];

const CHAVE_FEITAS = 'yoyo_cantigas_feitas';
const el = {
    escolha: document.getElementById('cantigas-escolha'),
    palco: document.getElementById('cantiga-palco'),
    titulo: document.getElementById('cantiga-titulo'),
    bicho: document.getElementById('cantiga-bicho'),
    letra: document.getElementById('cantiga-letra'),
    aviso: document.getElementById('cantiga-aviso'),
    opcoes: document.getElementById('cantiga-opcoes'),
    feedback: document.getElementById('feedback'),
    pontos: document.getElementById('pontos'),
    btnOuvir: document.getElementById('btn-ouvir'),
    btnCompletar: document.getElementById('btn-completar'),
    btnOutra: document.getElementById('btn-outra')
};

let cantiga = null, pontos = 0, sessao = 0, lacunas = [], lacunaAtual = 0, travado = false;

function embaralharLista(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Fala e chama a funcao quando a frase termina (com um tempo limite de seguranca)
function falarEDepois(texto, depois) {
    let feito = false;
    const minhaSessao = sessao;
    const seguir = () => {
        if (feito || minhaSessao !== sessao) return;
        feito = true;
        depois();
    };
    falar(texto, { aoTerminar: seguir });
    setTimeout(seguir, 3000 + texto.length * 140);
}

function feitas() {
    try { return JSON.parse(localStorage.getItem(CHAVE_FEITAS)) || []; } catch (e) { return []; }
}

// O que a voz fala antes da lacuna: "Borboletinha está na..."
function trechoAntes(c, l) {
    const verso = c.versos[l.verso];
    const i = verso.toLowerCase().indexOf(l.palavra.toLowerCase());
    return verso.slice(0, i).trim();
}
function perguntaLacuna(c, l) {
    const antes = trechoAntes(c, l);
    return antes ? antes + '... qual palavra vem agora?' : 'Qual palavra começa esse verso?';
}

// ---------- Tela de escolha ----------
function mostrarEscolha() {
    sessao++;
    if (typeof pararTodasFalas === 'function') pararTodasFalas();
    cantiga = null;
    el.palco.hidden = true;
    el.escolha.hidden = false;
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    const ja = feitas();
    el.escolha.innerHTML = '';
    CANTIGAS.forEach(c => {
        const b = document.createElement('button');
        b.className = 'cantiga-cartao' + (ja.includes(c.id) ? ' feita' : '');
        b.innerHTML = '<span class="cantiga-cartao-emoji">' + c.emoji + '</span><span>' + c.titulo + '</span>';
        b.addEventListener('click', () => abrirCantiga(c));
        el.escolha.appendChild(b);
    });
    falar('Escolha uma cantiga!');
}

// ---------- Ouvir ----------
function desenharLetra() {
    el.letra.innerHTML = '';
    el.letra.classList.remove('completando');
    cantiga.versos.forEach((v, i) => {
        const d = document.createElement('div');
        d.className = 'cantiga-verso';
        d.dataset.i = i;
        d.textContent = v;
        el.letra.appendChild(d);
    });
}

function abrirCantiga(c) {
    cantiga = c;
    el.escolha.hidden = true;
    el.palco.hidden = false;
    el.titulo.textContent = c.titulo;
    el.bicho.textContent = c.emoji;
    desenharLetra();
    ouvir();
}

function ouvir() {
    sessao++;
    if (typeof pararTodasFalas === 'function') pararTodasFalas();
    travado = true;
    desenharLetra();
    el.opcoes.innerHTML = '';
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    el.aviso.textContent = '🎤 Escute e cante junto!';
    el.bicho.classList.add('dancando');
    falarEDepois('Vamos ouvir: ' + cantiga.titulo + '!', () => cantarVerso(0));
}

function cantarVerso(i) {
    const versos = el.letra.querySelectorAll('.cantiga-verso');
    versos.forEach(v => v.classList.remove('cantando'));
    if (i >= cantiga.versos.length) {
        el.bicho.classList.remove('dancando');
        falarEDepois('Agora complete a cantiga!', completar);
        return;
    }
    versos[i].classList.add('cantando');
    versos[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    falarEDepois(cantiga.versos[i], () => cantarVerso(i + 1));
}

// ---------- Completar ----------
function completar() {
    sessao++;
    if (typeof pararTodasFalas === 'function') pararTodasFalas();
    el.bicho.classList.remove('dancando');
    desenharLetra();
    const quantas = YoyoModo.ligado() ? 3 : cantiga.lacunas.length;
    lacunas = cantiga.lacunas.slice(0, quantas);
    lacunaAtual = 0;
    el.letra.classList.add('completando'); // mostra so o verso da vez
    el.aviso.textContent = '🧩 Qual palavra falta?';
    proximaLacuna();
}

function proximaLacuna() {
    if (lacunaAtual >= lacunas.length) { vitoria(); return; }
    travado = false;
    const l = lacunas[lacunaAtual];
    const versos = el.letra.querySelectorAll('.cantiga-verso');
    versos.forEach(v => v.classList.remove('cantando'));
    const alvo = versos[l.verso];
    alvo.classList.add('cantando');
    // troca a palavra por um espaco vazio
    const texto = cantiga.versos[l.verso];
    const i = texto.toLowerCase().indexOf(l.palavra.toLowerCase());
    alvo.innerHTML = '';
    alvo.append(texto.slice(0, i));
    const vazio = document.createElement('span');
    vazio.className = 'cantiga-lacuna';
    vazio.textContent = '❓';
    alvo.append(vazio, texto.slice(i + l.palavra.length));
    alvo.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    // opcoes: a certa e outras palavras das cantigas (com desenho)
    const todas = [];
    CANTIGAS.forEach(c => c.lacunas.forEach(x => {
        if (x.palavra !== l.palavra && !todas.some(t => t.palavra === x.palavra)) todas.push(x);
    }));
    const outras = embaralharLista(todas).slice(0, YoyoModo.opcoes(4) - 1);
    el.opcoes.innerHTML = '';
    embaralharLista([l].concat(outras)).forEach(op => {
        const b = document.createElement('button');
        b.className = 'cantiga-opcao';
        b.innerHTML = '<span class="cantiga-opcao-emoji">' + op.emoji + '</span><span>' + op.palavra + '</span>';
        b.addEventListener('click', () => verificar(op, b, vazio));
        el.opcoes.appendChild(b);
    });
    el.feedback.textContent = '';
    el.feedback.className = 'feedback';
    el.opcoes.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    falar(perguntaLacuna(cantiga, l), { interromper: true });
}

function verificar(op, botao, vazio) {
    if (travado) return;
    const l = lacunas[lacunaAtual];
    if (op.palavra === l.palavra) {
        travado = true;
        pontos += 10;
        el.pontos.textContent = pontos;
        vazio.textContent = l.palavra + ' ' + l.emoji;
        vazio.classList.add('preenchida');
        botao.classList.add('certa');
        el.feedback.textContent = 'Isso!';
        el.feedback.className = 'feedback success';
        playSuccess();
        lacunaAtual++;
        falarEDepois(cantiga.versos[l.verso], () => setTimeout(proximaLacuna, 400));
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
    el.letra.classList.remove('completando');
    el.letra.querySelectorAll('.cantiga-verso').forEach(v => v.classList.remove('cantando'));
    el.aviso.textContent = '🎉 Você completou a cantiga!';
    el.bicho.classList.add('dancando');
    if (typeof YoyoMascot !== 'undefined') YoyoMascot.celebrate();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    const ja = feitas();
    if (!ja.includes(cantiga.id)) {
        ja.push(cantiga.id);
        try { localStorage.setItem(CHAVE_FEITAS, JSON.stringify(ja)); } catch (e) {}
    }
    falar('Parabéns! Você completou a cantiga!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
}

el.btnOuvir.addEventListener('click', ouvir);
el.btnCompletar.addEventListener('click', completar);
el.btnOutra.addEventListener('click', mostrarEscolha);

mostrarEscolha();
