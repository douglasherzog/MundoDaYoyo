// ===== Vestir Boneco (Mundo da Yoyo) =====
// Fluxo: escolher personagem -> pele e cabelo -> para onde vamos (ou "Do meu jeito")
// -> vestir em 5 etapas -> desfile -> a foto vai para o "Meu Guarda-roupa".
// Tudo leve: desenhos em SVG feitos aqui mesmo, animacoes so em CSS.

/* ====== PERSONAGENS ====== */
// g: 'f' ou 'm' (decide quais roupas aparecem). tamanho: adulto, crianca ou bebe.
const PERSONAGENS = [
    { id: 'yoyo',   nome: 'Yoyo',   emoji: '👧', g: 'f', tamanho: 'crianca', chamada: 'a Yoyo',   pele: 'clara', cor: 'castanho', estilo: 'longo_ondas', fala: 'Vamos vestir a Yoyo!' },
    { id: 'menina', nome: 'Menina', emoji: '👧', g: 'f', tamanho: 'crianca', chamada: 'a menina', pele: 'clara', cor: 'loiro',    estilo: 'rabo_cavalo', fala: 'Que linda menina!' },
    { id: 'menino', nome: 'Menino', emoji: '👦', g: 'm', tamanho: 'crianca', chamada: 'o menino', pele: 'clara', cor: 'castanho', estilo: 'curto',       fala: 'Que legal, um menino!' },
    { id: 'mamae',  nome: 'Mamãe',  emoji: '👩', g: 'f', tamanho: 'adulto',  chamada: 'a Mamãe',  pele: 'clara', cor: 'preto',    estilo: 'longo_liso',  fala: 'Vamos vestir a Mamãe!' },
    { id: 'papai',  nome: 'Papai',  emoji: '👨', g: 'm', tamanho: 'adulto',  chamada: 'o Papai',  pele: 'clara', cor: 'castanho', estilo: 'curto',       fala: 'Vamos vestir o Papai!', barba: true },
    { id: 'elyah',  nome: 'Elyah',  emoji: '👶', g: 'm', tamanho: 'bebe',    chamada: 'o Elyah',  pele: 'clara', cor: 'castanho', estilo: 'curto',       fala: 'Vamos vestir o bebê Elyah!' },
];

const PELES = [
    { id: 'clara',       nome: 'pele clara',       claro: '#ffe5d9', base: '#ffccbc', clarinho: '#fff0e8', linha: '#e0a999' },
    { id: 'morena_clara',nome: 'pele morena clara', claro: '#f3cfae', base: '#e2ad84', clarinho: '#f7dcc3', linha: '#c08a63' },
    { id: 'morena',      nome: 'pele morena',      claro: '#d7a173', base: '#b97b4d', clarinho: '#dfb088', linha: '#8f5a35' },
    { id: 'negra',       nome: 'pele negra',       claro: '#94603f', base: '#6f4329', clarinho: '#a06c4b', linha: '#4e2c19' },
];

const CORES_CABELO = [
    { id: 'preto',    cor: '#3e2723', nome: 'cabelo preto' },
    { id: 'castanho', cor: '#6d4c41', nome: 'cabelo castanho' },
    { id: 'loiro',    cor: '#f9a825', nome: 'cabelo loiro' },
    { id: 'ruivo',    cor: '#bf360c', nome: 'cabelo ruivo' },
    { id: 'branco',   cor: '#eceff1', nome: 'cabelo branquinho' },
    { id: 'azul',     cor: '#42a5f5', nome: 'cabelo azul' },
    { id: 'rosa',     cor: '#ec407a', nome: 'cabelo rosa' },
    { id: 'roxo',     cor: '#7b1fa2', nome: 'cabelo roxo' },
];

const ESTILOS_CABELO = [
    { id: 'longo_liso',  nome: 'cabelo comprido' },
    { id: 'longo_ondas', nome: 'cabelo ondulado' },
    { id: 'cacheado',    nome: 'cabelo cacheado' },
    { id: 'rabo_cavalo', nome: 'rabo de cavalo' },
    { id: 'tranca',      nome: 'trança' },
    { id: 'cocar',       nome: 'coque' },
    { id: 'curto',       nome: 'cabelo curtinho' },
    { id: 'careca',      nome: 'carequinha' },
];

/* ====== ROUPAS ====== */
// g: 'f' = so aparece para personagens femininos. fala: o porque, dito quando acerta.
const CABECA_OPCOES = [
    { id: 'bone',    nome: 'boné',             fala: 'O boné protege do sol!' },
    { id: 'boina',   nome: 'boina',            fala: 'A boina é charmosa!' },
    { id: 'flores',  nome: 'flores',  g: 'f',  fala: 'As flores enfeitam o cabelo!' },
    { id: 'coroa',   nome: 'coroa',            fala: 'Com coroa, parece da realeza!' },
    { id: 'cowboy',  nome: 'chapéu de cowboy', fala: 'Que chapéu bonito!' },
    { id: 'pirata',  nome: 'chapéu de pirata', fala: 'Chapéu de pirata é para brincar!' },
    { id: 'laco',    nome: 'laço',    g: 'f',  fala: 'O laço deixa o cabelo lindo!' },
    { id: 'gorro',   nome: 'gorro',            fala: 'O gorro esquenta a cabeça!' },
    { id: 'orelhas', nome: 'orelhas de gato', g: 'f', fala: 'Miau! Que gatinha fofa!' },
    { id: 'nenhum',  nome: 'sem chapéu',       fala: 'Sem nada na cabeça, fica bem à vontade!' },
];

const TRONCO_OPCOES = [
    { id: 'rosa',       nome: 'blusa rosa',      fala: 'A blusa é fresquinha!' },
    { id: 'verde',      nome: 'blusa verde',     fala: 'A blusa é confortável!' },
    { id: 'azul',       nome: 'blusa azul',      fala: 'A blusa é confortável!' },
    { id: 'amarela',    nome: 'blusa amarela',   fala: 'A blusa é fresquinha!' },
    { id: 'roxo',       nome: 'blusa roxa',      fala: 'A blusa roxa é bem bonita!' },
    { id: 'vestido',    nome: 'vestido vermelho', g: 'f', fala: 'O vestido é lindo e já veste até as pernas!' },
    { id: 'camisa',     nome: 'camisa social',   fala: 'A camisa social é bem arrumada!' },
    { id: 'casaco',     nome: 'casaco',          fala: 'O casaco esquenta o corpo!' },
    { id: 'moletom',    nome: 'moletom',         fala: 'O moletom é quentinho!' },
    { id: 'jaqueta',    nome: 'jaqueta',         fala: 'A jaqueta protege do vento!' },
    { id: 'capa_chuva', nome: 'capa de chuva',   fala: 'A capa de chuva não deixa molhar!' },
    { id: 'regata',     nome: 'regata',          fala: 'A regata é bem fresquinha!' },
    { id: 'pijama',     nome: 'blusa de pijama', fala: 'O pijama é macio para dormir!' },
];

const PERNAS_OPCOES = [
    { id: 'jeans',         nome: 'calça jeans',     fala: 'A calça jeans serve para tudo!' },
    { id: 'preto',         nome: 'calça preta',     fala: 'A calça preta é arrumada!' },
    { id: 'bege',          nome: 'calça bege',      fala: 'A calça bege é arrumada!' },
    { id: 'verde',         nome: 'calça verde',     fala: 'A calça verde é colorida!' },
    { id: 'vermelha',      nome: 'calça vermelha',  fala: 'A calça vermelha é colorida!' },
    { id: 'short',         nome: 'short',           fala: 'O short é fresquinho!' },
    { id: 'calca_grossa',  nome: 'calça grossa',    fala: 'A calça grossa esquenta as pernas!' },
    { id: 'legging',       nome: 'legging', g: 'f', fala: 'A legging é boa para se mexer!' },
    { id: 'saia_longa',    nome: 'saia longa', g: 'f', fala: 'A saia longa é bem bonita!' },
    { id: 'bermuda',       nome: 'bermuda',         fala: 'A bermuda é fresquinha!' },
    { id: 'calca_pijama',  nome: 'calça de pijama', fala: 'A calça de pijama é macia!' },
];

