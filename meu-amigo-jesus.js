// MEU AMIGO JESUS - Jornada interativa do evangelho
// Cada fase: história -> minijogo no cenário -> pergunta -> oração -> próxima.
// Desenhos em jesus-desenhos.js (JD.cenario). As etapas do minijogo viram
// classes no <svg> (passo-1, passo-2... e fim) e o CSS mostra cada mudança.

const FASES = [
    {
        id: 'nascimento', emoji: '⭐', titulo: 'JESUS NASCE', medalha: 'amigo_jesus',
        fala: 'Yoyo, eu nasci em Belém, numa manjedoura! Uma estrela brilhante guiou os Reis Magos até mim! ✨',
        instrucao: 'Toque na estrela 3 vezes para guiar os Reis Magos!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Os Reis Magos encontraram Jesus!',
        pergunta: { texto: 'O que guiou os Reis Magos até Jesus?', certa: 0, opcoes: [['⭐', 'A estrela'], ['🌙', 'A lua'], ['☁️', 'A nuvem']] },
        oracao: 'Obrigada, Jesus, por ter vindo ao mundo!',
        musica: [523, 587, 659, 784, 659]
    },
    {
        id: 'batismo', emoji: '💧', titulo: 'JESUS É BATIZADO', medalha: 'batismo',
        fala: 'João me batizou no rio Jordão. O céu se abriu, o Espírito Santo desceu como uma pomba, e Deus disse: este é o meu Filho amado! 🕊️',
        instrucao: 'Toque na nuvem 3 vezes para o céu se abrir!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Este é o meu Filho amado!',
        pergunta: { texto: 'Que bichinho desceu do céu quando Jesus foi batizado?', certa: 0, opcoes: [['🕊️', 'A pomba'], ['🐸', 'O sapo'], ['🐟', 'O peixe']] },
        oracao: 'Obrigada, Papai do Céu, porque eu também sou sua filha amada!',
        musica: [392, 440, 494, 523, 587]
    },
    {
        id: 'deserto', emoji: '🪨', titulo: 'JESUS NO DESERTO', medalha: 'obediente',
        fala: 'No deserto, eu fiquei com muita fome. Mas eu escolhi obedecer a Deus, porque a Palavra de Deus alimenta o coração! 📖',
        instrucao: 'O que Jesus escolheu? O pão ou a Palavra de Deus?',
        jogo: { modo: 'escolha', certa: 'palavra', errada: 'Nem só de pão vive a gente! Escolha a Palavra de Deus! 📖' },
        som: 'Eu escolho a Palavra de Deus!',
        pergunta: { texto: 'O que alimenta o nosso coração?', certa: 0, opcoes: [['📖', 'A Palavra de Deus'], ['🍬', 'A bala'], ['🍕', 'A pizza']] },
        oracao: 'Jesus, me ajuda a escolher sempre o que é certo!',
        musica: [330, 392, 440, 392, 523]
    },
    {
        id: 'pescadores', emoji: '🎣', titulo: 'PESCADORES DE GENTE', medalha: 'discipulo',
        fala: 'Eu chamei meus amigos pescadores: Pedro, André, Tiago e João! Venham comigo! 🎣',
        instrucao: 'Toque nos 4 pescadores para eles seguirem Jesus!',
        jogo: { modo: 'cada', vezes: 4, contar: true },
        som: 'Vamos seguir Jesus!',
        pergunta: { texto: 'Qual era o trabalho dos amigos de Jesus?', certa: 0, opcoes: [['🎣', 'Pescar'], ['🚗', 'Dirigir'], ['🎨', 'Pintar']] },
        oracao: 'Jesus, eu quero seguir você!',
        musica: [523, 659, 587, 698, 659]
    },
    {
        id: 'monte', emoji: '⛰️', titulo: 'JESUS ENSINA NO MONTE', medalha: 'abencoada',
        fala: 'Eu ensinei o povo no monte: felizes são os que têm um coração bondoso e espalham a paz! 😊',
        instrucao: 'Toque nas 4 pessoas para encher o coração delas de alegria!',
        jogo: { modo: 'cada', vezes: 4, contar: true },
        som: 'Eu sou feliz com Jesus!',
        pergunta: { texto: 'Onde Jesus ensinou o povo?', certa: 0, opcoes: [['⛰️', 'No monte'], ['🏖️', 'Na praia'], ['🏫', 'Na escola']] },
        oracao: 'Jesus, me dá um coração bondoso!',
        musica: [440, 494, 523, 587, 523]
    },
    {
        id: 'criancas', emoji: '🧒', titulo: 'JESUS AMA AS CRIANÇAS', medalha: 'criancas',
        fala: 'Eu disse: deixem as crianças virem até mim! Eu amo muito as crianças, e amo você, Yoyo! 🤗',
        instrucao: 'Toque nas 4 crianças para elas ganharem um abraço de Jesus!',
        jogo: { modo: 'cada', vezes: 4, contar: true },
        som: 'Jesus me abraça!',
        pergunta: { texto: 'Quem Jesus chamou para perto dele?', certa: 0, opcoes: [['🧒', 'As crianças'], ['🦁', 'O leão'], ['🤖', 'O robô']] },
        oracao: 'Obrigada, Jesus, porque você me ama e me abraça!',
        musica: [587, 659, 784, 659, 587]
    },
    {
        id: 'curaciego', emoji: '👁️', titulo: 'JESUS CURA', medalha: 'milagre',
        fala: 'Um homem não conseguia enxergar. Eu tive compaixão dele, toquei nos seus olhos, e ele passou a ver! ✨',
        instrucao: 'Toque no homem 3 vezes para Jesus fazer o milagre!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Agora eu vejo!',
        pergunta: { texto: 'O que o homem conseguiu fazer depois do milagre?', certa: 0, opcoes: [['👀', 'Ver'], ['💤', 'Dormir'], ['🍦', 'Tomar sorvete']] },
        oracao: 'Jesus, cuida de quem está doentinho!',
        musica: [392, 523, 659, 784, 1047]
    },
    {
        id: 'paes', emoji: '🍞', titulo: 'JESUS MULTIPLICA', medalha: 'compaixao',
        fala: 'Um menino me deu cinco pães e dois peixinhos. Eu agradeci a Deus, e deu comida para todo mundo! Ainda sobraram doze cestos! 🍞🐟',
        instrucao: 'Toque no cesto 5 vezes para multiplicar a comida!',
        jogo: { modo: 'repetir', vezes: 5, contar: true },
        som: 'Obrigado, Jesus!',
        pergunta: { texto: 'Quantos peixinhos o menino tinha?', certa: 1, opcoes: [['🐟', 'Um'], ['🐟🐟', 'Dois'], ['🐟🐟🐟🐟🐟', 'Cinco']] },
        oracao: 'Obrigada, Jesus, pela comida de cada dia!',
        musica: [523, 523, 587, 659, 784]
    },
    {
        id: 'aguas', emoji: '🌊', titulo: 'JESUS ANDA SOBRE A ÁGUA', medalha: 'fe',
        fala: 'Meus amigos estavam no barco, com medo da tempestade. Eu fui andando sobre a água e disse: coragem, sou eu, não tenham medo! 🌊',
        instrucao: 'Toque em Jesus 3 vezes para ele chegar até o barco!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Jesus acalmou o mar!',
        pergunta: { texto: 'Onde Jesus andou?', certa: 0, opcoes: [['🌊', 'Sobre a água'], ['☁️', 'Nas nuvens'], ['🌳', 'Na árvore']] },
        oracao: 'Jesus, quando eu tiver medo, você está comigo!',
        musica: [330, 392, 494, 587, 659]
    },
    {
        id: 'zaqueu', emoji: '🌳', titulo: 'ZAQUEU SOBE NA ÁRVORE', medalha: 'amigo',
        fala: 'Zaqueu era baixinho e subiu numa árvore para me ver! Eu disse: Zaqueu, desça depressa, hoje eu vou na sua casa! 🌳',
        instrucao: 'Toque no Zaqueu 3 vezes para ele descer da árvore!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Jesus vem na minha casa!',
        pergunta: { texto: 'Onde o Zaqueu subiu?', certa: 0, opcoes: [['🌳', 'Na árvore'], ['🏠', 'No telhado'], ['🐴', 'No cavalo']] },
        oracao: 'Jesus, vem morar no meu coração!',
        musica: [523, 494, 440, 494, 523]
    },
    {
        id: 'jerusalem', emoji: '🌿', titulo: 'ENTRADA EM JERUSALÉM', medalha: 'hosana',
        fala: 'Eu entrei em Jerusalém montado num jumentinho. O povo balançava ramos e gritava: Hosana! Bendito o Rei! 🌿',
        instrucao: 'Toque nas 4 pessoas para elas balançarem os ramos!',
        jogo: { modo: 'cada', vezes: 4, contar: true },
        som: 'Hosana! Hosana!',
        pergunta: { texto: 'Em que bichinho Jesus entrou em Jerusalém?', certa: 0, opcoes: [['🐴', 'No jumentinho'], ['🐘', 'No elefante'], ['🦒', 'Na girafa']] },
        oracao: 'Hosana! Jesus é o meu Rei!',
        musica: [659, 784, 880, 784, 1047]
    },
    {
        id: 'ceia', emoji: '🍷', titulo: 'A ÚLTIMA CEIA', medalha: 'ceia',
        fala: 'Na ceia, eu reparti o pão e o cálice com meus amigos e disse: façam isso para lembrar de mim! 🍞',
        instrucao: 'Toque no pão e no cálice para repartir com Jesus!',
        jogo: { modo: 'cada', vezes: 2 },
        som: 'Eu lembro de você, Jesus!',
        pergunta: { texto: 'O que Jesus repartiu com os amigos?', certa: 0, opcoes: [['🍞', 'O pão'], ['🍕', 'A pizza'], ['🍦', 'O sorvete']] },
        oracao: 'Jesus, eu quero lembrar sempre de você!',
        musica: [440, 523, 494, 440, 392]
    },
    {
        id: 'cruz', emoji: '✝️', titulo: 'JESUS NOS AMA', medalha: 'amor_maior',
        fala: 'Na cruz, eu dei a minha vida por amor a você, Yoyo, e a todas as pessoas. O meu amor é maior que tudo! 💜',
        instrucao: 'Toque nos 3 corações para sentir o amor de Jesus!',
        jogo: { modo: 'cada', vezes: 3 },
        som: 'Jesus me ama!',
        pergunta: { texto: 'Por que Jesus deu a vida por nós?', certa: 0, opcoes: [['💖', 'Por amor'], ['😠', 'Por raiva'], ['💰', 'Por dinheiro']] },
        oracao: 'Obrigada, Jesus, pelo seu amor tão grande!',
        musica: [392, 440, 392, 349, 392]
    },
    {
        id: 'ressurreicao', emoji: '🌅', titulo: 'JESUS RESSUSCITOU', medalha: 'ressurreicao',
        fala: 'No terceiro dia, a pedra foi tirada e o túmulo ficou vazio! O anjo disse: ele não está aqui, ressuscitou! Jesus vive para sempre! ✨',
        instrucao: 'Toque na pedra 3 vezes para ver o túmulo vazio!',
        jogo: { modo: 'repetir', vezes: 3 },
        som: 'Jesus vive! Aleluia!',
        pergunta: { texto: 'Jesus está vivo?', certa: 0, opcoes: [['🙌', 'Sim, Jesus vive!'], ['🙁', 'Não']] },
        oracao: 'Jesus vive! Obrigada porque você é meu amigo para sempre!',
        musica: [523, 659, 784, 1047, 1319]
    }
];

