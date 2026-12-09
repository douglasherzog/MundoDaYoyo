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
const ESCALA_TAMANHO = { adulto: 1, crianca: 0.88, bebe: 0.72 };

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

// Frases do modo "Do meu jeito" (sem certo nem errado)
const FRASES_LIVRE = ['Ficou lindo!', 'Que charme!', 'Adorei essa!', 'Que estilo!'];

/* ====== DADOS GUARDADOS NO APARELHO ====== */
const CHAVE_APARENCIA = 'yoyo_vestir_aparencia';
const CHAVE_GUARDA_ROUPA = 'yoyo_guarda_roupa';
const MAX_FOTOS = 24;

function lerJSON(chave, padrao) { try { return JSON.parse(localStorage.getItem(chave)) || padrao; } catch (e) { return padrao; } }
function gravarJSON(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {} }

/* ====== DESENHO DO BONECO ====== */
let contadorSvg = 0;
function acharPele(id) { return PELES.find(p => p.id === id) || PELES[0]; }
function acharCorCabelo(id) { const c = CORES_CABELO.find(x => x.id === id); return c ? c.cor : '#6d4c41'; }

// cfg: { p: personagem, ap: {pele, cor, estilo}, estado, expressao }
// Devolve o conteúdo do <svg viewBox="0 0 220 460">.
function montarSvgBoneco(cfg) {
    const estado = cfg.estado || {};
    const expressao = cfg.expressao || 'neutral';
    const p = cfg.p;
    const ap = cfg.ap;
    const isGirl = p.g === 'f';
    const cc = acharCorCabelo(ap.cor);
    const ccLight = shadeColor(cc, 15);
    const cx = 110;
    const estilo = ap.estilo || 'curto';
    let svg = '';

    svg += '<defs>';
    svg += '<linearGradient id="skinG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffe5d9"/><stop offset="100%" stop-color="#ffccbc"/></linearGradient>';
    svg += '<linearGradient id="skinG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0e8"/><stop offset="100%" stop-color="#ffccbc"/></linearGradient>';
    svg += '<radialGradient id="cheekG"><stop offset="0%" stop-color="#f48fb1" stop-opacity="0.5"/><stop offset="100%" stop-color="#f48fb1" stop-opacity="0"/></radialGradient>';
    svg += '<linearGradient id="hairG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + ccLight + '"/><stop offset="100%" stop-color="' + shadeColor(cc, -20) + '"/></linearGradient>';
    svg += '</defs>';

    // ===== BODY (breathing) =====
    svg += '<g class="doll-body">';

    // Legs (skin)
    svg += '<path d="M' + (cx-22) + ' 280 L' + (cx-22) + ' 395 Q' + (cx-22) + ' 405 ' + (cx-16) + ' 405 L' + (cx-10) + ' 405 Q' + (cx-8) + ' 405 ' + (cx-8) + ' 395 L' + (cx-8) + ' 285 Z" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<path d="M' + (cx+8) + ' 285 L' + (cx+8) + ' 395 Q' + (cx+8) + ' 405 ' + (cx+10) + ' 405 L' + (cx+16) + ' 405 Q' + (cx+22) + ' 405 ' + (cx+22) + ' 395 L' + (cx+22) + ' 280 Z" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/>';

    // Arms
    svg += '<g class="arm-left"><path d="M' + (cx-42) + ' 200 Q' + (cx-55) + ' 230 ' + (cx-52) + ' 270 Q' + (cx-50) + ' 280 ' + (cx-44) + ' 278 Q' + (cx-42) + ' 240 ' + (cx-38) + ' 210 Z" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/></g>';
    svg += '<g class="arm-right"><path d="M' + (cx+42) + ' 200 Q' + (cx+55) + ' 230 ' + (cx+52) + ' 270 Q' + (cx+50) + ' 280 ' + (cx+44) + ' 278 Q' + (cx+42) + ' 240 ' + (cx+38) + ' 210 Z" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/></g>';

    // Hands
    svg += '<circle cx="' + (cx-48) + '" cy="278" r="8" fill="url(#skinG)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<circle cx="' + (cx+48) + '" cy="278" r="8" fill="url(#skinG)" stroke="#e0a999" stroke-width="1.5"/>';

    // Torso base
    svg += '<path d="M' + (cx-44) + ' 175 Q' + (cx-46) + ' 182 ' + (cx-42) + ' 195 Q' + (cx-40) + ' 210 ' + (cx-40) + ' 230 L' + (cx-42) + ' 270 L' + (cx+42) + ' 270 L' + (cx+40) + ' 230 Q' + (cx+40) + ' 210 ' + (cx+42) + ' 195 Q' + (cx+46) + ' 182 ' + (cx+44) + ' 175 Z" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<path d="M' + (cx-35) + ' 185 Q' + cx + ' 192 ' + (cx+35) + ' 185" fill="none" stroke="' + shadeColor('#ffccbc', -10) + '" stroke-width="1.5" opacity="0.3"/>';
    svg += '<path d="M' + (cx-28) + ' 225 Q' + cx + ' 230 ' + (cx+28) + ' 225" fill="none" stroke="' + shadeColor('#ffccbc', -8) + '" stroke-width="1" opacity="0.15"/>';

    // Neck
    svg += '<rect x="' + (cx-14) + '" y="155" width="28" height="28" rx="10" fill="url(#skinG)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<ellipse cx="' + cx + '" cy="160" rx="16" ry="4" fill="' + shadeColor('#ffccbc', -15) + '" opacity="0.35"/>';

    // === TRONCO CLOTHING ===
    if (estado.tronco) {
        const tc = getTroncoColor(estado.tronco);
        const tcD = shadeColor(tc, -25);
        if (estado.tronco === 'vestido') {
            svg += '<path d="M' + (cx-40) + ' 175 L' + (cx-42) + ' 210 L' + (cx-55) + ' 270 L' + (cx-75) + ' 390 L' + (cx+75) + ' 390 L' + (cx+55) + ' 270 L' + (cx+42) + ' 210 L' + (cx+40) + ' 175 Z" fill="' + tc + '" stroke="' + tcD + '" stroke-width="2"/>';
            svg += '<path d="M' + (cx-38) + ' 178 Q' + (cx-30) + ' 172 ' + (cx-20) + ' 172 L' + (cx+20) + ' 172 Q' + (cx+30) + ' 172 ' + (cx+38) + ' 178" fill="none" stroke="' + tcD + '" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx-50) + ' 300 Q' + cx + ' 310 ' + (cx+50) + ' 300" fill="none" stroke="#fff" stroke-width="2" opacity="0.3"/>';
            svg += '<circle cx="' + cx + '" cy="250" r="3" fill="#fff" opacity="0.3"/>';
            svg += '<path d="M' + (cx-30) + ' 320 Q' + cx + ' 325 ' + (cx+30) + ' 320" fill="none" stroke="' + tcD + '" stroke-width="1" opacity="0.15"/>';
            svg += '<path d="M' + (cx-50) + ' 360 Q' + cx + ' 365 ' + (cx+50) + ' 360" fill="none" stroke="' + tcD + '" stroke-width="1" opacity="0.15"/>';
        } else if (['casaco','moletom','jaqueta'].includes(estado.tronco)) {
            svg += '<path d="M' + (cx-42) + ' 172 Q' + (cx-45) + ' 195 ' + (cx-43) + ' 210 L' + (cx-45) + ' 272 L' + (cx+45) + ' 272 L' + (cx+43) + ' 210 Q' + (cx+45) + ' 195 ' + (cx+42) + ' 172 Z" fill="' + tc + '" stroke="' + tcD + '" stroke-width="2"/>';
            svg += '<path d="M' + (cx-30) + ' 172 Q' + (cx-25) + ' 165 ' + cx + ' 170 Q' + (cx+25) + ' 165 ' + (cx+30) + ' 172 L' + (cx+25) + ' 180 L' + cx + ' 175 L' + (cx-25) + ' 180 Z" fill="' + shadeColor(tc, 10) + '" stroke="' + tcD + '" stroke-width="1.5"/>';
            svg += '<line x1="' + cx + '" y1="175" x2="' + cx + '" y2="270" stroke="' + tcD + '" stroke-width="1.5" opacity="0.6"/>';
            if (estado.tronco === 'casaco') { svg += '<circle cx="' + cx + '" cy="200" r="2" fill="' + tcD + '"/><circle cx="' + cx + '" cy="220" r="2" fill="' + tcD + '"/><circle cx="' + cx + '" cy="240" r="2" fill="' + tcD + '"/>'; }
            if (estado.tronco === 'jaqueta') { svg += '<rect x="' + (cx-8) + '" y="195" width="16" height="4" rx="2" fill="#ffd700"/>'; }
            if (estado.tronco === 'moletom') {
                svg += '<path d="M' + (cx-43) + ' 255 L' + (cx+43) + ' 255 L' + (cx+46) + ' 272 L' + (cx-46) + ' 272 Z" fill="' + shadeColor(tc, -10) + '" stroke="' + tcD + '" stroke-width="1.5"/>';
                svg += '<path d="M' + (cx-43) + ' 258 L' + (cx+43) + ' 258" stroke="#fff" stroke-width="1" opacity="0.3"/>';
            }
            svg += '<path d="M' + (cx-30) + ' 220 Q' + cx + ' 225 ' + (cx+30) + ' 220" fill="none" stroke="' + tcD + '" stroke-width="1" opacity="0.15"/>';
        } else if (estado.tronco === 'regata') {
            svg += '<path d="M' + (cx-30) + ' 175 L' + (cx-35) + ' 172 L' + (cx-25) + ' 168 L' + (cx-15) + ' 172 L' + (cx+15) + ' 172 L' + (cx+25) + ' 168 L' + (cx+35) + ' 172 L' + (cx+30) + ' 175 L' + (cx+40) + ' 210 L' + (cx+42) + ' 270 L' + (cx-42) + ' 270 L' + (cx-40) + ' 210 Z" fill="' + tc + '" stroke="' + tcD + '" stroke-width="2"/>';
        } else {
            svg += '<path d="M' + (cx-40) + ' 175 Q' + (cx-43) + ' 195 ' + (cx-41) + ' 210 L' + (cx-43) + ' 270 L' + (cx+43) + ' 270 L' + (cx+41) + ' 210 Q' + (cx+43) + ' 195 ' + (cx+40) + ' 175 Z" fill="' + tc + '" stroke="' + tcD + '" stroke-width="2"/>';
            svg += '<path d="M' + (cx-18) + ' 175 Q' + (cx-12) + ' 170 ' + cx + ' 172 Q' + (cx+12) + ' 170 ' + (cx+18) + ' 175" fill="none" stroke="' + tcD + '" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx-35) + ' 210 Q' + cx + ' 215 ' + (cx+35) + ' 210" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.25"/>';
            svg += '<path d="M' + (cx-25) + ' 240 Q' + cx + ' 245 ' + (cx+25) + ' 240" fill="none" stroke="' + tcD + '" stroke-width="1" opacity="0.2"/>';
        }
    }

    // === PERNAS CLOTHING ===
    if (estado.pernas && estado.tronco !== 'vestido') {
        const pc = getPernasColor(estado.pernas);
        const pcD = shadeColor(pc, -25);
        if (['short','bermuda'].includes(estado.pernas)) {
            const h = estado.pernas === 'short' ? 55 : 75;
            svg += '<path d="M' + (cx-30) + ' 270 L' + (cx-32) + ' ' + (270+h) + ' L' + (cx-10) + ' ' + (270+h) + ' L' + (cx-8) + ' 285 L' + (cx+8) + ' 285 L' + (cx+10) + ' ' + (270+h) + ' L' + (cx+32) + ' ' + (270+h) + ' L' + (cx+30) + ' 270 Z" fill="' + pc + '" stroke="' + pcD + '" stroke-width="2"/>';
        } else if (estado.pernas === 'saia_longa') {
            svg += '<path d="M' + (cx-40) + ' 270 L' + (cx+40) + ' 270 L' + (cx+65) + ' 395 L' + (cx-65) + ' 395 Z" fill="' + pc + '" stroke="' + pcD + '" stroke-width="2"/>';
            svg += '<path d="M' + (cx-35) + ' 290 Q' + cx + ' 295 ' + (cx+35) + ' 290" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.2"/>';
            svg += '<path d="M' + (cx-45) + ' 330 Q' + cx + ' 335 ' + (cx+45) + ' 330" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.2"/>';
            svg += '<path d="M' + (cx-55) + ' 370 Q' + cx + ' 375 ' + (cx+55) + ' 370" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.2"/>';
        } else if (estado.pernas === 'legging') {
            svg += '<path d="M' + (cx-25) + ' 270 L' + (cx-27) + ' 395 L' + (cx-16) + ' 395 L' + (cx-14) + ' 285 L' + (cx+14) + ' 285 L' + (cx+16) + ' 395 L' + (cx+27) + ' 395 L' + (cx+25) + ' 270 Z" fill="' + pc + '" stroke="' + pcD + '" stroke-width="2"/>';
        } else if (estado.pernas === 'calca_grossa') {
            svg += '<path d="M' + (cx-32) + ' 270 L' + (cx-34) + ' 395 L' + (cx-18) + ' 395 L' + (cx-14) + ' 285 L' + (cx+14) + ' 285 L' + (cx+18) + ' 395 L' + (cx+34) + ' 395 L' + (cx+32) + ' 270 Z" fill="' + pc + '" stroke="' + pcD + '" stroke-width="2"/>';
            svg += '<rect x="' + (cx-32) + '" y="270" width="64" height="6" rx="3" fill="' + shadeColor(pc,-10) + '" stroke="' + pcD + '" stroke-width="1"/>';
        } else {
            svg += '<path d="M' + (cx-30) + ' 270 L' + (cx-32) + ' 395 L' + (cx-16) + ' 395 L' + (cx-12) + ' 285 L' + (cx+12) + ' 285 L' + (cx+16) + ' 395 L' + (cx+32) + ' 395 L' + (cx+30) + ' 270 Z" fill="' + pc + '" stroke="' + pcD + '" stroke-width="2"/>';
            if (estado.pernas === 'jeans') {
                svg += '<rect x="' + (cx-30) + '" y="270" width="60" height="5" rx="2" fill="' + shadeColor(pc,-15) + '"/>';
                svg += '<line x1="' + cx + '" y1="270" x2="' + cx + '" y2="285" stroke="' + pcD + '" stroke-width="1" opacity="0.4"/>';
            }
        }
    }

    // === PÉS CLOTHING ===
    if (estado.pes) {
        const sc = getPesColor(estado.pes);
        const scD = shadeColor(sc, -25);
        if (estado.pes === 'salto') {
            svg += '<ellipse cx="' + (cx-16) + '" cy="402" rx="16" ry="7" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<rect x="' + (cx-20) + '" y="392" width="8" height="14" fill="' + sc + '"/>';
            svg += '<ellipse cx="' + (cx+16) + '" cy="402" rx="16" ry="7" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<rect x="' + (cx+12) + '" y="392" width="8" height="14" fill="' + sc + '"/>';
        } else if (estado.pes === 'galocha') {
            svg += '<path d="M' + (cx-30) + ' 375 L' + (cx-8) + ' 375 L' + (cx-8) + ' 408 L' + (cx-30) + ' 408 Z" fill="' + sc + '" stroke="' + scD + '" stroke-width="2" rx="4"/>';
            svg += '<path d="M' + (cx+8) + ' 375 L' + (cx+30) + ' 375 L' + (cx+30) + ' 408 L' + (cx+8) + ' 408 Z" fill="' + sc + '" stroke="' + scD + '" stroke-width="2" rx="4"/>';
        } else if (estado.pes === 'bota_marrom') {
            svg += '<path d="M' + (cx-28) + ' 380 L' + (cx-10) + ' 380 L' + (cx-10) + ' 405 L' + (cx-32) + ' 405 L' + (cx-32) + ' 390 Z" fill="' + sc + '" stroke="' + scD + '" stroke-width="2"/>';
            svg += '<path d="M' + (cx+10) + ' 380 L' + (cx+28) + ' 380 L' + (cx+32) + ' 390 L' + (cx+32) + ' 405 L' + (cx+10) + ' 405 Z" fill="' + sc + '" stroke="' + scD + '" stroke-width="2"/>';
        } else if (estado.pes === 'chinelo') {
            svg += '<ellipse cx="' + (cx-16) + '" cy="402" rx="16" ry="8" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx-22) + ' 395 L' + (cx-20) + ' 385 L' + (cx-12) + ' 385 L' + (cx-10) + ' 395" fill="none" stroke="' + scD + '" stroke-width="2"/>';
            svg += '<ellipse cx="' + (cx+16) + '" cy="402" rx="16" ry="8" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx+10) + ' 395 L' + (cx+12) + ' 385 L' + (cx+20) + ' 385 L' + (cx+22) + ' 395" fill="none" stroke="' + scD + '" stroke-width="2"/>';
        } else if (estado.pes === 'crocs') {
            svg += '<ellipse cx="' + (cx-16) + '" cy="402" rx="16" ry="9" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<circle cx="' + (cx-20) + '" cy="398" r="1.5" fill="' + scD + '"/><circle cx="' + (cx-14) + '" cy="396" r="1.5" fill="' + scD + '"/><circle cx="' + (cx-8) + '" cy="398" r="1.5" fill="' + scD + '"/>';
            svg += '<ellipse cx="' + (cx+16) + '" cy="402" rx="16" ry="9" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<circle cx="' + (cx+8) + '" cy="398" r="1.5" fill="' + scD + '"/><circle cx="' + (cx+14) + '" cy="396" r="1.5" fill="' + scD + '"/><circle cx="' + (cx+20) + '" cy="398" r="1.5" fill="' + scD + '"/>';
        } else {
            svg += '<ellipse cx="' + (cx-16) + '" cy="402" rx="17" ry="9" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            svg += '<ellipse cx="' + (cx+16) + '" cy="402" rx="17" ry="9" fill="' + sc + '" stroke="' + scD + '" stroke-width="1.5"/>';
            if (estado.pes.includes('tenis')) {
                svg += '<path d="M' + (cx-30) + ' 402 L' + (cx-2) + ' 402" stroke="' + scD + '" stroke-width="1"/>';
                svg += '<path d="M' + (cx+2) + ' 402 L' + (cx+30) + ' 402" stroke="' + scD + '" stroke-width="1"/>';
            }
            if (estado.pes === 'sandalia') {
                svg += '<path d="M' + (cx-22) + ' 394 L' + (cx-22) + ' 402 M' + (cx-16) + ' 392 L' + (cx-16) + ' 402 M' + (cx-10) + ' 394 L' + (cx-10) + ' 402" stroke="' + scD + '" stroke-width="1.5"/>';
                svg += '<path d="M' + (cx+10) + ' 394 L' + (cx+10) + ' 402 M' + (cx+16) + ' 392 L' + (cx+16) + ' 402 M' + (cx+22) + ' 394 L' + (cx+22) + ' 402" stroke="' + scD + '" stroke-width="1.5"/>';
            }
        }
    }

    svg += '</g>'; // end doll-body

    // ===== HEAD (sway) =====
    svg += '<g class="doll-head">';

    // Hair back layer
    if (estilo !== 'careca' && ['longo_liso','longo_ondas','rabo_cavalo','tranca'].includes(estilo)) {
        svg += '<path d="M' + (cx-48) + ' 95 Q' + (cx-55) + ' 60 ' + cx + ' 48 Q' + (cx+55) + ' 60 ' + (cx+48) + ' 95 L' + (cx+48) + ' 180 Q' + (cx+45) + ' 185 ' + (cx+38) + ' 182 L' + (cx+38) + ' 120 L' + (cx-38) + ' 120 L' + (cx-38) + ' 182 Q' + (cx-45) + ' 185 ' + (cx-48) + ' 180 Z" fill="url(#hairG)"/>';
    }

    // Face
    svg += '<path d="M' + (cx-46) + ' 95 Q' + (cx-48) + ' 58 ' + cx + ' 54 Q' + (cx+48) + ' 58 ' + (cx+46) + ' 95 Q' + (cx+44) + ' 132 ' + cx + ' 146 Q' + (cx-44) + ' 132 ' + (cx-46) + ' 95 Z" fill="url(#skinG)" stroke="#e0a999" stroke-width="2"/>';
    svg += '<path d="M' + (cx-25) + ' 135 Q' + cx + ' 148 ' + (cx+25) + ' 135" fill="none" stroke="' + shadeColor('#ffccbc', -12) + '" stroke-width="2" opacity="0.3"/>';
    // Ears
    svg += '<ellipse cx="' + (cx-47) + '" cy="105" rx="6" ry="9" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<ellipse cx="' + (cx-47) + '" cy="106" rx="3" ry="5" fill="none" stroke="#e0a999" stroke-width="1" opacity="0.5"/>';
    svg += '<ellipse cx="' + (cx+47) + '" cy="105" rx="6" ry="9" fill="url(#skinG2)" stroke="#e0a999" stroke-width="1.5"/>';
    svg += '<ellipse cx="' + (cx+47) + '" cy="106" rx="3" ry="5" fill="none" stroke="#e0a999" stroke-width="1" opacity="0.5"/>';
    // Cheeks
    svg += '<circle cx="' + (cx-28) + '" cy="115" r="12" fill="url(#cheekG)"/>';
    svg += '<circle cx="' + (cx+28) + '" cy="115" r="12" fill="url(#cheekG)"/>';

    // Eyes - expression based
    if (expressao === 'happy') {
        svg += '<path d="M' + (cx-27) + ' 103 Q' + (cx-18) + ' 92 ' + (cx-9) + ' 103" stroke="#4a90d9" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+9) + ' 103 Q' + (cx+18) + ' 92 ' + (cx+27) + ' 103" stroke="#4a90d9" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
        svg += '<circle cx="' + (cx-12) + '" cy="100" r="2" fill="#fff" opacity="0.8"/>';
        svg += '<circle cx="' + (cx+24) + '" cy="100" r="2" fill="#fff" opacity="0.8"/>';
    } else if (expressao === 'sad') {
        svg += '<ellipse cx="' + (cx-18) + '" cy="104" rx="10" ry="9" fill="#fff" stroke="#e0a999" stroke-width="1"/>';
        svg += '<ellipse cx="' + (cx+18) + '" cy="104" rx="10" ry="9" fill="#fff" stroke="#e0a999" stroke-width="1"/>';
        svg += '<circle cx="' + (cx-17) + '" cy="106" r="6" fill="#4a90d9"/>';
        svg += '<circle cx="' + (cx+19) + '" cy="106" r="6" fill="#4a90d9"/>';
        svg += '<circle cx="' + (cx-17) + '" cy="106" r="3.5" fill="#1a237e"/>';
        svg += '<circle cx="' + (cx+19) + '" cy="106" r="3.5" fill="#1a237e"/>';
        svg += '<path d="M' + (cx-24) + ' 112 Q' + (cx-24) + ' 120 ' + (cx-21) + ' 122 Q' + (cx-18) + ' 120 ' + (cx-18) + ' 112 Z" fill="#42a5f5" opacity="0.6"/>';
    } else {
        svg += '<ellipse cx="' + (cx-18) + '" cy="100" rx="10" ry="12" fill="#fff" stroke="#e0a999" stroke-width="1"/>';
        svg += '<ellipse cx="' + (cx+18) + '" cy="100" rx="10" ry="12" fill="#fff" stroke="#e0a999" stroke-width="1"/>';
        svg += '<circle cx="' + (cx-17) + '" cy="102" r="7" fill="#4a90d9"/>';
        svg += '<circle cx="' + (cx+19) + '" cy="102" r="7" fill="#4a90d9"/>';
        svg += '<circle cx="' + (cx-17) + '" cy="102" r="4" fill="#1a237e"/>';
        svg += '<circle cx="' + (cx+19) + '" cy="102" r="4" fill="#1a237e"/>';
        svg += '<circle cx="' + (cx-15) + '" cy="99" r="2.5" fill="#fff"/>';
        svg += '<circle cx="' + (cx+21) + '" cy="99" r="2.5" fill="#fff"/>';
    }
    // Eyebrows - expression based
    if (expressao === 'happy') {
        svg += '<path d="M' + (cx-27) + ' 79 Q' + (cx-18) + ' 74 ' + (cx-9) + ' 79" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+9) + ' 79 Q' + (cx+18) + ' 74 ' + (cx+27) + ' 79" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    } else if (expressao === 'sad') {
        svg += '<path d="M' + (cx-27) + ' 87 L' + (cx-12) + ' 82" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+12) + ' 82 L' + (cx+27) + ' 87" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    } else {
        svg += '<path d="M' + (cx-26) + ' 84 Q' + (cx-18) + ' 81 ' + (cx-10) + ' 84" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+10) + ' 84 Q' + (cx+18) + ' 81 ' + (cx+26) + ' 84" stroke="' + cc + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
    }
    // Eyelashes (girl)
    if (isGirl) {
        svg += '<path d="M' + (cx-26) + ' 92 Q' + (cx-28) + ' 88 ' + (cx-29) + ' 85" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx-22) + ' 90 Q' + (cx-22) + ' 86 ' + (cx-22) + ' 83" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+26) + ' 92 Q' + (cx+28) + ' 88 ' + (cx+29) + ' 85" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+22) + ' 90 Q' + (cx+22) + ' 86 ' + (cx+22) + ' 83" stroke="#333" stroke-width="1.5" fill="none" stroke-linecap="round"/>';
    }
    // Eyelids (blink)
    svg += '<rect class="eyelid" x="' + (cx-29) + '" y="88" width="22" height="24" fill="url(#skinG)" rx="11" opacity="0"/>';
    svg += '<rect class="eyelid" x="' + (cx+7) + '" y="88" width="22" height="24" fill="url(#skinG)" rx="11" opacity="0"/>';

    // Nose
    svg += '<path d="M' + (cx-3) + ' 110 Q' + cx + ' 118 ' + (cx+3) + ' 110" fill="none" stroke="#e0a999" stroke-width="1.5" stroke-linecap="round"/>';
    svg += '<circle cx="' + cx + '" cy="116" r="1.5" fill="' + shadeColor('#ffccbc', -8) + '" opacity="0.4"/>';

    // Mouth - expression based
    if (expressao === 'happy') {
        svg += '<path d="M' + (cx-20) + ' 125 Q' + cx + ' 148 ' + (cx+20) + ' 125" fill="#e91e63" stroke="#c2185b" stroke-width="2" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx-16) + ' 128 Q' + cx + ' 144 ' + (cx+16) + ' 128" fill="#f48fb1" opacity="0.5"/>';
        svg += '<path d="M' + (cx-24) + ' 123 Q' + (cx-21) + ' 120 ' + (cx-18) + ' 124" fill="none" stroke="#c2185b" stroke-width="1" opacity="0.4"/>';
        svg += '<path d="M' + (cx+18) + ' 124 Q' + (cx+21) + ' 120 ' + (cx+24) + ' 123" fill="none" stroke="#c2185b" stroke-width="1" opacity="0.4"/>';
        svg += '<path d="M' + (cx-14) + ' 138 Q' + cx + ' 142 ' + (cx+14) + ' 138" fill="none" stroke="' + shadeColor('#e91e63', -15) + '" stroke-width="0.8" opacity="0.3"/>';
    } else if (expressao === 'sad') {
        svg += '<path d="M' + (cx-14) + ' 136 Q' + cx + ' 126 ' + (cx+14) + ' 136" fill="none" stroke="#c2185b" stroke-width="2.5" stroke-linecap="round"/>';
    } else {
        svg += '<path d="M' + (cx-12) + ' 128 Q' + cx + ' 138 ' + (cx+12) + ' 128" fill="#e91e63" stroke="#c2185b" stroke-width="1.5" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx-10) + ' 129 Q' + cx + ' 135 ' + (cx+10) + ' 129" fill="#f48fb1" opacity="0.5"/>';
        svg += '<path d="M' + (cx-13) + ' 128 Q' + (cx-8) + ' 126 ' + cx + ' 127 Q' + (cx+8) + ' 126 ' + (cx+13) + ' 128" fill="none" stroke="#c2185b" stroke-width="1" opacity="0.5"/>';
        svg += '<path d="M' + (cx-10) + ' 137 Q' + cx + ' 140 ' + (cx+10) + ' 137" fill="none" stroke="' + shadeColor('#e91e63', -15) + '" stroke-width="0.8" opacity="0.3"/>';
    }

    // === HAIR (front) ===
    // A franja termina acima das sobrancelhas: os olhos ficam sempre à mostra.
    if (estilo !== 'careca') {
        const capa = '<path d="M' + (cx-50) + ' 102 Q' + (cx-56) + ' 52 ' + cx + ' 44 Q' + (cx+56) + ' 52 ' + (cx+50) + ' 102 L' + (cx+45) + ' 102 Q' + (cx+44) + ' 80 ' + (cx+34) + ' 73 Q' + (cx+18) + ' 79 ' + (cx+6) + ' 74 Q' + (cx-8) + ' 80 ' + (cx-20) + ' 74 Q' + (cx-32) + ' 79 ' + (cx-36) + ' 73 Q' + (cx-44) + ' 80 ' + (cx-45) + ' 102 Z" fill="url(#hairG)"/>';
        if (estilo === 'curto' && !isGirl) {
            svg += '<path d="M' + (cx-48) + ' 96 Q' + (cx-53) + ' 52 ' + cx + ' 46 Q' + (cx+53) + ' 52 ' + (cx+48) + ' 96 L' + (cx+44) + ' 96 Q' + (cx+42) + ' 76 ' + (cx+30) + ' 70 Q' + (cx+12) + ' 76 ' + (cx-2) + ' 70 Q' + (cx-16) + ' 76 ' + (cx-30) + ' 70 Q' + (cx-42) + ' 76 ' + (cx-44) + ' 96 Z" fill="url(#hairG)"/>';
        } else {
            svg += capa;
        }
        if (estilo === 'curto' && isGirl) {
            svg += '<path d="M' + (cx-50) + ' 96 Q' + (cx-56) + ' 112 ' + (cx-44) + ' 120 L' + (cx-44) + ' 100 Z M' + (cx+50) + ' 96 Q' + (cx+56) + ' 112 ' + (cx+44) + ' 120 L' + (cx+44) + ' 100 Z" fill="url(#hairG)"/>';
        } else if (estilo === 'longo_ondas') {
            svg += '<path d="M' + (cx-48) + ' 130 Q' + (cx-52) + ' 145 ' + (cx-46) + ' 160 Q' + (cx-52) + ' 170 ' + (cx-44) + ' 178" fill="none" stroke="url(#hairG)" stroke-width="8" stroke-linecap="round"/>';
            svg += '<path d="M' + (cx+48) + ' 130 Q' + (cx+52) + ' 145 ' + (cx+46) + ' 160 Q' + (cx+52) + ' 170 ' + (cx+44) + ' 178" fill="none" stroke="url(#hairG)" stroke-width="8" stroke-linecap="round"/>';
        } else if (estilo === 'rabo_cavalo') {
            svg += '<path d="M' + (cx+45) + ' 70 Q' + (cx+74) + ' 95 ' + (cx+66) + ' 160 Q' + (cx+60) + ' 172 ' + (cx+52) + ' 166 Q' + (cx+58) + ' 120 ' + (cx+42) + ' 88 Z" fill="url(#hairG)"/>';
            svg += '<circle cx="' + (cx+48) + '" cy="76" r="5" fill="#ec407a"/>';
        } else if (estilo === 'tranca') {
            for (let y = 104; y <= 176; y += 12) {
                svg += '<ellipse cx="' + (cx + 50 + ((y / 12) % 2 ? 2 : -2)) + '" cy="' + y + '" rx="8" ry="8" fill="url(#hairG)" stroke="' + shadeColor(cc, -30) + '" stroke-width="1"/>';
            }
            svg += '<circle cx="' + (cx+50) + '" cy="186" r="5" fill="#ec407a"/>';
        } else if (estilo === 'cocar') {
            svg += '<circle cx="' + cx + '" cy="42" r="20" fill="url(#hairG)"/>';
            svg += '<path d="M' + (cx-16) + ' 54 Q' + cx + ' 60 ' + (cx+16) + ' 54" fill="none" stroke="#ec407a" stroke-width="4" stroke-linecap="round"/>';
        } else if (estilo === 'cacheado') {
            for (let ang = 190; ang <= 350; ang += 20) {
                const r = ang * Math.PI / 180;
                svg += '<circle cx="' + (cx + Math.cos(r) * 48).toFixed(1) + '" cy="' + (92 + Math.sin(r) * 46).toFixed(1) + '" r="13" fill="url(#hairG)"/>';
            }
            [[-52, 108], [52, 108], [-50, 128], [50, 128]].forEach(function (c) {
                svg += '<circle cx="' + (cx + c[0]) + '" cy="' + c[1] + '" r="11" fill="url(#hairG)"/>';
            });
        }
    }
    // Hair shine
    if (estilo !== 'careca') {
        svg += '<path d="M' + (cx-30) + ' 62 Q' + (cx-15) + ' 54 ' + cx + ' 52" fill="none" stroke="#fff" stroke-width="3" opacity="0.2" stroke-linecap="round"/>';
    }

    // === HEAD WEAR ===
    if (estado.cabeca && estado.cabeca !== 'nenhum') {
        if (estado.cabeca === 'coroa') {
            svg += '<path d="M' + (cx-35) + ' 60 L' + (cx-30) + ' 38 L' + (cx-22) + ' 55 L' + cx + ' 33 L' + (cx+22) + ' 55 L' + (cx+30) + ' 38 L' + (cx+35) + ' 60 Z" fill="#ffd700" stroke="#f57f17" stroke-width="2"/>';
            svg += '<rect x="' + (cx-35) + '" y="58" width="70" height="7" rx="3" fill="#ffd700" stroke="#f57f17" stroke-width="1.5"/>';
            svg += '<circle cx="' + cx + '" cy="42" r="3.5" fill="#e91e63"/>';
            svg += '<circle cx="' + (cx-22) + '" cy="52" r="2.5" fill="#42a5f5"/>';
            svg += '<circle cx="' + (cx+22) + '" cy="52" r="2.5" fill="#66bb6a"/>';
        } else if (estado.cabeca === 'laco') {
            svg += '<path d="M' + (cx-25) + ' 60 Q' + (cx-35) + ' 50 ' + (cx-30) + ' 43 Q' + (cx-20) + ' 40 ' + (cx-15) + ' 53 Z" fill="#ec407a" stroke="#c2185b" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx+25) + ' 60 Q' + (cx+35) + ' 50 ' + (cx+30) + ' 43 Q' + (cx+20) + ' 40 ' + (cx+15) + ' 53 Z" fill="#ec407a" stroke="#c2185b" stroke-width="1.5"/>';
            svg += '<circle cx="' + cx + '" cy="55" r="7" fill="#ec407a" stroke="#c2185b" stroke-width="1.5"/>';
        } else if (estado.cabeca === 'flores') {
            svg += '<circle cx="' + (cx-35) + '" cy="63" r="8" fill="#f48fb1"/><circle cx="' + (cx-35) + '" cy="63" r="3.5" fill="#fff176"/>';
            svg += '<circle cx="' + cx + '" cy="57" r="8" fill="#ce93d8"/><circle cx="' + cx + '" cy="57" r="3.5" fill="#fff176"/>';
            svg += '<circle cx="' + (cx+35) + '" cy="63" r="8" fill="#81c784"/><circle cx="' + (cx+35) + '" cy="63" r="3.5" fill="#fff176"/>';
        } else if (estado.cabeca === 'boina') {
            svg += '<ellipse cx="' + cx + '" cy="60" rx="38" ry="16" fill="#5c6bc0" stroke="#283593" stroke-width="2"/>';
            svg += '<circle cx="' + cx + '" cy="52" r="6" fill="#3f51b5"/>';
        } else if (estado.cabeca === 'bone') {
            svg += '<path d="M' + (cx-45) + ' 65 Q' + (cx-45) + ' 48 ' + cx + ' 45 Q' + (cx+45) + ' 48 ' + (cx+45) + ' 65 L' + (cx+45) + ' 70 L' + (cx-45) + ' 70 Z" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/>';
            svg += '<path d="M' + (cx+45) + ' 65 Q' + (cx+60) + ' 67 ' + (cx+60) + ' 73 L' + (cx+45) + ' 73 Z" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/>';
            svg += '<path d="M' + (cx-40) + ' 52 L' + (cx+40) + ' 52" stroke="#1565c0" stroke-width="1" opacity="0.4"/>';
        } else if (estado.cabeca === 'cowboy') {
            svg += '<ellipse cx="' + cx + '" cy="63" rx="55" ry="9" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/>';
            svg += '<path d="M' + (cx-25) + ' 63 Q' + (cx-25) + ' 38 ' + cx + ' 36 Q' + (cx+25) + ' 38 ' + (cx+25) + ' 63 Z" fill="#8d6e63" stroke="#5d4037" stroke-width="2"/>';
            svg += '<rect x="' + (cx-25) + '" y="58" width="50" height="5" rx="2" fill="#6d4c41"/>';
        } else if (estado.cabeca === 'pirata') {
            svg += '<path d="M' + (cx-45) + ' 65 Q' + (cx-45) + ' 43 ' + cx + ' 41 Q' + (cx+45) + ' 43 ' + (cx+45) + ' 65 L' + (cx+45) + ' 70 L' + (cx-45) + ' 70 Z" fill="#212121" stroke="#000" stroke-width="2"/>';
            svg += '<circle cx="' + cx + '" cy="54" r="9" fill="#fff"/>';
            svg += '<circle cx="' + cx + '" cy="54" r="5" fill="#212121"/>';
        } else if (estado.cabeca === 'gorro') {
            svg += '<path d="M' + (cx-40) + ' 65 Q' + (cx-40) + ' 35 ' + cx + ' 33 Q' + (cx+40) + ' 35 ' + (cx+40) + ' 65 Z" fill="#e53935" stroke="#c62828" stroke-width="2"/>';
            svg += '<circle cx="' + cx + '" cy="35" r="6" fill="#fff"/>';
            svg += '<rect x="' + (cx-42) + '" y="62" width="84" height="8" rx="4" fill="#fff" opacity="0.8"/>';
            svg += '<path d="M' + (cx-30) + ' 45 L' + (cx-25) + ' 40 L' + (cx-20) + ' 45" stroke="#c62828" stroke-width="1" opacity="0.3"/>';
        } else if (estado.cabeca === 'orelhas') {
            svg += '<path d="M' + (cx-40) + ' 70 L' + (cx-45) + ' 45 L' + (cx-30) + ' 55 Z" fill="url(#hairG)"/>';
            svg += '<path d="M' + (cx+40) + ' 70 L' + (cx+45) + ' 45 L' + (cx+30) + ' 55 Z" fill="url(#hairG)"/>';
            svg += '<path d="M' + (cx-38) + ' 65 L' + (cx-40) + ' 52 L' + (cx-33) + ' 58 Z" fill="#f48fb1"/>';
            svg += '<path d="M' + (cx+38) + ' 65 L' + (cx+40) + ' 52 L' + (cx+33) + ' 58 Z" fill="#f48fb1"/>';
        }
    }

    // Barba do Papai
    if (p.barba) {
        svg += '<path d="M' + (cx-40) + ' 112 Q' + (cx-38) + ' 150 ' + cx + ' 156 Q' + (cx+38) + ' 150 ' + (cx+40) + ' 112 Q' + (cx+32) + ' 138 ' + (cx+18) + ' 145 Q' + cx + ' 151 ' + (cx-18) + ' 145 Q' + (cx-32) + ' 138 ' + (cx-40) + ' 112 Z" fill="url(#hairG)" opacity="0.95"/>';
        svg += '<path d="M' + (cx-16) + ' 122 Q' + cx + ' 116 ' + (cx+16) + ' 122" fill="none" stroke="url(#hairG)" stroke-width="5" stroke-linecap="round"/>';
    }
    // Brincos da Mamãe
    if (p.id === 'mamae') {
        svg += '<circle cx="' + (cx-47) + '" cy="118" r="4" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/>';
        svg += '<circle cx="' + (cx+47) + '" cy="118" r="4" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/>';
    }
    svg += '</g>'; // end doll-head

    // === ACESSORIOS ===
    if (estado.acessorios && estado.acessorios !== 'nada') {
        if (estado.acessorios === 'relogio') {
            svg += '<circle cx="' + (cx-55) + '" cy="230" r="8" fill="#333" stroke="#ffd700" stroke-width="2"/>';
            svg += '<circle cx="' + (cx-55) + '" cy="230" r="4" fill="#fff"/>';
            svg += '<line x1="' + (cx-55) + '" y1="230" x2="' + (cx-55) + '" y2="226" stroke="#333" stroke-width="1"/>';
            svg += '<line x1="' + (cx-55) + '" y1="230" x2="' + (cx-52) + '" y2="230" stroke="#333" stroke-width="1"/>';
        } else if (estado.acessorios === 'pulseira') {
            svg += '<rect x="' + (cx+48) + '" y="225" width="14" height="6" rx="3" fill="#ffd700" stroke="#f57f17" stroke-width="1"/>';
            svg += '<circle cx="' + (cx+55) + '" cy="228" r="2" fill="#e91e63"/>';
        } else if (estado.acessorios === 'cachecol') {
            svg += '<path d="M' + (cx-50) + ' 195 Q' + cx + ' 205 ' + (cx+50) + ' 195 L' + (cx+50) + ' 215 Q' + cx + ' 225 ' + (cx-50) + ' 215 Z" fill="#e53935" stroke="#c62828" stroke-width="2"/>';
            svg += '<path d="M' + (cx+40) + ' 210 L' + (cx+50) + ' 240 L' + (cx+35) + ' 235 Z" fill="#e53935" stroke="#c62828" stroke-width="1.5"/>';
            svg += '<path d="M' + (cx-45) + ' 200 L' + (cx+45) + ' 200" stroke="#fff" stroke-width="1" opacity="0.3"/>';
        } else if (estado.acessorios === 'luvas') {
            svg += '<rect x="' + (cx-65) + '" y="240" width="18" height="25" rx="6" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/>';
            svg += '<rect x="' + (cx+47) + '" y="240" width="18" height="25" rx="6" fill="#42a5f5" stroke="#1565c0" stroke-width="2"/>';
        } else if (estado.acessorios === 'touca') {
            svg += '<ellipse cx="' + cx + '" cy="58" rx="40" ry="18" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/>';
            svg += '<circle cx="' + cx + '" cy="48" r="6" fill="#fff"/>';
        } else if (estado.acessorios === 'oculos') {
            svg += '<circle cx="' + (cx-18) + '" cy="105" r="12" fill="rgba(33,33,33,0.2)" stroke="#333" stroke-width="3"/>';
            svg += '<circle cx="' + (cx+18) + '" cy="105" r="12" fill="rgba(33,33,33,0.2)" stroke="#333" stroke-width="3"/>';
            svg += '<path d="M' + (cx-6) + ' 105 L' + (cx+6) + ' 105" stroke="#333" stroke-width="3"/>';
        } else if (estado.acessorios === 'mochila') {
            svg += '<rect x="' + (cx-70) + '" y="210" width="25" height="40" rx="8" fill="#66bb6a" stroke="#2e7d32" stroke-width="2"/>';
            svg += '<rect x="' + (cx-68) + '" y="220" width="21" height="12" rx="4" fill="#fff" opacity="0.4"/>';
            svg += '<path d="M' + (cx-65) + ' 210 Q' + (cx-60) + ' 200 ' + (cx-50) + ' 205" fill="none" stroke="#2e7d32" stroke-width="2"/>';
        } else if (estado.acessorios === 'cinto') {
            svg += '<rect x="' + (cx-40) + '" y="262" width="80" height="8" fill="#5d4037" stroke="#3e2723" stroke-width="1"/>';
            svg += '<rect x="' + (cx-6) + '" y="262" width="12" height="8" fill="#ffd700"/>';
        } else if (estado.acessorios === 'cola') {
            svg += '<path d="M' + (cx-22) + ' 172 Q' + cx + ' 200 ' + (cx+22) + ' 172" fill="none" stroke="#ffd54f" stroke-width="2"/>';
            [[-18, 180], [-10, 188], [10, 188], [18, 180]].forEach(function (c) { svg += '<circle cx="' + (cx + c[0]) + '" cy="' + c[1] + '" r="3" fill="#f48fb1"/>'; });
            svg += '<path d="M' + cx + ' 191 L' + (cx+6) + ' 198 L' + cx + ' 207 L' + (cx-6) + ' 198 Z" fill="#e91e63" stroke="#ad1457" stroke-width="1"/>';
        }
    }


    // === Detalhes das roupas novas (por cima da peça base) ===
    if (estado.tronco === 'pijama') {
        [[cx-22, 200], [cx+18, 215], [cx-10, 240], [cx+24, 252], [cx-26, 260]].forEach(function (s) {
            svg += '<path d="M' + s[0] + ' ' + (s[1]-6) + ' L' + (s[0]+2) + ' ' + (s[1]-1) + ' L' + (s[0]+7) + ' ' + (s[1]-1) + ' L' + (s[0]+3) + ' ' + (s[1]+2) + ' L' + (s[0]+5) + ' ' + (s[1]+7) + ' L' + s[0] + ' ' + (s[1]+4) + ' L' + (s[0]-5) + ' ' + (s[1]+7) + ' L' + (s[0]-3) + ' ' + (s[1]+2) + ' L' + (s[0]-7) + ' ' + (s[1]-1) + ' L' + (s[0]-2) + ' ' + (s[1]-1) + ' Z" fill="#fff59d"/>';
        });
    }
    if (estado.tronco === 'camisa') {
        svg += '<path d="M' + (cx-20) + ' 172 L' + cx + ' 192 L' + (cx-6) + ' 172 Z M' + (cx+20) + ' 172 L' + cx + ' 192 L' + (cx+6) + ' 172 Z" fill="#fff" stroke="#90a4ae" stroke-width="1.5"/>';
        [205, 225, 245].forEach(function (y) { svg += '<circle cx="' + cx + '" cy="' + y + '" r="2.2" fill="#90a4ae"/>'; });
        svg += '<line x1="' + cx + '" y1="192" x2="' + cx + '" y2="270" stroke="#b0bec5" stroke-width="1"/>';
    }
    if (estado.tronco === 'capa_chuva') {
        [200, 222, 244].forEach(function (y) { svg += '<rect x="' + (cx-4) + '" y="' + y + '" width="8" height="5" rx="2" fill="#ef6c00"/>'; });
        svg += '<path d="M' + (cx-34) + ' 190 Q' + (cx-30) + ' 230 ' + (cx-34) + ' 265" fill="none" stroke="#fff" stroke-width="3" opacity="0.5" stroke-linecap="round"/>';
    }
    if (estado.pernas === 'calca_pijama' && estado.tronco !== 'vestido') {
        [[cx-22, 310], [cx+20, 330], [cx-20, 360], [cx+22, 375]].forEach(function (s) {
            svg += '<circle cx="' + s[0] + '" cy="' + s[1] + '" r="3" fill="#fff59d"/>';
        });
    }
    if (estado.pes === 'pantufa') {
        svg += '<circle cx="' + (cx-24) + '" cy="396" r="6" fill="#fff" stroke="#f8bbd0" stroke-width="1.5"/>';
        svg += '<circle cx="' + (cx+24) + '" cy="396" r="6" fill="#fff" stroke="#f8bbd0" stroke-width="1.5"/>';
        svg += '<circle cx="' + (cx-27) + '" cy="391" r="2.5" fill="#f48fb1"/><circle cx="' + (cx-21) + '" cy="391" r="2.5" fill="#f48fb1"/>';
        svg += '<circle cx="' + (cx+21) + '" cy="391" r="2.5" fill="#f48fb1"/><circle cx="' + (cx+27) + '" cy="391" r="2.5" fill="#f48fb1"/>';
    }
    if (estado.acessorios === 'guarda_chuva') {
        svg += '<path d="M' + (cx+50) + ' 280 L' + (cx+66) + ' 150" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+50) + ' 280 Q' + (cx+44) + ' 292 ' + (cx+38) + ' 284" fill="none" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>';
        svg += '<path d="M' + (cx+18) + ' 158 Q' + (cx+60) + ' 108 ' + (cx+108) + ' 152 Q' + (cx+96) + ' 146 ' + (cx+86) + ' 156 Q' + (cx+74) + ' 146 ' + (cx+62) + ' 154 Q' + (cx+50) + ' 144 ' + (cx+40) + ' 154 Q' + (cx+30) + ' 146 ' + (cx+18) + ' 158 Z" fill="#e53935" stroke="#b71c1c" stroke-width="2"/>';
        svg += '<path d="M' + (cx+40) + ' 154 Q' + (cx+52) + ' 120 ' + (cx+63) + ' 128 M' + (cx+86) + ' 156 Q' + (cx+76) + ' 120 ' + (cx+63) + ' 128" fill="none" stroke="#ffcdd2" stroke-width="1.5"/>';
    }
    if (estado.acessorios === 'ursinho') {
        const ux = cx - 56, uy = 282;
        svg += '<circle cx="' + (ux-9) + '" cy="' + (uy-18) + '" r="5" fill="#a1887f" stroke="#6d4c41" stroke-width="1"/>';
        svg += '<circle cx="' + (ux+9) + '" cy="' + (uy-18) + '" r="5" fill="#a1887f" stroke="#6d4c41" stroke-width="1"/>';
        svg += '<ellipse cx="' + ux + '" cy="' + (uy+10) + '" rx="13" ry="15" fill="#a1887f" stroke="#6d4c41" stroke-width="1.5"/>';
        svg += '<circle cx="' + ux + '" cy="' + (uy-10) + '" r="11" fill="#a1887f" stroke="#6d4c41" stroke-width="1.5"/>';
        svg += '<circle cx="' + (ux-4) + '" cy="' + (uy-12) + '" r="1.6" fill="#3e2723"/><circle cx="' + (ux+4) + '" cy="' + (uy-12) + '" r="1.6" fill="#3e2723"/>';
        svg += '<ellipse cx="' + ux + '" cy="' + (uy-6) + '" rx="4" ry="3" fill="#d7ccc8"/><circle cx="' + ux + '" cy="' + (uy-7) + '" r="1.4" fill="#3e2723"/>';
        svg += '<ellipse cx="' + ux + '" cy="' + (uy+12) + '" rx="7" ry="8" fill="#d7ccc8"/>';
    }
    if (estado.acessorios === 'biblia') {
        svg += '<rect x="' + (cx-70) + '" y="256" width="26" height="34" rx="3" fill="#4e342e" stroke="#3e2723" stroke-width="1.5"/>';
        svg += '<rect x="' + (cx-46) + '" y="258" width="3" height="30" fill="#fff8e1"/>';
        svg += '<path d="M' + (cx-57) + ' 263 L' + (cx-57) + ' 283 M' + (cx-63) + ' 270 L' + (cx-51) + ' 270" stroke="#ffd54f" stroke-width="3" stroke-linecap="round"/>';
    }

    // Cor da pele escolhida
    const pele = acharPele(ap.pele);
    svg = svg.replace(/#ffe5d9/g, pele.claro).replace(/#ffccbc/g, pele.base)
             .replace(/#fff0e8/g, pele.clarinho).replace(/#e0a999/g, pele.linha);
    // Ids únicos: vários bonecos na mesma tela (guarda-roupa, cabelos) não misturam as cores
    const uid = 'b' + (++contadorSvg) + '_';
    svg = svg.replace(/(skinG2|skinG|cheekG|hairG)/g, uid + '$1');
    // Tamanho: adulto, criança ou bebê (os pés ficam sempre no mesmo chão)
    const esc = ESCALA_TAMANHO[p.tamanho] || 1;
    return '<g transform="translate(110 412) scale(' + esc + ') translate(-110 -412)">' + svg + '</g>';
}

/* ====== ESTADO DO JOGO ====== */
const $ = (id) => document.getElementById(id);
const dollSvg = $('doll');
const dollWrapper = $('doll-wrapper');
const cenaDeco = $('cena-deco');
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

function limparEspera() { if (timeoutPendente) { clearTimeout(timeoutPendente); timeoutPendente = null; } }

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

// Recorte só da cabeça (acompanha o tamanho: adulto, criança ou bebê)
function viewBoxCabeca(p) {
    const e = ESCALA_TAMANHO[p.tamanho] || 1;
    return (110 - 76 * e).toFixed(1) + ' ' + (412 - 394 * e).toFixed(1) + ' ' + (152 * e).toFixed(1) + ' ' + (152 * e).toFixed(1);
}

function svgBoneco(cfg, viewBox) {
    return '<svg viewBox="' + (viewBox || '0 0 220 460') + '" xmlns="http://www.w3.org/2000/svg">' + montarSvgBoneco(cfg) + '</svg>';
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
    $('look-doll').innerHTML = svgBoneco({ p: personagem, ap: aparencia, estado: {}, expressao: 'happy' });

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
    celebration.hidden = true;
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
    som('playPop');
    mostrarTela('dress-screen');
    aplicarCena(oc ? oc.cena : 'quarto');
    renderEtapa();
    renderBoneco();
    ajustarAltura();
    requestAnimationFrame(ajustarAltura);
    falar(oc ? oc.descricao : 'Vista do seu jeito!');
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
            dot.onclick = () => { if (bloquearClick) return; etapaAtual = i; som('playClick'); renderEtapa(); falar(ETAPAS[i].hint); };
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
    if (bloquearClick) return;
    bloquearClick = true;
    limparEspera();
    animarVoo(btnEl);
    document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
    btnEl.classList.add('active');
    estado[etapaId] = opcao.id;

    if (modoLivre) {
        expressao = 'happy';
        setTimeout(() => { renderBoneco(); girar(); criarSparkle(); }, 380);
        som('playMagic');
        falar(FRASES_LIVRE[Math.floor(Math.random() * FRASES_LIVRE.length)]);
        timeoutPendente = setTimeout(avancar, 1300);
    } else if (certa) {
        expressao = 'happy';
        setTimeout(() => { renderBoneco(); girar(); criarSparkle(); criarSparkle(); }, 380);
        som('playSuccess');
        falar('Muito bem! ' + opcao.nome + '!');
        falar(opcao.fala);
        document.querySelectorAll('.hint-pulse').forEach(b => b.classList.remove('hint-pulse'));
        timeoutPendente = setTimeout(avancar, 1900);
    } else {
        // Errar sem tristeza: o boneco experimenta, pensa e a voz explica com carinho
        expressao = 'think';
        setTimeout(renderBoneco, 380);
        if (typeof registrarResposta === 'function') registrarResposta(false);
        som('playPop');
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
        }, 1700);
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
}