const PES_OPCOES = [
    { id: 'sapatilha',     nome: 'sapatilha', g: 'f', fala: 'A sapatilha é delicada!' },
    { id: 'tenis_branco',  nome: 'tênis branco',    fala: 'O tênis é bom para andar!' },
    { id: 'bota_marrom',   nome: 'bota marrom',     fala: 'A bota protege e esquenta os pés!' },
    { id: 'sandalia',      nome: 'sandália',        fala: 'A sandália é fresquinha!' },
    { id: 'salto',         nome: 'salto', g: 'f',   fala: 'O salto é chique!' },
    { id: 'galocha',       nome: 'galocha',         fala: 'A galocha não deixa o pé molhar!' },
    { id: 'chinelo',       nome: 'chinelo',         fala: 'O chinelo é fresquinho!' },
    { id: 'tenis_fechado', nome: 'tênis fechado',   fala: 'O tênis fechado protege os pés!' },
    { id: 'papete',        nome: 'papete',          fala: 'A papete é confortável!' },
    { id: 'crocs',         nome: 'crocs',           fala: 'O crocs pode molhar sem problema!' },
    { id: 'pantufa',       nome: 'pantufa',         fala: 'A pantufa é quentinha e macia!' },
];

const ACESSORIOS_OPCOES = [
    { id: 'relogio',      nome: 'relógio',        fala: 'O relógio mostra as horas!' },
    { id: 'pulseira',     nome: 'pulseira', g: 'f', fala: 'A pulseira enfeita o braço!' },
    { id: 'cachecol',     nome: 'cachecol',       fala: 'O cachecol esquenta o pescoço!' },
    { id: 'luvas',        nome: 'luvas',          fala: 'As luvas esquentam as mãos!' },
    { id: 'touca',        nome: 'touca',          fala: 'A touca esquenta as orelhas!' },
    { id: 'oculos',       nome: 'óculos de sol',  fala: 'O óculos de sol protege os olhos!' },
    { id: 'mochila',      nome: 'mochila',        fala: 'Na mochila vão os cadernos!' },
    { id: 'cinto',        nome: 'cinto',          fala: 'O cinto segura a calça!' },
    { id: 'cola',         nome: 'colar', g: 'f',  fala: 'O colar enfeita!' },
    { id: 'guarda_chuva', nome: 'guarda-chuva',   fala: 'O guarda-chuva protege da chuva!' },
    { id: 'ursinho',      nome: 'ursinho',        fala: 'O ursinho faz companhia para dormir!' },
    { id: 'biblia',       nome: 'Bíblia',         fala: 'A Bíblia vai junto para a igreja!' },
    { id: 'nada',         nome: 'sem acessório',  fala: 'Sem acessório também fica lindo!' },
];

const ETAPAS = [
    { id: 'cabeca',     nome: 'Cabeça',     emoji: '🧢', hint: 'Escolha o que colocar na cabeça!' },
    { id: 'tronco',     nome: 'Corpo',      emoji: '👕', hint: 'Agora vamos vestir o corpo!' },
    { id: 'pernas',     nome: 'Pernas',     emoji: '👖', hint: 'Vamos vestir as pernas!' },
    { id: 'pes',        nome: 'Pés',        emoji: '👟', hint: 'Escolha os calçados!' },
    { id: 'acessorios', nome: 'Acessórios', emoji: '🎒', hint: 'Escolha um acessório!' },
];

/* ====== CENÁRIOS ====== */
// deco: emojis animados por cima do fundo (poucos, para o notebook antigo aguentar)
const CENAS = {
    quarto: { emoji: '🛏️', nome: 'quarto' },
    jardim: { emoji: '🌸', nome: 'jardim' },
    praia:  { emoji: '🏖️', nome: 'praia' },
    neve:   { emoji: '❄️', nome: 'neve' },
    chuva:  { emoji: '🌧️', nome: 'chuva' },
    festa:  { emoji: '🎈', nome: 'festa' },
    noite:  { emoji: '🌙', nome: 'noite' },
    igreja: { emoji: '⛪', nome: 'igreja' },
    palco:  { emoji: '🎭', nome: 'palco' },
};

/* ====== PARA ONDE VAMOS ====== */
// dica: dita com carinho quando a escolha nao combina. para: completa "Você vestiu ... para ___".
const OCASIOES = [
    { id: 'parque_inverno', nome: 'Parque no Inverno', emoji: '🧣', cena: 'neve', para: 'brincar no frio',
      descricao: 'Está frio! Vamos brincar no parque!', dica: 'Está frio! Precisamos de algo quentinho.',
      corretas: {
        menina: { cabeca: ['gorro','boina','cowboy'], tronco: ['casaco','moletom','jaqueta'], pernas: ['jeans','calca_grossa','legging'], pes: ['bota_marrom','tenis_fechado','galocha'], acessorios: ['cachecol','luvas','touca'] },
        menino: { cabeca: ['gorro','boina','cowboy'], tronco: ['casaco','moletom','jaqueta'], pernas: ['jeans','calca_grossa','preto'], pes: ['bota_marrom','tenis_fechado','galocha'], acessorios: ['cachecol','luvas','touca'] }
      } },
    { id: 'escola', nome: 'Ir para a Escola', emoji: '🏫', cena: 'jardim', para: 'ir para a escola',
      descricao: 'Vamos arrumar a roupa da escola!', dica: 'Para a escola, algo confortável para aprender e brincar.',
      corretas: {
        menina: { cabeca: ['nenhum','bone','laco'], tronco: ['verde','azul','amarela'], pernas: ['jeans','legging','bege'], pes: ['tenis_branco','tenis_fechado','sapatilha'], acessorios: ['mochila','relogio','cinto'] },
        menino: { cabeca: ['nenhum','bone','boina'], tronco: ['verde','azul','amarela'], pernas: ['jeans','preto','bege'], pes: ['tenis_branco','tenis_fechado','papete'], acessorios: ['mochila','relogio','cinto'] }
      } },
    { id: 'praia', nome: 'Praia de Mar', emoji: '🏖️', cena: 'praia', para: 'ir à praia',
      descricao: 'Vamos à praia! Sol e mar!', dica: 'Na praia faz calor! Precisamos de algo fresquinho.',
      corretas: {
        menina: { cabeca: ['bone','flores','nenhum'], tronco: ['regata','vestido','amarela'], pernas: ['short','bermuda','saia_longa'], pes: ['chinelo','sandalia','crocs'], acessorios: ['oculos','nada','pulseira'] },
        menino: { cabeca: ['bone','nenhum','cowboy'], tronco: ['regata','amarela','azul'], pernas: ['short','bermuda'], pes: ['chinelo','crocs','papete'], acessorios: ['oculos','nada','relogio'] }
      } },
    { id: 'piscina', nome: 'Piscina no Clube', emoji: '🏊', cena: 'praia', para: 'ir à piscina',
      descricao: 'Vamos nadar na piscina!', dica: 'Na piscina, algo leve e fresquinho.',
      corretas: {
        menina: { cabeca: ['nenhum','bone','laco'], tronco: ['regata','rosa','azul'], pernas: ['short','bermuda'], pes: ['chinelo','crocs','sandalia'], acessorios: ['oculos','nada','pulseira'] },
        menino: { cabeca: ['nenhum','bone'], tronco: ['regata','rosa','azul'], pernas: ['short','bermuda'], pes: ['chinelo','crocs','sandalia'], acessorios: ['oculos','nada','relogio'] }
      } },
    { id: 'academia', nome: 'Academia com a Mamãe', emoji: '💪', cena: 'palco', para: 'fazer exercício',
      descricao: 'Vamos fazer exercício!', dica: 'Para o exercício, algo confortável para se mexer.',
      corretas: {
        menina: { cabeca: ['nenhum','bone','laco'], tronco: ['regata','rosa','verde'], pernas: ['legging','short','bermuda'], pes: ['tenis_branco','tenis_fechado'], acessorios: ['relogio','nada','pulseira'] },
        menino: { cabeca: ['nenhum','bone'], tronco: ['regata','rosa','verde'], pernas: ['short','bermuda'], pes: ['tenis_branco','tenis_fechado'], acessorios: ['relogio','nada'] }
      } },
    { id: 'shopping', nome: 'Passeio no Shopping', emoji: '🛍️', cena: 'quarto', para: 'passear no shopping',
      descricao: 'Vamos passear no shopping!', dica: 'Para passear, algo bonito e confortável.',
      corretas: {
        menina: { cabeca: ['laco','flores','bone'], tronco: ['roxo','vestido','azul'], pernas: ['jeans','saia_longa','legging'], pes: ['sapatilha','tenis_branco','salto'], acessorios: ['pulseira','relogio','oculos'] },
        menino: { cabeca: ['bone','boina','nenhum'], tronco: ['roxo','azul','verde'], pernas: ['jeans','preto','bege'], pes: ['tenis_branco','papete','crocs'], acessorios: ['relogio','oculos','cinto'] }
      } },
    { id: 'vovo', nome: 'Casa da Vovó', emoji: '👵', cena: 'jardim', para: 'visitar a vovó',
      descricao: 'Vamos visitar a vovó!', dica: 'Na casa da vovó, algo bonito e confortável.',
      corretas: {
        menina: { cabeca: ['flores','laco','nenhum'], tronco: ['verde','rosa','amarela'], pernas: ['jeans','saia_longa','bege'], pes: ['sapatilha','tenis_branco','sandalia'], acessorios: ['pulseira','relogio','nada'] },
        menino: { cabeca: ['nenhum','bone','boina'], tronco: ['verde','azul','amarela'], pernas: ['jeans','bege','preto'], pes: ['tenis_branco','papete','sandalia'], acessorios: ['relogio','cinto','nada'] }
      } },
    { id: 'festa', nome: 'Festa de Aniversário', emoji: '🎂', cena: 'festa', para: 'a festa',
      descricao: 'Vamos caprichar para a festa!', dica: 'Na festa, vamos caprichar no visual!',
      corretas: {
        menina: { cabeca: ['coroa','laco','flores'], tronco: ['vestido','roxo','rosa'], pernas: ['saia_longa','legging','jeans'], pes: ['salto','sapatilha','sandalia'], acessorios: ['pulseira','relogio','cola'] },
        menino: { cabeca: ['coroa','boina','cowboy'], tronco: ['camisa','roxo','azul'], pernas: ['jeans','preto','bege'], pes: ['tenis_branco','papete','sandalia'], acessorios: ['relogio','cinto','oculos'] }
      } },
    { id: 'chuva', nome: 'Dia de Chuva', emoji: '🌧️', cena: 'chuva', para: 'o dia de chuva',
      descricao: 'Está chovendo! Vamos sair sem molhar!', dica: 'Na chuva, precisamos de algo que não deixe molhar.',
      corretas: {
        menina: { cabeca: ['bone','gorro','boina'], tronco: ['capa_chuva','casaco','jaqueta'], pernas: ['jeans','calca_grossa','legging'], pes: ['galocha','bota_marrom','tenis_fechado'], acessorios: ['guarda_chuva','mochila','luvas'] },
        menino: { cabeca: ['bone','gorro','boina'], tronco: ['capa_chuva','casaco','jaqueta'], pernas: ['jeans','calca_grossa','preto'], pes: ['galocha','bota_marrom','tenis_fechado'], acessorios: ['guarda_chuva','mochila','luvas'] }
      } },
    { id: 'dormir', nome: 'Hora de Dormir', emoji: '🌙', cena: 'noite', para: 'dormir',
      descricao: 'Já é noite! Hora de pôr o pijama!', dica: 'Para dormir, algo bem macio e confortável.',
      corretas: {
        menina: { cabeca: ['nenhum','laco','gorro'], tronco: ['pijama','moletom','regata'], pernas: ['calca_pijama','legging','short'], pes: ['pantufa','chinelo','crocs'], acessorios: ['ursinho','nada','touca'] },
        menino: { cabeca: ['nenhum','gorro'], tronco: ['pijama','moletom','regata'], pernas: ['calca_pijama','short','bermuda'], pes: ['pantufa','chinelo','crocs'], acessorios: ['ursinho','nada','touca'] }
      } },
    { id: 'igreja', nome: 'Igreja no Domingo', emoji: '⛪', cena: 'igreja', para: 'ir à igreja',
      descricao: 'Domingo é dia de ir à igreja!', dica: 'Para a igreja, algo bonito e arrumado.',
      corretas: {
        menina: { cabeca: ['nenhum','laco','flores'], tronco: ['vestido','camisa','roxo'], pernas: ['saia_longa','jeans','bege'], pes: ['sapatilha','salto','tenis_branco'], acessorios: ['biblia','pulseira','relogio'] },
        menino: { cabeca: ['nenhum','boina'], tronco: ['camisa','azul','casaco'], pernas: ['bege','preto','jeans'], pes: ['tenis_branco','tenis_fechado','bota_marrom'], acessorios: ['biblia','relogio','cinto'] }
      } },
];