const MEDALHAS = [
    { id: 'amigo_jesus', nome: 'AMIGA DE JESUS', emoji: '⭐' },
    { id: 'batismo', nome: 'FILHA AMADA', emoji: '🕊️' },
    { id: 'obediente', nome: 'OBEDIENTE', emoji: '📖' },
    { id: 'discipulo', nome: 'DISCÍPULA', emoji: '🎣' },
    { id: 'abencoada', nome: 'ABENÇOADA', emoji: '😊' },
    { id: 'criancas', nome: 'ABRAÇO', emoji: '🤗' },
    { id: 'milagre', nome: 'MILAGRE', emoji: '✨' },
    { id: 'compaixao', nome: 'PARTILHA', emoji: '🍞' },
    { id: 'fe', nome: 'CORAGEM', emoji: '🌊' },
    { id: 'amigo', nome: 'AMIZADE', emoji: '🌳' },
    { id: 'hosana', nome: 'HOSANA', emoji: '🌿' },
    { id: 'ceia', nome: 'LEMBRANÇA', emoji: '🍷' },
    { id: 'amor_maior', nome: 'AMOR MAIOR', emoji: '💜' },
    { id: 'ressurreicao', nome: 'JESUS VIVE', emoji: '🌅' }
];
const MEDALHA_FINAL = { id: 'coroa', nome: 'COROA DA JORNADA', emoji: '👑' };