function renderBoneco() {
    dollSvg.innerHTML = montarSvgBoneco({ p: personagem, ap: aparencia, estado: estado, expressao: expressao });
    dollWrapper.classList.remove('expr-happy', 'expr-think', 'expr-neutral');
    dollWrapper.classList.add('expr-' + expressao);
}

/* ====== ANIMAÇÕES ====== */
// A peça sai do botão e voa até o boneco
function animarVoo(btn) {
    const icone = btn && btn.querySelector('svg');
    if (!icone) return;
    const de = icone.getBoundingClientRect();
    const para = dollWrapper.getBoundingClientRect();
    const voo = document.createElement('div');
    voo.className = 'peca-voando';
    voo.style.left = de.left + 'px';
    voo.style.top = de.top + 'px';
    voo.style.width = de.width + 'px';
    voo.style.height = de.height + 'px';
    voo.appendChild(icone.cloneNode(true));
    document.body.appendChild(voo);
    const dx = para.left + para.width / 2 - (de.left + de.width / 2);
    const dy = para.top + para.height / 2 - (de.top + de.height / 2);
    requestAnimationFrame(() => requestAnimationFrame(() => {
        voo.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.7) rotate(20deg)';
        voo.style.opacity = '0';
    }));
    setTimeout(() => voo.remove(), 520);
}