/* ====== BALDINHO DE TINTA ====== */
const TINTAS = [
    { cor: '#ef5350', nome: 'vermelho' }, { cor: '#ff9800', nome: 'laranja' }, { cor: '#ffd54f', nome: 'amarelo' },
    { cor: '#66bb6a', nome: 'verde' },    { cor: '#42a5f5', nome: 'azul' },    { cor: '#ab47bc', nome: 'roxo' },
    { cor: '#f48fb1', nome: 'rosa' },     { cor: '#8d6e63', nome: 'marrom' },  { cor: '#37474f', nome: 'preto' },
];
const ESTAMPAS = [
    { id: 'lisa', nome: 'lisa' }, { id: 'bolinhas', nome: 'bolinhas' }, { id: 'listras', nome: 'listras' },
    { id: 'estrelas', nome: 'estrelas' }, { id: 'coracoes', nome: 'corações' },
];

// Frases do modo "Do meu jeito" (sem certo nem errado)
const FRASES_LIVRE = ['Ficou lindo!', 'Que charme!', 'Adorei essa!', 'Que estilo!'];

/* ====== DADOS GUARDADOS NO APARELHO ====== */
const CHAVE_APARENCIA = 'yoyo_vestir_aparencia';
const CHAVE_GUARDA_ROUPA = 'yoyo_guarda_roupa';
const MAX_FOTOS = 24;

function lerJSON(chave, padrao) { try { return JSON.parse(localStorage.getItem(chave)) || padrao; } catch (e) { return padrao; } }
function gravarJSON(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {} }

/* ====== DESENHO ====== */
// O boneco é desenhado por vestir-boneco.js e os cenários por vestir-cenas.js.
function acharPele(id) { return PELES.find(p => p.id === id) || PELES[0]; }
function acharCorCabelo(id) { const c = CORES_CABELO.find(x => x.id === id); return c ? c.cor : '#6d4c41'; }

/* ====== ESTADO DO JOGO ====== */
const $ = (id) => document.getElementById(id);
const dollSvg = $('doll');
const dollWrapper = $('doll-wrapper');
const cenaG = $('cena-g');
const bonecoG = $('boneco-g');
const leftOptions = $('left-options');
const rightOptions = $('right-options');
const stepTitle = $('step-title');
const stepHint = $('step-hint');
const progressDots = $('progress-dots');
const bgSelector = $('bg-selector');
const celebration = $('celebration');

let personagem = null;      // da lista PERSONAGENS
let aparencia = null;       // { pele, cor, estilo }
let ocasiaoAtual = null;    // null = "Do meu jeito"
let modoLivre = false;
let etapaAtual = 0;
let estado = {};
let opcoesDaEtapa = [];
let bloquearClick = false;
let timeoutPendente = null;
let expressao = 'neutral';
let cenaAtual = 'quarto';
let telaAntesDoGuardaRoupa = 'select-screen';
let fotoAberta = -1;
let tinta = {};                  // cor e estampa escolhidas no baldinho, por etapa
let pintando = null;             // etapa sendo pintada (null = paleta fechada)
let pendenteAvancar = false;     // já acertou e vai passar para a próxima etapa
let avancarDepoisDePintar = false;
let ultimaEtapaVestida = null;
let convidouPintar = false;

/* ====== AJUDANTES ====== */
function mostrarTela(id) {
    document.querySelectorAll('.vestir-tela').forEach(t => { t.hidden = t.id !== id; });
    window.scrollTo(0, 0);
    document.body.classList.toggle('vestindo', id === 'dress-screen');
}

// O boneco ocupa a altura que sobra na tela, para os pés nunca ficarem cortados
function ajustarAltura() {
    const topo = dollWrapper.getBoundingClientRect().top + window.scrollY;
    const resto = bgSelector.offsetHeight + 22; // seletor de cenário + respiro
    const alt = Math.max(300, Math.min(540, window.innerHeight - topo - resto));
    dollWrapper.style.setProperty('--alt', alt + 'px');
}
window.addEventListener('resize', () => { if (!$('dress-screen').hidden) ajustarAltura(); });