const NUMEROS = ['Um!', 'Dois!', 'Três!', 'Quatro!', 'Cinco!'];

// ---------- Estado ----------
const CHAVE = 'mundodayoyo-jesus';
let estado = { faseIndex: 0, medalhas: [], concluidas: [] };
let etapa = 'historia';   // historia | jogo | pergunta | oracao | fim
let passos = 0;
let feitos = {};
let timerDica = null;

function carregarEstado() {
    try {
        const d = JSON.parse(localStorage.getItem(CHAVE));
        if (d) {
            const lista = (v) => Array.isArray(v) ? v : [];
            return {
                faseIndex: Math.min(Math.max(parseInt(d.faseIndex, 10) || 0, 0), FASES.length - 1),
                medalhas: lista(d.medalhas),
                concluidas: lista(d.concluidas)
            };
        }
    } catch (e) { /* ignora */ }
    return estado;
}
function salvarEstado() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* ignora */ }
}

const $ = (id) => document.getElementById(id);

// ---------- Música e sons ----------
function tocarMusicaFase(notas) {
    if (typeof playTone !== 'function' || !notas) return;
    notas.forEach((f, i) => setTimeout(() => playTone(f, 0.35, 'triangle', 0.12), i * 260));
}
function somToque() { if (typeof playPop === 'function') playPop(); }
function somMagia() { if (typeof playMagic === 'function') playMagic(); }