function girar() {
    dollWrapper.classList.remove('giro');
    void dollWrapper.offsetWidth;
    dollWrapper.classList.add('giro');
}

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

/* ====== CENÁRIOS VIVOS ====== */
// [emoji, quantidade, animação]
const DECO = {
    quarto: [['🧸', 1, 'parado canto'], ['⭐', 3, 'pisca']],
    jardim: [['🌸', 4, 'chao'], ['🦋', 2, 'voa']],
    praia:  [['☀️', 1, 'sol'], ['🌊', 4, 'onda'], ['🐚', 1, 'chao']],
    neve:   [['❄️', 10, 'cai']],
    chuva:  [['💧', 12, 'cai rapido'], ['☁️', 2, 'nuvem']],
    festa:  [['🎈', 5, 'sobe'], ['🎉', 2, 'pisca']],
    noite:  [['🌙', 1, 'lua'], ['⭐', 6, 'pisca']],
    igreja: [['🕊️', 1, 'voa'], ['✨', 4, 'pisca'], ['🌷', 3, 'chao']],
    palco:  [['✨', 5, 'pisca'], ['🎵', 2, 'sobe']],
};

function aplicarCena(cena) {
    cenaAtual = CENAS[cena] ? cena : 'quarto';
    dollWrapper.className = 'doll-wrapper cena-' + cenaAtual + ' expr-' + expressao;
    let html = '';
    (DECO[cenaAtual] || []).forEach(([emoji, qtd, anim]) => {
        for (let i = 0; i < qtd; i++) {
            const esq = qtd === 1 ? '' : 'left:' + Math.round(4 + (i + Math.random() * 0.6) * (88 / qtd)) + '%;';
            const atraso = 'animation-delay:' + (Math.random() * 3).toFixed(2) + 's;';
            const topo = anim.includes('pisca') ? 'top:' + Math.round(5 + Math.random() * 45) + '%;' : '';
            html += '<span class="deco ' + anim + '" style="' + esq + atraso + topo + '">' + emoji + '</span>';
        }
    });
    cenaDeco.innerHTML = html;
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

/* ====== 5. DESFILE ====== */
function finalizar() {
    limparEspera();
    bloquearClick = false;
    expressao = 'happy';
    renderBoneco();
    guardarFoto();
    const titulo = modoLivre ? 'Que lindo! Hora do desfile! 🎨'
        : 'Você vestiu ' + personagem.chamada + ' para ' + ocasiaoAtual.para + '! ' + ocasiaoAtual.emoji;
    abrirDesfile({ p: personagem, ap: aparencia, estado: Object.assign({}, estado), cena: cenaAtual }, titulo, 'fim');
    falar(modoLivre ? 'Que lindo! Hora do desfile!' : 'Parabéns! Você vestiu ' + personagem.chamada + ' para ' + ocasiaoAtual.para + '!');
    falar('A foto foi para o seu guarda-roupa!');
    if (window.YoyoFigurinhas) YoyoFigurinhas.ganhar();
    if (typeof adicionarEstrelas === 'function') adicionarEstrelas(modoLivre ? 2 : 3);
    som('playVictory');
    aplausos();
    for (let i = 0; i < 30; i++) setTimeout(criarConfetti, i * 60);
}

// modo: 'fim' (acabou de vestir) ou 'foto' (abriu do guarda-roupa)
function abrirDesfile(look, titulo, modo) {
    $('celeb-title').textContent = titulo;
    const palco = $('passarela');
    palco.className = 'passarela cena-' + (look.cena || 'palco');
    $('desfilando').innerHTML = svgBoneco({ p: look.p, ap: look.ap, estado: look.estado, expressao: 'happy' });
    $('celeb-acoes-fim').hidden = modo !== 'fim';
    $('celeb-acoes-foto').hidden = modo !== 'foto';
    const apagar = $('btn-apagar');
    apagar.textContent = '🗑️ Apagar';
    apagar.classList.remove('confirmar');
    celebration.hidden = false;
    desfilar();
}

function desfilar() {
    const d = $('desfilando');
    d.classList.remove('andando');
    void d.offsetWidth;
    d.classList.add('andando');
}

/* ====== MEU GUARDA-ROUPA (fotos guardadas no aparelho) ====== */
function guardarFoto() {
    const lista = lerJSON(CHAVE_GUARDA_ROUPA, []);
    lista.unshift({ p: personagem.id, ap: Object.assign({}, aparencia), e: Object.assign({}, estado),
                    oc: ocasiaoAtual ? ocasiaoAtual.id : null, c: cenaAtual, t: Date.now() });
    gravarJSON(CHAVE_GUARDA_ROUPA, lista.slice(0, MAX_FOTOS));
}

function lookDaFoto(f) {
    const p = PERSONAGENS.find(x => x.id === f.p) || PERSONAGENS[0];
    return { p: p, ap: f.ap || { pele: p.pele, cor: p.cor, estilo: p.estilo }, estado: f.e || {}, cena: f.c || 'palco' };
}

function abrirGuardaRoupa() {
    const atual = document.querySelector('.vestir-tela:not([hidden])');
    if (atual && atual.id !== 'closet-screen') telaAntesDoGuardaRoupa = atual.id;
    celebration.hidden = true;
    renderGuardaRoupa();
    mostrarTela('closet-screen');
}

function renderGuardaRoupa() {
    const grid = $('closet-grid');
    const lista = lerJSON(CHAVE_GUARDA_ROUPA, []);
    grid.innerHTML = '';
    $('closet-vazio').hidden = lista.length > 0;
    if (!lista.length) { falar('Ainda não tem fotos. Vista um boneco e a foto aparece aqui!'); return; }
    falar('Seu guarda-roupa!');
    lista.forEach((f, i) => {
        const look = lookDaFoto(f);
        const oc = OCASIOES.find(o => o.id === f.oc);
        const b = document.createElement('button');
        b.className = 'foto-card cena-' + look.cena;
        b.innerHTML = svgBoneco({ p: look.p, ap: look.ap, estado: look.estado, expressao: 'happy' }) +
            '<span class="foto-selo">' + (oc ? oc.emoji : '🎨') + '</span>';
        b.onclick = () => {
            fotoAberta = i;
            som('playPop');
            abrirDesfile(look, look.p.nome + (oc ? ' ' + oc.emoji + ' ' + oc.nome : ' 🎨 Do meu jeito'), 'foto');
            aplausos();
        };
        grid.appendChild(b);
    });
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
    celebration.hidden = true;
    renderGuardaRoupa();
}

/* ====== FRASES (para o robô que grava a voz) ====== */
function vestirFrases() {
    const l = ['Vista do seu jeito!', 'Que lindo! Hora do desfile!', 'Tente os que estão piscando!', 'Do meu jeito', 'Para onde vamos?'];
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
$('btn-dress-voltar').onclick = () => { som('playClick'); irParaOcasioes(); };
$('btn-closet-voltar').onclick = () => {
    som('playClick');
    if (telaAntesDoGuardaRoupa === 'occasion-screen' && personagem) irParaOcasioes();
    else mostrarTela('select-screen');
};
$('btn-closet-inicio').onclick = abrirGuardaRoupa;
$('btn-closet-occ').onclick = abrirGuardaRoupa;
$('btn-desfilar').onclick = () => { desfilar(); aplausos(); };
$('btn-restart').onclick = () => { som('playClick'); irParaOcasioes(); falar('Para onde vamos?'); };
$('btn-ver-closet').onclick = () => { som('playClick'); telaAntesDoGuardaRoupa = 'occasion-screen'; celebration.hidden = true; renderGuardaRoupa(); mostrarTela('closet-screen'); };
$('btn-foto-desfilar').onclick = () => { desfilar(); aplausos(); };
$('btn-apagar').onclick = apagarFoto;
$('btn-foto-voltar').onclick = () => { som('playClick'); celebration.hidden = true; };
falarAoParar($('btn-closet-inicio'), 'Meu guarda-roupa');
falarAoParar($('btn-closet-occ'), 'Meu guarda-roupa');

renderPersonagens();
renderSeletorCena();
mostrarTela('select-screen');