// Passou o dedo e parou em cima: a voz fala o nome (ajuda quem ainda não lê)
function falarAoParar(el, texto) {
    let t = null;
    el.addEventListener('mouseenter', () => { clearTimeout(t); t = setTimeout(() => falar(texto), 450); });
    el.addEventListener('mouseleave', () => clearTimeout(t));
    el.addEventListener('click', () => clearTimeout(t));
}

function som(nome) { if (typeof window[nome] === 'function') window[nome](); }

function limparEspera() { if (timeoutPendente) { clearTimeout(timeoutPendente); timeoutPendente = null; } pendenteAvancar = false; }

function chaveGenero() { return personagem.g === 'f' ? 'menina' : 'menino'; }

function listaDaEtapa(etapaId) {
    return { cabeca: CABECA_OPCOES, tronco: TRONCO_OPCOES, pernas: PERNAS_OPCOES, pes: PES_OPCOES, acessorios: ACESSORIOS_OPCOES }[etapaId] || [];
}
function opcoesPara(etapaId, g) { return listaDaEtapa(etapaId).filter(o => !o.g || o.g === g); }

function corretasDe(etapaId) {
    if (!ocasiaoAtual) return [];
    const c = ocasiaoAtual.corretas[chaveGenero()];
    return (c && c[etapaId]) || [];
}

function iconeDaOpcao(etapaId, optId) {
    if (etapaId === 'cabeca') return iconHead(optId);
    if (etapaId === 'tronco') return iconTrunk(optId);
    if (etapaId === 'pernas') return iconLegs(optId);
    if (etapaId === 'pes') return iconFeet(optId);
    if (etapaId === 'acessorios') return iconAcc(optId);
    return '';
}

// Onde fica cada parte do corpo (em coordenadas do desenho 240 x 420)
function alturaDaParte(etapaId) {
    const T = TAMANHOS[personagem.tamanho] || TAMANHOS.crianca;
    if (etapaId === 'cabeca') return T.hy - T.hry * 0.9;
    if (etapaId === 'tronco') return (T.sY + T.hipY) / 2;
    if (etapaId === 'pernas') return (T.hipY + CHAO) / 2;
    if (etapaId === 'pes') return CHAO - 10;
    return T.sY + 30;
}
// Converte um ponto do desenho para a tela
function pontoNaTela(x, y) {
    const m = dollSvg.getScreenCTM();
    if (!m) return null;
    const pt = dollSvg.createSVGPoint();
    pt.x = x; pt.y = y;
    return pt.matrixTransform(m);
}

function svgBoneco(cfg, viewBox, cena) {
    return '<svg viewBox="' + (viewBox || '0 0 240 420') + '" xmlns="http://www.w3.org/2000/svg">' + (cena ? montarCena(cena) : '') + montarSvgBoneco(cfg) + '</svg>';
}

/* ====== 1. ESCOLHER O BONECO ====== */
function renderPersonagens() {
    const grid = $('char-grid');
    grid.innerHTML = '';
    PERSONAGENS.forEach(p => {
        const b = document.createElement('button');
        b.className = 'char-btn';
        b.innerHTML = '<span class="char-emoji">' + p.emoji + '</span><span>' + p.nome + '</span>';
        b.onclick = () => escolherPersonagem(p);
        falarAoParar(b, p.nome);
        grid.appendChild(b);
    });
}

function escolherPersonagem(p) {
    personagem = p;
    const salvas = lerJSON(CHAVE_APARENCIA, {});
    aparencia = Object.assign({ pele: p.pele, cor: p.cor, estilo: p.estilo }, salvas[p.id] || {});
    som('playPop');
    mostrarTela('look-screen');
    renderLook();
    falar(p.fala);
    falar('Escolha a pele e o cabelo!');
}

/* ====== 2. PELE E CABELO ====== */
function salvarAparencia() {
    const salvas = lerJSON(CHAVE_APARENCIA, {});
    salvas[personagem.id] = aparencia;
    gravarJSON(CHAVE_APARENCIA, salvas);
}

function renderLook() {
    $('look-title').textContent = personagem.nome + ' ' + personagem.emoji;
    $('look-doll').innerHTML = svgBoneco({ p: personagem, ap: aparencia, estado: {}, expressao: 'happy' }, null, 'quarto');

    const peles = $('look-peles');
    peles.innerHTML = '';
    PELES.forEach(pl => {
        const b = document.createElement('button');
        b.className = 'swatch' + (aparencia.pele === pl.id ? ' active' : '');
        b.style.background = 'linear-gradient(135deg,' + pl.claro + ',' + pl.base + ')';
        b.title = pl.nome;
        b.onclick = () => { aparencia.pele = pl.id; salvarAparencia(); som('playPop'); renderLook(); };
        falarAoParar(b, pl.nome);
        peles.appendChild(b);
    });

    const cores = $('look-cores');
    cores.innerHTML = '';
    CORES_CABELO.forEach(c => {
        const b = document.createElement('button');
        b.className = 'swatch' + (aparencia.cor === c.id ? ' active' : '');
        b.style.background = c.cor;
        b.title = c.nome;
        b.onclick = () => { aparencia.cor = c.id; salvarAparencia(); som('playPop'); renderLook(); };
        falarAoParar(b, c.nome);
        cores.appendChild(b);
    });

    const estilos = $('look-estilos');
    estilos.innerHTML = '';
    ESTILOS_CABELO.forEach(e => {
        const b = document.createElement('button');
        b.className = 'estilo-btn' + (aparencia.estilo === e.id ? ' active' : '');
        b.title = e.nome;
        b.innerHTML = svgBoneco({ p: personagem, ap: Object.assign({}, aparencia, { estilo: e.id }), estado: {} }, viewBoxCabeca(personagem));
        b.onclick = () => { aparencia.estilo = e.id; salvarAparencia(); som('playPop'); renderLook(); falar(e.nome); };
        falarAoParar(b, e.nome);
        estilos.appendChild(b);
    });
}

/* ====== 3. PARA ONDE VAMOS ====== */
function renderOcasioes() {
    const grid = $('occasion-grid');
    grid.innerHTML = '';
    const livre = document.createElement('button');
    livre.className = 'occasion-card occ-livre';
    livre.innerHTML = '<span class="occ-emoji">🎨</span><span class="occ-name">Do meu jeito</span>';
    livre.onclick = () => iniciarVestir(null);
    falarAoParar(livre, 'Do meu jeito');
    grid.appendChild(livre);
    OCASIOES.forEach(oc => {
        const card = document.createElement('button');
        card.className = 'occasion-card';
        card.innerHTML = '<span class="occ-emoji">' + oc.emoji + '</span><span class="occ-name">' + oc.nome + '</span>';
        card.onclick = () => iniciarVestir(oc);
        falarAoParar(card, oc.nome);
        grid.appendChild(card);
    });
}

function irParaOcasioes() {
    limparEspera();
    bloquearClick = false;
    pintando = null;
    fecharDesfile();
    renderOcasioes();
    mostrarTela('occasion-screen');
}

/* ====== 4. VESTIR ====== */
function iniciarVestir(oc) {
    ocasiaoAtual = oc;
    modoLivre = !oc;
    etapaAtual = 0;
    bloquearClick = false;
    expressao = 'neutral';
    limparEspera();
    estado = { cabeca: null, tronco: null, pernas: null, pes: null, acessorios: null };
    tinta = {};
    pintando = null;
    avancarDepoisDePintar = false;
    ultimaEtapaVestida = null;
    mostrarTela('dress-screen');
    aplicarCena(oc ? oc.cena : 'quarto');
    renderEtapa();
    renderBoneco();
    ajustarAltura();
    requestAnimationFrame(ajustarAltura);
    abrirProvador();
    acordou();
    falar(oc ? oc.descricao : 'Vista do seu jeito!');
}

/* ====== PROVADOR MÁGICO: a cortina abre e o boneco acena ====== */
function abrirProvador() {
    const pv = $('provador');
    clearTimeout(abrirProvador.t1); clearTimeout(abrirProvador.t2); clearTimeout(abrirProvador.t3);
    pv.classList.remove('aberto');
    pv.hidden = false;
    void pv.offsetWidth;
    abrirProvador.t1 = setTimeout(() => {
        pv.classList.add('aberto');
        VestirSom.tocar('cortina');
        if (!eco()) for (let i = 0; i < 3; i++) setTimeout(criarSparkle, 250 + i * 180);
    }, 350);
    abrirProvador.t2 = setTimeout(() => { if (!bloquearClick) animar('tchau', 2900); }, 1100);
    abrirProvador.t3 = setTimeout(() => { pv.hidden = true; pv.classList.remove('aberto'); }, 2300);
}