// ---------- Tela ----------
function mostrarFala(texto, instrucao) {
    $('speech-text').textContent = texto;
    $('phase-instruction').textContent = instrucao || '';
}

function abrirFase(index) {
    estado.faseIndex = index;
    salvarEstado();
    const fase = FASES[index];
    etapa = 'jogo';
    passos = 0;
    feitos = {};

    $('phase-badge').textContent = 'FASE ' + (index + 1);
    $('phase-title').textContent = fase.titulo;
    $('scene-content').innerHTML = JD.cenario(fase.id);
    $('scene-card').classList.remove('cena-final');

    mostrarFala(fase.fala, fase.instrucao);
    falar(fase.fala);
    falar(fase.instrucao);
    tocarMusicaFase(fase.musica);

    ligarAlvos(fase);
    montarBotoes([{ emoji: '✨', texto: 'AJUDA', classe: 'ajuda', acao: () => ajudar(fase) }]);
    atualizarProgresso();
    agendarDica();
}

function montarBotoes(lista) {
    const c = $('phase-buttons');
    c.innerHTML = '';
    lista.forEach(b => {
        const btn = document.createElement('button');
        btn.className = 'big-action-btn ' + (b.classe || '');
        btn.innerHTML = '<span class="btn-emoji">' + b.emoji + '</span><span class="btn-text">' + b.texto + '</span>';
        btn.addEventListener('click', b.acao);
        c.appendChild(btn);
    });
}

// ---------- Minijogo ----------
function svgCena() { return document.querySelector('#scene-content svg'); }

function ligarAlvos(fase) {
    document.querySelectorAll('#scene-content .alvo').forEach(el => {
        el.addEventListener('click', (ev) => {
            ev.stopPropagation();
            tocarAlvo(fase, el);
        });
    });
}

function agendarDica() {
    clearTimeout(timerDica);
    timerDica = setTimeout(() => {
        if (etapa !== 'jogo') return;
        const svg = svgCena();
        if (svg) svg.classList.add('mostrar-dica');
    }, 9000);
}

function tocarAlvo(fase, el) {
    if (etapa !== 'jogo') return;
    const svg = svgCena();
    if (svg) svg.classList.remove('mostrar-dica');
    agendarDica();
    const jogo = fase.jogo;
    const dono = el.closest('[data-i]');
    const id = dono ? dono.getAttribute('data-i') : '0';

    if (jogo.modo === 'escolha') {
        if (id === jogo.certa) {
            if (dono) dono.classList.add('feito');
            concluirJogo(fase);
        } else {
            somToque();
            el.classList.remove('balanca-nao');
            void el.getBoundingClientRect();
            el.classList.add('balanca-nao');
            mostrarFala(jogo.errada, fase.instrucao);
            falar(jogo.errada);
        }
        return;
    }

    if (jogo.modo === 'cada') {
        if (feitos[id]) return;
        feitos[id] = true;
        if (dono) dono.classList.add('feito');
    }
    passos++;
    somToque();
    if (svg) {
        svg.classList.add('passo-' + passos); // as etapas se acumulam
        svg.setAttribute('data-passos', passos);
    }
    if (jogo.contar && passos < jogo.vezes) falar(NUMEROS[passos - 1] || String(passos));
    if (passos >= jogo.vezes) concluirJogo(fase);
}