function pularPernas() { return estado.tronco === 'vestido'; }

function montarOpcoesDaEtapa(etapaId) {
    let lista = opcoesPara(etapaId, personagem.g);
    const corretas = corretasDe(etapaId);
    // Modo 4 anos: menos coisas para escolher (as certas + 3 outras)
    if (!modoLivre && window.YoyoModo && YoyoModo.ligado()) {
        const outras = lista.filter(o => !corretas.includes(o.id)).sort(() => Math.random() - 0.5).slice(0, 3);
        lista = lista.filter(o => corretas.includes(o.id) || outras.includes(o));
    }
    return lista;
}

function renderEtapa() {
    const etapa = ETAPAS[etapaAtual];
    stepTitle.textContent = etapa.nome + ' ' + etapa.emoji;
    stepHint.textContent = modoLivre ? 'Escolha a que você quiser!' : etapa.hint;
    $('step-mode').textContent = modoLivre ? '🎨 Do meu jeito' : ocasiaoAtual.emoji + ' ' + ocasiaoAtual.nome;

    progressDots.innerHTML = '';
    ETAPAS.forEach((e, i) => {
        const dot = document.createElement('button');
        const pulada = e.id === 'pernas' && pularPernas() && i !== etapaAtual;
        dot.className = 'dot' + (i < etapaAtual || pulada ? ' done' : '') + (i === etapaAtual ? ' active' : '');
        dot.textContent = (i < etapaAtual || pulada) ? '✓' : e.emoji;
        dot.title = e.nome;
        // No "Do meu jeito" dá para voltar e trocar uma peça
        if (modoLivre && i < etapaAtual && !pulada) {
            dot.classList.add('voltar');
            dot.onclick = () => { if (bloquearClick || pintando) return; etapaAtual = i; som('playClick'); renderEtapa(); falar(ETAPAS[i].hint); };
        } else {
            dot.disabled = true;
        }
        progressDots.appendChild(dot);
    });

    opcoesDaEtapa = montarOpcoesDaEtapa(etapa.id);
    const corretas = corretasDe(etapa.id);
    const metade = Math.ceil(opcoesDaEtapa.length / 2);
    function montar(lista, container) {
        container.innerHTML = '';
        lista.forEach(o => {
            const btn = document.createElement('button');
            const certa = corretas.includes(o.id);
            btn.className = 'opt-btn' + (certa ? ' hint-pulse' : '') + (estado[etapa.id] === o.id ? ' active' : '');
            btn.innerHTML = iconeDaOpcao(etapa.id, o.id) + '<span class="opt-check">✓</span>';
            btn.title = o.nome;
            btn.dataset.id = o.id;
            btn.onclick = (ev) => escolherOpcao(etapa.id, o, certa, ev.currentTarget);
            falarAoParar(btn, o.nome);
            container.appendChild(btn);
        });
    }
    montar(opcoesDaEtapa.slice(0, metade), leftOptions);
    montar(opcoesDaEtapa.slice(metade), rightOptions);
}

function escolherOpcao(etapaId, opcao, certa, btnEl) {
    if (bloquearClick || pintando) return;
    bloquearClick = true;
    limparEspera();
    // A peça voa, cai como pano e, quando pousa, faz o seu som e brilha
    const pousa = vestirComEfeito(btnEl, etapaId);
    setTimeout(() => VestirSom.tocar(VestirSom.daPeca(etapaId, opcao.id)), pousa - 60);
    document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    estado[etapaId] = opcao.id;
    delete tinta[etapaId];
    ultimaEtapaVestida = etapaId;

    if (modoLivre) {
        expressao = 'happy';
        setTimeout(() => { renderBoneco(); animar('boing', 650); brilhar(etapaId); criarSparkle(); }, pousa);
        falar(FRASES_LIVRE[Math.floor(Math.random() * FRASES_LIVRE.length)]);
        pendenteAvancar = true;
        timeoutPendente = setTimeout(avancar, pousa + 950);
    } else if (certa) {
        expressao = 'happy';
        setTimeout(() => { renderBoneco(); animar('pulo', 750); brilhar(etapaId); criarSparkle(); if (!eco()) criarSparkle(); }, pousa);
        setTimeout(() => som('playSuccess'), pousa + 250);
        falar('Muito bem! ' + opcao.nome + '!');
        falar(opcao.fala);
        document.querySelectorAll('.hint-pulse').forEach(b => b.classList.remove('hint-pulse'));
        pendenteAvancar = true;
        timeoutPendente = setTimeout(avancar, pousa + 1550);
    } else {
        // Errar sem tristeza: o boneco experimenta, pensa e a voz explica com carinho
        expressao = 'think';
        setTimeout(renderBoneco, pousa);
        if (typeof registrarResposta === 'function') registrarResposta(false);
        falar(ocasiaoAtual.dica);
        falar('Tente os que estão piscando!');
        timeoutPendente = setTimeout(() => {
            timeoutPendente = null;
            expressao = 'neutral';
            estado[etapaId] = null;
            btnEl.classList.remove('active');
            btnEl.classList.add('experimentado');
            renderBoneco();
            bloquearClick = false;
        }, pousa + 1350);
    }
}

function proximaEtapaVazia(de) {
    for (let i = de; i < ETAPAS.length; i++) {
        const id = ETAPAS[i].id;
        if (id === 'pernas' && pularPernas()) continue;
        if (!estado[id]) return i;
    }
    return ETAPAS.length;
}

function avancar() {
    timeoutPendente = null;
    pendenteAvancar = false;
    expressao = 'neutral';
    bloquearClick = false;
    etapaAtual++;
    if (etapaAtual < ETAPAS.length && ETAPAS[etapaAtual].id === 'pernas' && pularPernas()) {
        estado.pernas = null;
        etapaAtual++;
    }
    // No "Do meu jeito", se voltou para trocar uma peça, segue para a próxima ainda vazia
    if (modoLivre) etapaAtual = proximaEtapaVazia(etapaAtual);
    if (etapaAtual >= ETAPAS.length) { finalizar(); return; }
    renderEtapa();
    renderBoneco();
    falar(ETAPAS[etapaAtual].hint);
    // Na primeira peça que dá para pintar, o baldinho chama a atenção
    if (!convidouPintar && pecasPintaveis().length) {
        convidouPintar = true;
        $('btn-balde').classList.add('chamar');
        setTimeout(() => $('btn-balde').classList.remove('chamar'), 3800);
        falar('Quer pintar? Toque no baldinho!');
    }
}

function renderBoneco() {
    bonecoG.innerHTML = montarSvgBoneco({ p: personagem, ap: aparencia, estado: estado, expressao: expressao, tinta: tinta });
    $('btn-balde').hidden = !!pintando || !pecasPintaveis().length;
    dollWrapper.classList.remove('expr-happy', 'expr-think', 'expr-neutral');
    dollWrapper.classList.add('expr-' + expressao);
    olhar(ultimoAlvo);
}

/* ====== ANIMAÇÕES ====== */
// A peça sai do botão, voa até em cima da parte do corpo e cai como pano.
// Devolve em quantos milissegundos ela "pousa" no boneco.
function vestirComEfeito(btn, etapaId) {
    const icone = btn && btn.querySelector('svg');
    const leve = eco();
    const voa = leve ? 300 : 380, cai = leve ? 0 : 420;
    if (!icone) return 380;
    const de = icone.getBoundingClientRect();
    const alvo = pontoNaTela(120, alturaDaParte(etapaId)) || { x: de.left, y: de.top };
    const voo = document.createElement('div');
    voo.className = 'peca-voando';
    voo.style.left = de.left + 'px';
    voo.style.top = de.top + 'px';
    voo.style.width = de.width + 'px';
    voo.style.height = de.height + 'px';
    voo.appendChild(icone.cloneNode(true));
    document.body.appendChild(voo);
    const dx = alvo.x - (de.left + de.width / 2);
    const dy = alvo.y - (de.top + de.height / 2) - (leve ? 0 : 44);
    voo.style.transition = 'transform ' + voa + 'ms cubic-bezier(0.4, 0, 0.6, 1)' + (leve ? ', opacity ' + voa + 'ms ease-in' : '');
    const destino = 'translate(' + dx.toFixed(0) + 'px,' + dy.toFixed(0) + 'px)';
    requestAnimationFrame(() => requestAnimationFrame(() => {
        voo.style.transform = destino + (leve ? ' scale(1.3)' : ' rotate(-14deg) scale(1.5, 1.2)');
        if (leve) voo.style.opacity = '0';
    }));
    if (!leve) {
        setTimeout(() => {
            voo.style.setProperty('--de', destino);
            voo.classList.add('pano');
        }, voa);
    }
    setTimeout(() => voo.remove(), voa + cai + 60);
    return voa + cai;
}

// Uma faixa de luz passa por cima da peça nova
function brilhar(etapaId) {
    const alto = dollWrapper.clientHeight;
    const y = alturaDaParte(etapaId) / 420 * alto;
    const faixa = (etapaId === 'tronco' || etapaId === 'pernas' ? 0.3 : 0.18) * alto;
    const b = document.createElement('div');
    b.className = 'brilho';
    b.style.top = Math.max(0, y - faixa / 2) + 'px';
    b.style.height = faixa + 'px';
    dollWrapper.appendChild(b);
    setTimeout(() => b.remove(), 650);
}

// Animações do boneco: pulo (acerto), boing (troca de peça), tchau e palminhas (parado)
function animar(cls, ms) {
    bonecoG.classList.remove('pulo', 'boing', 'tchau', 'palmas');
    void bonecoG.getBoundingClientRect();
    bonecoG.classList.add(cls);
    clearTimeout(animar.t);
    animar.t = setTimeout(() => bonecoG.classList.remove(cls), ms || 900);
}

// Os olhos seguem o dedo (ou o mouse)
let ultimoAlvo = null;
function olhar(alvo) {
    ultimoAlvo = alvo;
    bonecoG.querySelectorAll('.pupila').forEach(g => {
        if (!alvo || expressao === 'think') return;
        const c = g.querySelector('circle');
        const dx = alvo.x - c.cx.baseVal.value, dy = alvo.y - c.cy.baseVal.value;
        const d = Math.hypot(dx, dy) || 1, max = parseFloat(g.dataset.max);
        const k = Math.min(1, d / 120) * max;
        g.setAttribute('transform', 'translate(' + (dx / d * k).toFixed(2) + ' ' + (dy / d * k).toFixed(2) + ')');
    });
}
let quadroOlhar = 0;
window.addEventListener('pointermove', ev => {
    if (quadroOlhar || $('dress-screen').hidden) return;
    quadroOlhar = requestAnimationFrame(() => {
        quadroOlhar = 0;
        const m = dollSvg.getScreenCTM();
        if (!m) return;
        const pt = dollSvg.createSVGPoint();
        pt.x = ev.clientX; pt.y = ev.clientY;
        olhar(pt.matrixTransform(m.inverse()));
    });
});
// Parado um tempinho: o boneco dá tchau ou bate palminhas
let ocioso = null, vezOcioso = 0;
function acordou() {
    clearTimeout(ocioso);
    ocioso = setTimeout(() => {
        if (!$('dress-screen').hidden && !bloquearClick) animar(vezOcioso++ % 2 ? 'palmas' : 'tchau', 2900);
        acordou();
    }, 8000);
}
document.addEventListener('pointerdown', acordou);

function criarSparkle() {
    const s = document.createElement('div');
    s.className = 'sparkle';
    s.textContent = ['✨', '⭐', '💫', '🌟'][Math.floor(Math.random() * 4)];
    s.style.left = (20 + Math.random() * 60) + '%';
    s.style.top = (15 + Math.random() * 60) + '%';
    dollWrapper.appendChild(s);
    setTimeout(() => s.remove(), 800);
}

function criarConfetti() {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = ['#e91e63', '#9c27b0', '#3f51b5', '#03a9f4', '#009688', '#ffeb3b', '#ff9800', '#f44336'][Math.floor(Math.random() * 8)];
    c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    c.style.animationDuration = (2 + Math.random() * 2) + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
}

// Palmas feitas com o som do próprio navegador (sem arquivo para baixar)
function aplausos() {
    try {
        const ctx = (typeof audioCtx !== 'undefined') ? audioCtx : null;
        if (!ctx) return;
        if (ctx.state === 'suspended') ctx.resume();
        const dur = 0.06;
        const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
        for (let i = 0; i < 26; i++) {
            const t = ctx.currentTime + Math.random() * 2;
            const src = ctx.createBufferSource();
            src.buffer = buf;
            const filtro = ctx.createBiquadFilter();
            filtro.type = 'bandpass';
            filtro.frequency.value = 1200 + Math.random() * 1200;
            const g = ctx.createGain();
            g.gain.value = 0.25 + Math.random() * 0.2;
            src.connect(filtro); filtro.connect(g); g.connect(ctx.destination);
            src.start(t);
        }
    } catch (e) {}
}

/* ====== CENÁRIOS DESENHADOS ====== */
function aplicarCena(cena) {
    cenaAtual = CENAS[cena] ? cena : 'quarto';
    dollWrapper.className = 'doll-wrapper expr-' + expressao;
    cenaG.innerHTML = montarCena(cenaAtual);
    bgSelector.querySelectorAll('.bg-btn').forEach(b => b.classList.toggle('active', b.dataset.bg === cenaAtual));
}

function renderSeletorCena() {
    bgSelector.innerHTML = '';
    Object.keys(CENAS).forEach(id => {
        const b = document.createElement('button');
        b.className = 'bg-btn';
        b.dataset.bg = id;
        b.title = CENAS[id].nome;
        b.textContent = CENAS[id].emoji;
        b.onclick = () => { som('playClick'); aplicarCena(id); };
        bgSelector.appendChild(b);
    });
}

/* ====== BALDINHO DE TINTA (cor e estampa da peça) ====== */
function pecasPintaveis() { return ETAPAS.map(e => e.id).filter(id => podePintar(id, estado[id])); }
function nomeDaPeca(etapaId) {
    const o = listaDaEtapa(etapaId).find(x => x.id === estado[etapaId]);
    return o ? o.nome : '';
}

// Amostra redonda de uma estampa na cor escolhida
function amostraEstampa(cor, tipo) {
    const claro = clarear(cor, 0.6);
    let d = '<rect width="16" height="16" fill="' + cor + '"/>';
    if (tipo === 'bolinhas') d += '<circle cx="4" cy="4" r="2.3" fill="' + claro + '"/><circle cx="12" cy="12" r="2.3" fill="' + claro + '"/>';
    if (tipo === 'listras') d += '<rect width="16" height="5" fill="' + claro + '"/><rect y="8" width="16" height="5" fill="' + claro + '"/>';
    if (tipo === 'estrelas') d += '<path d="M8 2 L9.6 6.2 L14 6.4 L10.5 9.1 L11.8 13.4 L8 10.9 L4.2 13.4 L5.5 9.1 L2 6.4 L6.4 6.2 Z" fill="#fff59d"/>';
    if (tipo === 'coracoes') d += '<path d="M8 13 C2 9 3 4 6 4 C7.2 4 8 5 8 6 C8 5 8.8 4 10 4 C13 4 14 9 8 13 Z" fill="' + claro + '"/>';
    const id = 'am' + tipo;
    return '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="' + id + '" width="16" height="16" patternUnits="userSpaceOnUse">' + d + '</pattern></defs>' +
        '<circle cx="24" cy="24" r="21" fill="url(#' + id + ')" stroke="' + clarear(cor, -0.35) + '" stroke-width="2.5"/></svg>';
}

function abrirTinta() {
    if (pintando) return;
    if (bloquearClick && !pendenteAvancar) return;    // peça errada ainda no boneco: espera
    const alvos = pecasPintaveis();
    if (!alvos.length) return;
    avancarDepoisDePintar = pendenteAvancar;
    limparEspera();
    bloquearClick = false;
    expressao = 'happy';
    pintando = alvos.includes(ultimaEtapaVestida) ? ultimaEtapaVestida : alvos[alvos.length - 1];
    $('btn-balde').classList.remove('chamar');
    VestirSom.tocar('splash');
    renderTinta();
    renderBoneco();
    falar('Escolha a cor e o desenho!');
}