function ajudar(fase) {
    // Faz o próximo passo pela Yoyo (para quando o toque no desenho não der certo)
    if (etapa !== 'jogo') return;
    const jogo = fase.jogo;
    let alvo;
    if (jogo.modo === 'escolha') {
        alvo = document.querySelector('#scene-content [data-i="' + jogo.certa + '"] .alvo');
    } else {
        alvo = Array.from(document.querySelectorAll('#scene-content .alvo')).find(el => {
            const d = el.closest('[data-i]');
            return jogo.modo !== 'cada' || !feitos[d ? d.getAttribute('data-i') : '0'];
        });
    }
    if (alvo) tocarAlvo(fase, alvo);
}

function concluirJogo(fase) {
    etapa = 'comemorar';
    clearTimeout(timerDica);
    const svg = svgCena();
    if (svg) svg.classList.add('fim');
    somMagia();
    animarCoracoes();
    for (let i = 0; i < 6; i++) setTimeout(criarRaioDeLuz, i * 250);
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(1);
    desbloquearMedalha(fase.medalha);
    mostrarFala(fase.som + ' 🎉', '');
    falar(fase.som, { aoTerminar: () => mostrarPergunta(fase) });
    setTimeout(() => mostrarPergunta(fase), 12000); // segurança se a voz falhar
    montarBotoes([]);
}

// ---------- Pergunta ----------
function mostrarPergunta(fase) {
    if (etapa !== 'comemorar' || FASES[estado.faseIndex] !== fase) return;
    etapa = 'pergunta';
    const p = fase.pergunta;
    mostrarFala('❓ ' + p.texto, 'Toque na resposta certa!');
    falar(p.texto);
    const c = $('phase-buttons');
    c.innerHTML = '';
    // opções embaralhadas
    const ordem = p.opcoes.map((o, i) => i).sort(() => Math.random() - 0.5);
    let errou = false;
    ordem.forEach(i => {
        const [emoji, nome] = p.opcoes[i];
        const btn = document.createElement('button');
        btn.className = 'big-action-btn resposta-btn';
        btn.innerHTML = '<span class="btn-emoji">' + emoji + '</span><span class="btn-text">' + nome.toUpperCase() + '</span>';
        btn.addEventListener('click', () => {
            if (etapa !== 'pergunta') return;
            if (i === p.certa) {
                etapa = 'oracao-espera';
                btn.classList.add('certa');
                if (typeof playSuccess === 'function') playSuccess();
                if (!errou && typeof adicionarEstrelas === 'function') adicionarEstrelas(1);
                falar('Isso! ' + nome + '!', { aoTerminar: () => mostrarOracao(fase) });
                setTimeout(() => mostrarOracao(fase), 8000); // segurança se a voz falhar
            } else {
                errou = true;
                somToque();
                btn.classList.remove('balanca-nao');
                void btn.offsetWidth;
                btn.classList.add('balanca-nao');
                falar('Tente de novo!');
            }
        });
        c.appendChild(btn);
    });
}

// ---------- Oração ----------
function mostrarOracao(fase) {
    if (etapa !== 'oracao-espera' || FASES[estado.faseIndex] !== fase) return;
    etapa = 'oracao';
    mostrarFala('🙏 ' + fase.oracao, 'Vamos orar juntos! Depois toque em AMÉM.');
    falar('Vamos orar juntos!');
    falar(fase.oracao);
    montarBotoes([{ emoji: '🙏', texto: 'AMÉM', classe: 'amem', acao: () => terminarFase(fase) }]);
}

function terminarFase(fase) {
    if (etapa !== 'oracao') return;
    etapa = 'historia';
    falar('Amém!');
    if (estado.concluidas.indexOf(fase.id) === -1) estado.concluidas.push(fase.id);
    salvarEstado();
    if (estado.faseIndex < FASES.length - 1) {
        abrirFase(estado.faseIndex + 1);
    } else {
        mostrarFinal();
    }
    atualizarProgresso();
}