function renderTinta() {
    const alvo = pintando;
    const t = tinta[alvo] || {};
    const corAtual = t.cor || corOriginal(alvo, estado[alvo]);
    stepTitle.textContent = 'Pintar 🎨';
    stepHint.textContent = nomeDaPeca(alvo);

    // Esquerda: as cores
    leftOptions.innerHTML = '';
    TINTAS.forEach(c => {
        const b = document.createElement('button');
        b.className = 'tinta-cor' + (t.cor === c.cor ? ' active' : '');
        b.style.background = c.cor;
        b.title = c.nome;
        b.onclick = () => { tinta[alvo] = Object.assign({}, tinta[alvo], { cor: c.cor }); pintar(c.cor); falar(c.nome); };
        falarAoParar(b, c.nome);
        leftOptions.appendChild(b);
    });
    const volta = document.createElement('button');
    volta.className = 'tinta-cor';
    volta.style.background = '#fff';
    volta.style.fontSize = '1.8rem';
    volta.textContent = '↩️';
    volta.title = 'cor de antes';
    volta.onclick = () => { delete tinta[alvo]; pintar(corOriginal(alvo, estado[alvo])); falar('cor de antes'); };
    falarAoParar(volta, 'cor de antes');
    leftOptions.appendChild(volta);

    // Direita: qual peça (se tiver mais de uma), as estampas e o Pronto
    rightOptions.innerHTML = '';
    const alvos = pecasPintaveis();
    if (alvos.length > 1) {
        const r = document.createElement('div');
        r.className = 'tinta-alvo';
        r.textContent = 'Qual peça?';
        rightOptions.appendChild(r);
        alvos.forEach(id => {
            const b = document.createElement('button');
            b.className = 'opt-btn' + (id === alvo ? ' active' : '');
            b.style.width = b.style.height = '62px';
            b.innerHTML = iconeDaOpcao(id, estado[id]);
            b.title = nomeDaPeca(id);
            b.onclick = () => { pintando = id; som('playClick'); renderTinta(); falar(nomeDaPeca(id)); };
            falarAoParar(b, nomeDaPeca(id));
            rightOptions.appendChild(b);
        });
        const r2 = document.createElement('div');
        r2.className = 'tinta-alvo';
        r2.textContent = 'Desenho';
        rightOptions.appendChild(r2);
    }
    ESTAMPAS.forEach(es => {
        const b = document.createElement('button');
        b.className = 'opt-btn' + (t.estampa === es.id ? ' active' : '');
        b.innerHTML = amostraEstampa(corAtual, es.id);
        b.title = es.nome;
        b.onclick = () => { tinta[alvo] = Object.assign({}, tinta[alvo], { estampa: es.id }); pintar(corAtual); falar(es.nome); };
        falarAoParar(b, es.nome);
        rightOptions.appendChild(b);
    });
    const pronto = document.createElement('button');
    pronto.className = 'tinta-pronto';
    pronto.textContent = 'Pronto ✓';
    pronto.onclick = fecharTinta;
    falarAoParar(pronto, 'Pronto');
    rightOptions.appendChild(pronto);
}

function pintar(cor) {
    VestirSom.tocar('splash');
    renderBoneco();
    renderTinta();
    animar('boing', 650);
    brilhar(pintando);
    // respingo de tinta em cima da peça
    const r = document.createElement('div');
    r.className = 'respingo';
    r.style.background = 'radial-gradient(circle, ' + cor + ' 0 35%, transparent 70%)';
    r.style.left = '50%';
    r.style.top = (alturaDaParte(pintando) / 420 * 100) + '%';
    dollWrapper.appendChild(r);
    setTimeout(() => r.remove(), 600);
    acordou();
}

function fecharTinta() {
    if (!pintando) return;
    pintando = null;
    expressao = 'neutral';
    som('playPop');
    if (avancarDepoisDePintar) {
        // já tinha acertado a peça: segue para a próxima etapa
        avancarDepoisDePintar = false;
        renderEtapa();
        renderBoneco();
        bloquearClick = true;
        pendenteAvancar = true;
        timeoutPendente = setTimeout(avancar, 450);
    } else {
        renderEtapa();
        renderBoneco();
    }
}

/* ====== 5. DESFILE (tapete vermelho, holofotes, flash e foto polaroid) ====== */
let desfileTimers = [];
let desfileAtual = null;   // { look, modo }
function depois(ms, f) { desfileTimers.push(setTimeout(f, ms)); }
function pararDesfile() {
    desfileTimers.forEach(clearTimeout);
    desfileTimers = [];
    VestirSom.pararMusica();
}
function fecharDesfile() { pararDesfile(); celebration.hidden = true; }

function dataDaFoto(t) {
    try { return new Date(t || Date.now()).toLocaleDateString('pt-BR'); } catch (e) { return ''; }
}

function montarPolaroid(look, ocEmoji, ocNome) {
    return '<div class="polaroid-foto">' + svgBoneco({ p: look.p, ap: look.ap, estado: look.estado, expressao: 'happy', tinta: look.tinta }, null, look.cena) + '</div>' +
        '<div class="legenda"><b>' + look.p.nome + ' ' + ocEmoji + '</b><small>' + (ocNome ? ocNome + ' · ' : '') + dataDaFoto(look.t) + '</small></div>';
}

function finalizar() {
    limparEspera();
    bloquearClick = false;
    pintando = null;
    expressao = 'happy';
    renderBoneco();
    guardarFoto();
    const titulo = modoLivre ? 'Que lindo! Hora do desfile! 🎨'
        : 'Você vestiu ' + personagem.chamada + ' para ' + ocasiaoAtual.para + '! ' + ocasiaoAtual.emoji;
    abrirDesfile({ p: personagem, ap: aparencia, estado: Object.assign({}, estado), tinta: JSON.parse(JSON.stringify(tinta)), cena: cenaAtual, t: Date.now(),
                   oc: ocasiaoAtual }, titulo, 'fim');
    falar(modoLivre ? 'Que lindo! Hora do desfile!' : 'Parabéns! Você vestiu ' + personagem.chamada + ' para ' + ocasiaoAtual.para + '!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(modoLivre ? 2 : 3);
}

// modo: 'fim' (acabou de vestir) ou 'foto' (abriu do varal do guarda-roupa)
function abrirDesfile(look, titulo, modo) {
    pararDesfile();
    desfileAtual = { look: look, modo: modo };
    $('celeb-title').textContent = titulo;
    $('passarela').innerHTML = montarPalcoDesfile(montarSvgBoneco({ p: look.p, ap: look.ap, estado: look.estado, expressao: 'happy', tinta: look.tinta }));
    $('polaroid').innerHTML = montarPolaroid(look, look.oc ? look.oc.emoji : '🎨', look.oc ? look.oc.nome : 'Do meu jeito');
    const apagar = $('btn-apagar');
    apagar.textContent = '🗑️ Apagar';
    apagar.classList.remove('confirmar');
    celebration.hidden = false;
    desfilar();
}

function desfilar() {
    if (!desfileAtual) return;
    pararDesfile();
    const d = $('desfilando');
    if (!d) return;
    const palco = $('passarela');
    const leve = eco();
    palco.classList.remove('aplaudindo');
    $('polaroid').hidden = true;
    $('celeb-acoes-fim').hidden = true;
    $('celeb-acoes-foto').hidden = true;
    d.classList.remove('andando', 'pose');
    void d.getBoundingClientRect();
    d.classList.add('andando');
    VestirSom.tocarMusica();
    // chegou na frente: faz pose e acena
    depois(4400, () => { d.classList.remove('andando'); d.classList.add('pose'); falar('Sorria para a foto!'); });
    // flash das câmeras
    const flashes = leve ? 1 : 3;
    for (let i = 0; i < flashes; i++) depois(5000 + i * 400, flashCamera);
    const fimFlash = 5000 + flashes * 400;
    // a plateia aplaude (o unicórnio aplaude mais!)
    depois(fimFlash, () => {
        palco.classList.add('aplaudindo');
        aplausos();
        for (let i = 0; i < (leve ? 8 : 24); i++) setTimeout(criarConfetti, i * 70);
    });
    depois(fimFlash + 800, mostrarPolaroid);
}

function flashCamera() {
    const f = $('flash');
    f.classList.remove('on');
    void f.offsetWidth;
    f.classList.add('on');
    VestirSom.tocar('flash');
}

function mostrarPolaroid() {
    if (!desfileAtual) return;
    const d = $('desfilando');
    if (d) d.classList.remove('andando');
    $('polaroid').hidden = false;
    som('playMagic');
    const modo = desfileAtual.modo;
    $('celeb-acoes-fim').hidden = modo !== 'fim';
    $('celeb-acoes-foto').hidden = modo !== 'foto';
    if (modo === 'fim') falar('A foto foi para o varal do guarda-roupa!');
    depois(4000, () => $('passarela').classList.remove('aplaudindo'));
}

// Tocar no palco pula direto para a foto
function pularDesfile() {
    if (celebration.hidden || !$('polaroid').hidden || !desfileAtual) return;
    pararDesfile();
    const d = $('desfilando');
    if (d) { d.classList.remove('andando'); d.classList.add('pose'); }
    flashCamera();
    mostrarPolaroid();
}

/* ====== MEU GUARDA-ROUPA: varal de fotos guardadas no aparelho ====== */
function guardarFoto() {
    const lista = lerJSON(CHAVE_GUARDA_ROUPA, []);
    lista.unshift({ p: personagem.id, ap: Object.assign({}, aparencia), e: Object.assign({}, estado), ti: JSON.parse(JSON.stringify(tinta)),
                    oc: ocasiaoAtual ? ocasiaoAtual.id : null, c: cenaAtual, t: Date.now() });
    gravarJSON(CHAVE_GUARDA_ROUPA, lista.slice(0, MAX_FOTOS));
}

function lookDaFoto(f) {
    const p = PERSONAGENS.find(x => x.id === f.p) || PERSONAGENS[0];
    return { p: p, ap: f.ap || { pele: p.pele, cor: p.cor, estilo: p.estilo }, estado: f.e || {}, tinta: f.ti || {}, cena: f.c || 'palco',
             t: f.t, oc: OCASIOES.find(o => o.id === f.oc) || null };
}

function abrirGuardaRoupa() {
    const atual = document.querySelector('.vestir-tela:not([hidden])');
    if (atual && atual.id !== 'closet-screen') telaAntesDoGuardaRoupa = atual.id;
    fecharDesfile();
    mostrarTela('closet-screen');
    renderGuardaRoupa();
}

const GIROS = [-3, 2, -1.5, 3, -2, 1.5];
function renderGuardaRoupa(semFala) {
    const grid = $('closet-grid');
    const lista = lerJSON(CHAVE_GUARDA_ROUPA, []);
    grid.innerHTML = '';
    $('closet-vazio').hidden = lista.length > 0;
    if (!lista.length) { if (!semFala) falar('Ainda não tem fotos. Vista um boneco e a foto aparece aqui!'); return; }
    if (!semFala) falar('Seu guarda-roupa!');
    const largura = grid.clientWidth || Math.min(960, window.innerWidth - 24);
    const porLinha = Math.max(2, Math.min(6, Math.floor(largura / 165)));
    const CURVA = 30;   // quanto a corda do varal desce no meio
    for (let ini = 0; ini < lista.length; ini += porLinha) {
        const linha = document.createElement('div');
        linha.className = 'varal-linha';
        linha.innerHTML = '<svg class="varal-corda" viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 4 Q50 ' + CURVA + ' 100 4" stroke="#8d6e63" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/></svg>';
        const fotos = lista.slice(ini, ini + porLinha);
        fotos.forEach((f, k) => {
            const i = ini + k;
            const look = lookDaFoto(f);
            const b = document.createElement('button');
            b.className = 'foto-card';
            // a foto fica pendurada na altura da corda
            const u = (k + 0.5) / fotos.length;
            b.style.marginTop = (4 + 2 * u * (1 - u) * (CURVA - 4) - 10).toFixed(0) + 'px';
            b.style.setProperty('--giro', GIROS[i % GIROS.length] + 'deg');
            b.style.animationDelay = (-(i % 5) * 0.6) + 's';
            b.innerHTML = '<span class="prendedor"></span>' + montarPolaroid(look, look.oc ? look.oc.emoji : '🎨', '');
            b.title = look.p.nome;
            b.onclick = () => {
                fotoAberta = i;
                som('playPop');
                abrirDesfile(look, look.p.nome + (look.oc ? ' ' + look.oc.emoji + ' ' + look.oc.nome : ' 🎨 Do meu jeito'), 'foto');
            };
            falarAoParar(b, look.p.nome);
            linha.appendChild(b);
        });
        grid.appendChild(linha);
    }
}

function apagarFoto() {
    const btn = $('btn-apagar');
    if (!btn.classList.contains('confirmar')) {
        btn.classList.add('confirmar');
        btn.textContent = '🗑️ Toque de novo para apagar';
        return;
    }
    const lista = lerJSON(CHAVE_GUARDA_ROUPA, []);
    if (fotoAberta >= 0) lista.splice(fotoAberta, 1);
    gravarJSON(CHAVE_GUARDA_ROUPA, lista);
    fotoAberta = -1;
    fecharDesfile();
    renderGuardaRoupa(true);
}

/* ====== FRASES (para o robô que grava a voz) ====== */
function vestirFrases() {
    const l = ['Vista do seu jeito!', 'Que lindo! Hora do desfile!', 'Tente os que estão piscando!', 'Do meu jeito', 'Para onde vamos?',
               'Quer pintar? Toque no baldinho!', 'Escolha a cor e o desenho!', 'cor de antes', 'Pronto', 'Sorria para a foto!',
               'A foto foi para o varal do guarda-roupa!', 'Meu guarda-roupa', 'Seu guarda-roupa!', 'Ainda não tem fotos. Vista um boneco e a foto aparece aqui!'];
    TINTAS.concat(ESTAMPAS).forEach(x => l.push(x.nome));
    ETAPAS.forEach(e => l.push(e.hint));
    PERSONAGENS.forEach(p => {
        l.push(p.nome, p.fala);
        OCASIOES.forEach(o => l.push('Parabéns! Você vestiu ' + p.chamada + ' para ' + o.para + '!'));
    });
    OCASIOES.forEach(o => l.push(o.nome, o.descricao, o.dica));
    [CABECA_OPCOES, TRONCO_OPCOES, PERNAS_OPCOES, PES_OPCOES, ACESSORIOS_OPCOES].forEach(lista => lista.forEach(o => {
        l.push(o.nome, o.fala, 'Muito bem! ' + o.nome + '!');
    }));
    PELES.concat(CORES_CABELO, ESTILOS_CABELO).forEach(x => l.push(x.nome));
    return l.concat(FRASES_LIVRE);
}

/* ====== BOTÕES FIXOS ====== */
$('btn-look-voltar').onclick = () => { som('playClick'); mostrarTela('select-screen'); };
$('btn-look-pronto').onclick = () => { som('playPop'); irParaOcasioes(); falar('Para onde vamos?'); };
$('btn-occ-voltar').onclick = () => { som('playClick'); mostrarTela('look-screen'); renderLook(); };
$('btn-dress-voltar').onclick = () => { som('playClick'); pintando = null; irParaOcasioes(); };
$('btn-balde').onclick = abrirTinta;
falarAoParar($('btn-balde'), 'Pintar');
$('passarela').onclick = pularDesfile;
$('btn-closet-voltar').onclick = () => {
    som('playClick');
    if (telaAntesDoGuardaRoupa === 'occasion-screen' && personagem) irParaOcasioes();
    else mostrarTela('select-screen');
};
$('btn-closet-inicio').onclick = abrirGuardaRoupa;
$('btn-closet-occ').onclick = abrirGuardaRoupa;
$('btn-desfilar').onclick = desfilar;
$('btn-restart').onclick = () => { som('playClick'); irParaOcasioes(); falar('Para onde vamos?'); };
$('btn-ver-closet').onclick = () => { som('playClick'); fecharDesfile(); telaAntesDoGuardaRoupa = 'occasion-screen'; mostrarTela('closet-screen'); renderGuardaRoupa(); };
$('btn-foto-desfilar').onclick = desfilar;
$('btn-apagar').onclick = apagarFoto;
$('btn-foto-voltar').onclick = () => { som('playClick'); fecharDesfile(); };
falarAoParar($('btn-closet-inicio'), 'Meu guarda-roupa');
falarAoParar($('btn-closet-occ'), 'Meu guarda-roupa');

renderPersonagens();
renderSeletorCena();
mostrarTela('select-screen');