// ---------- Final ----------
function mostrarFinal() {
    etapa = 'fim';
    $('phase-badge').textContent = '🏆';
    $('phase-title').textContent = 'JORNADA COMPLETA!';
    $('scene-content').innerHTML = JD.cenario('final');
    $('scene-card').classList.add('cena-final');
    const msg = 'Parabéns, Yoyo! Você completou a jornada de Jesus! Ele nasceu, ensinou, amou, deu a vida por nós e ressuscitou. Jesus vive e é seu amigo para sempre! ✨';
    mostrarFala(msg, 'Você ganhou a Coroa da Jornada! 👑');
    falar(msg);
    tocarMusicaFase([523, 659, 784, 1047, 784, 1047, 1319]);
    if (typeof playVictory === 'function') setTimeout(playVictory, 1800);
    for (let i = 0; i < 15; i++) setTimeout(criarRaioDeLuz, i * 150);
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(3);
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    desbloquearMedalha(MEDALHA_FINAL.id);
    montarBotoes([{ emoji: '🔄', texto: 'JOGAR DE NOVO', acao: () => abrirFase(0) }]);
    atualizarProgresso();
}

// ---------- Medalhas e progresso ----------
function desbloquearMedalha(id) {
    if (estado.medalhas.indexOf(id) !== -1) return;
    estado.medalhas.push(id);
    salvarEstado();
    const m = MEDALHAS.concat(MEDALHA_FINAL).find(x => x.id === id);
    if (m) falar('Nova medalha: ' + m.nome);
    atualizarMedalhas(id);
}

function atualizarMedalhas(nova) {
    const grid = $('medals-grid');
    grid.innerHTML = '';
    MEDALHAS.concat(MEDALHA_FINAL).forEach(m => {
        const tem = estado.medalhas.indexOf(m.id) !== -1;
        const div = document.createElement('div');
        div.className = 'medal' + (tem ? ' unlocked' : '') + (m.id === nova ? ' nova' : '') + (m === MEDALHA_FINAL ? ' coroa' : '');
        div.innerHTML = '<span class="medal-emoji">' + (tem ? m.emoji : '🔒') + '</span><span class="medal-name">' + m.nome + '</span>';
        div.addEventListener('click', () => falar(tem ? m.nome + '! Você ganhou!' : m.nome));
        grid.appendChild(div);
    });
}

function montarProgresso() {
    const c = $('story-progress');
    c.innerHTML = '';
    FASES.forEach((f, idx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'story-dot';
        dot.textContent = f.emoji;
        dot.addEventListener('click', () => {
            const liberada = idx === estado.faseIndex || estado.concluidas.indexOf(f.id) !== -1;
            if (!liberada) {
                falar('Essa história ainda vai chegar!');
                return;
            }
            if (idx === estado.faseIndex && etapa !== 'fim') { falar(f.titulo); return; }
            abrirFase(idx);
        });
        c.appendChild(dot);
    });
}

function atualizarProgresso() {
    document.querySelectorAll('.story-dot').forEach((dot, idx) => {
        const f = FASES[idx];
        dot.classList.toggle('active', etapa !== 'fim' && idx === estado.faseIndex);
        dot.classList.toggle('completed', estado.concluidas.indexOf(f.id) !== -1);
    });
}

// ---------- Efeitos ----------
function animarCoracoes() {
    const container = $('scene-card');
    ['💖', '💛', '✨', '💜'].forEach((emoji, i) => {
        const heart = document.createElement('span');
        heart.className = 'heart-pop';
        heart.textContent = emoji;
        heart.style.left = (20 + i * 20) + '%';
        heart.style.top = (25 + Math.random() * 25) + '%';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 1500);
    });
}

function criarRaioDeLuz() {
    const container = $('scene-card');
    const ray = document.createElement('div');
    ray.className = 'light-ray';
    ray.style.left = (25 + Math.random() * 50) + '%';
    container.appendChild(ray);
    setTimeout(() => ray.remove(), 2000);
}

// ---------- Início ----------
estado = carregarEstado();
montarProgresso();
atualizarMedalhas();
abrirFase(estado.faseIndex);
