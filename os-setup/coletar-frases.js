#!/usr/bin/env node
// Junta TODAS as frases que os jogos podem falar e grava em audio/tts/frases.txt
// (uma por linha, ja limpas do jeito que o tts.js limpa).
// O robo do GitHub (.github/workflows/gerar-vozes.yml) le esse arquivo e grava cada
// frase com o Piper.
//
// Como rodar (precisa de Node e Playwright com Chromium):
//   node os-setup/coletar-frases.js
//
// Funciona em 3 camadas:
//   1. Frases fixas no codigo: falar('...') e campos de dados (fala, nome, dica...).
//   2. Frases montadas na hora (ex.: 'Qual animal faz ' + som): cada jogo tem uma
//      receita abaixo que monta todas as combinacoes com os dados do proprio jogo.
//   3. Textos da tela que falam ao tocar (data-speak, botoes do unicornio).

const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const RAIZ = path.resolve(__dirname, '..');
const SAIDA = path.join(RAIZ, 'audio', 'tts', 'frases.txt');

// ---------- Camada 1: frases fixas no codigo ----------
const CAMPOS = 'fala|som|instrucao|texto|nome|pergunta|mensagem|dica|descricao|hint|explicacao|sucessoMsg|desc|frase|palavra|oposto|correta';
const RE_CAMPO = new RegExp(`\\b(?:${CAMPOS})\\s*:\\s*(['"])((?:\\\\.|(?!\\1).)*)\\1`, 'g');
const RE_FALAR = /\b(?:falar|mostrarMensagem)\s*\(\s*(['"`])((?:\\.|(?!\1).)*)\1\s*\)/g;

function frasesFixas() {
    const lista = [];
    const arquivos = fs.readdirSync(RAIZ).filter(f => /\.(js|html)$/.test(f) && f !== 'sw.js');
    for (const arq of arquivos) {
        const txt = fs.readFileSync(path.join(RAIZ, arq), 'utf8');
        for (const re of [RE_CAMPO, RE_FALAR]) {
            for (const m of txt.matchAll(re)) {
                const s = m[2].replace(/\\(['"`\\])/g, '$1');
                if (!s.includes('${')) lista.push(s);
            }
        }
    }
    return lista;
}

// ---------- Camada 2: receitas por jogo (rodam dentro da pagina do jogo) ----------
// Cada receita devolve uma lista de frases usando as variaveis globais do jogo.
const RECEITAS = {
    'index.html': () => ['Bem vinda ao fantástico mundo da Yoyo', ...YoyoFigurinhas.frases(), ...YoyoAchievements.frases()],
    'animais.html': () => animais.flatMap(a => ['Qual animal faz ' + a.som + '?', 'Muito bem! E o ' + a.nome + '. ' + a.som + '!']),
    'antonimos.html': () => pares.flatMap(p => ['Qual é o oposto de ' + p.palavra + '?', 'Muito bem! ' + p.palavra + ' e ' + p.oposto + ' são opostos']),
    'cores.html': () => cores.map(c => 'Muito bem! A cor é ' + c.nome),
    'corpo.html': () => partesCorpo.flatMap(p => ['Clique na ' + p.dica, 'Muito bem! Você achou a ' + p.nome]),
    'ditado.html': () => palavras.flatMap(p => ['Escreve a palavra: ' + p.palavra, 'Parabéns! A palavra é ' + p.palavra, p.palavra,
        ...p.palavra.toUpperCase().split('')]).concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')),
    'emocoes.html': () => situacoes.map(x => x.texto + ' ' + PERGUNTA).concat( emocoes.flatMap(e => [e.dica, fraseRosto(e), fraseCertaRosto(e), fraseCertaSituacao(e)])),
    'frutas.html': () => itens.flatMap(i => [i.dica, 'Parabéns! É ' + i.nome]),
    'formas.html': () => formas.map(f => 'Isso! É ' + f.nome),
    'contar.html': () => objetos.flatMap(o => {
        const l = ['Quantos ' + o.nome + ' você vê?'];
        for (let q = 1; q <= 9; q++) l.push('Muito bem! São ' + q + ' ' + o.nome);
        return l;
    }),
    'alfabeto.html': () => [...Object.values(pronunciaLetras), ...palavrasMagicas,
        ...palavrasMagicas.map(w => w + '. ' + w.split('').map(pronunciarLetra).join(' '))],
    'magical.html': () => palavrasMagicas.flatMap(p => [p.palavra, 'Parabéns! A palavra é ' + p.palavra, ...p.silabas]),
    'silabas.html': () => palavras.flatMap(p => [p.palavra, 'Parabéns! A palavra é ' + p.palavra, ...p.silabas]),
    'palavras.html': () => palavrasLista.flatMap(p => ['Parabéns! Você escreveu ' + p.palavra, 'Escreva a palavra ' + p.palavra])
        .concat('abcdefghijklmnopqrstuvwxyz'.split(''), 'ãéáíóúç'.split('')),
    'frases.html': () => frases.flatMap(f => ['Monte a frase: ' + f.frase, 'Parabéns! A frase é: ' + f.frase, ...f.palavras]),
    'tamanhos.html': () => perguntas.flatMap(p => [p.pergunta, 'Muito bem! ' + p.explicacao]),
    'sequencia.html': () => tiposSequencia.map(t => 'Complete a sequência de ' + t.nome),
    'antes-depois.html': () => sequencias.map(s => 'Muito bem! ' + s.explicacao),
    'domino.html': () => NIVEIS.flatMap(n => [n.instrucao, n.sucessoMsg, 'Olha as peças que estão brilhando! ' + n.instrucao]),
    'numeros.html': () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => 'Muito bem! São ' + numeroPorExtenso(n)),
    'formar-numeros.html': () => {
        const l = digitos.slice();
        for (let n = 0; n <= 9999; n++) l.push(...partesDoNumero(String(n)));
        return l;
    },
    'memorias.html': () => FASES.map((f, i) => 'Fase ' + (i + 1) + '! Encontre ' + f.pares + ' pares!'),
    'relogio.html': () => {
        const l = [];
        for (let h = 1; h <= 12; h++) for (const m of [0, 15, 30, 45]) {
            l.push('Que horas são? ' + falarHora(h, m), 'Muito bem! São ' + falarHora(h, m));
        }
        return l;
    },
    'pescar.html': () => peixes.map(p => `Muito bem! Você pescou ${p.nome}!`),
    'basquete.html': () => Array.from({ length: 30 }, (_, i) => `Parabéns! Você acertou ${i + 1} cestas!`),
    'quebra.html': () => figuras.map(f => 'Muito bem! É ' + f.nome + '!'),
    'sombra.html': () => desenhos.map(d => 'Isso! É ' + d.nome + '!'),
    'mesmo-diferente.html': () => ['Isso! São iguais', 'Isso! São diferentes'],
    'ordem.html': () => {
        const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
        const l = a.slice();
        for (let i = 0; i < a.length - 4; i++) l.push('Muito bem! ' + a.slice(i, i + 4).join(''));
        return l;
    },
    'rimas.html': () => rimas.flatMap(r => ['Qual palavra rima com ' + r.palavra + '?', 'Isso! ' + r.palavra + ' rima com ' + r.correta]),
    'historias.html': () => ['Agora responda as perguntas!'].concat(HISTORIAS.flatMap(h => [fraseInicio(h)].concat(h.paginas.map(p => p.texto), h.perguntas.flatMap(q => [q.pergunta, fraseCerta(q.certa)])))),
    'cantigas.html': () => ['Agora complete a cantiga!'].concat(CANTIGAS.flatMap(c => ['Vamos ouvir: ' + c.titulo + '!'].concat(c.versos, c.lacunas.map(l => perguntaLacuna(c, l))))),
    'letra-inicial.html': () => palavras.flatMap(p => ['A palavra ' + p.palavra + ' começa com qual letra?', 'Isso! ' + p.palavra + ' começa com ' + p.letra]),
    'maiusculas.html': () => alfabeto.flatMap(L => ['A letra ' + L.toLowerCase() + '. Qual é a minúscula?', 'A letra ' + L.toLowerCase() + '. Qual é a maiúscula?',
        'Muito bem! A minúscula é ' + L.toLowerCase(), 'Muito bem! A maiúscula é ' + L]),
    'joaninha.html': () => {
        const cores = ['vermelho', 'azul', 'amarelo', 'verde', 'roxo', 'laranja', 'rosa'];
        const preps = ['debaixo da folha', 'atrás da pedra', 'dentro da flor', 'ao lado do cogumelo'];
        return [...cores, ...cores.map(c => 'Toque na flor ' + c + '!'), ...cores.map(c => c + '! Muito bem!'),
            ...preps.map(p => 'A joaninha está ' + p + '.'), ...preps.map(p => 'Achou! A joaninha estava ' + p + '.')];
    },
    'vestir.html': () => vestirFrases(),
    'semana.html': () => {
        const l = ROTINA_SEGUNDA.flatMap(f => [f.fala, f.hora, ...(f.escolhas || []).map(e => e.texto)]);
        Object.values(PERSONAGENS).forEach(p => l.push(p.nome));
        MEDALHAS.forEach(m => l.push(`Nova medalha: ${m.nome}!`, m.nome + '! Você ganhou!', m.nome));
        return l;
    },
    'meu-amigo-jesus.html': () => {
        const l = FASES.flatMap(f => [f.fala, f.instrucao, f.som, f.titulo, f.oracao, f.pergunta.texto, f.versiculo.texto,
            ...f.pergunta.opcoes.map(o => 'Isso! ' + o[1] + '!'), f.jogo.errada].filter(Boolean));
        MEDALHAS.concat(MEDALHA_FINAL).forEach(m => l.push('Nova medalha: ' + m.nome, m.nome + '! Você ganhou!', m.nome));
        l.push(...NUMEROS, 'Vamos guardar a Palavra de Deus no coração! Repita comigo:', 'Muito bem! Você guardou a Palavra de Deus!', 'Era uma vez...', 'Amém. Boa noite, Yoyo! Jesus cuida de você.', 'Vamos orar juntos!', 'Amém!', 'Tente de novo!', 'Essa história ainda vai chegar!',
            'Parabéns, Yoyo! Você completou a jornada de Jesus! Ele nasceu, ensinou, amou, deu a vida por nós e ressuscitou. Jesus vive e é seu amigo para sempre! ✨');
        return l;
    },
    'unicornio.html': () => {
        const l = Object.values(MENSAGENS).flat();
        CONQUISTAS.forEach(c => l.push(`🏆 Nova conquista: ${c.emoji} ${c.nome}!`, c.nome + '! ' + c.desc, c.nome));
        l.push('Hehe! 💖', 'Te amo! 🥰', 'Gostoso! 💕', 'Mais! 💗', `Agora meu nome é ${estado.nome}! Que lindo!`, 'Acordar', 'Dormir');
        // boasVindas(): saudacao + complemento
        ['Bom dia, Yoyo!', 'Boa tarde, Yoyo!', 'Boa noite, Yoyo!'].forEach(a =>
            [' Estou doentinha!', ' Hora de dormir!', ' Estou com fome!', ' Te amo!'].forEach(b => l.push(a + b)));
        return l;
    }
};

// ---------- Servidor local simples ----------
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
function servir() {
    return new Promise(resolve => {
        const srv = http.createServer((req, res) => {
            const p = path.join(RAIZ, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
            if (!p.startsWith(RAIZ) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
            res.writeHead(200, { 'Content-Type': TIPOS[path.extname(p)] || 'application/octet-stream' });
            fs.createReadStream(p).pipe(res);
        });
        srv.listen(0, '127.0.0.1', () => resolve(srv));
    });
}

(async () => {
    const srv = await servir();
    const base = `http://127.0.0.1:${srv.address().port}/`;
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const brutas = frasesFixas();
    const paginas = fs.readdirSync(RAIZ).filter(f => f.endsWith('.html'));
    let limpar = null;

    for (const pag of paginas) {
        await page.goto(base + pag, { waitUntil: 'load' });
        await page.waitForTimeout(400);
        const receita = RECEITAS[pag];
        const r = await page.evaluate(src => {
            const out = [];
            if (src) out.push(...(0, eval)('(' + src + ')')());
            // Camada 3: textos que falam ao tocar
            document.querySelectorAll('[data-speak]').forEach(el => out.push(el.dataset.speak));
            document.querySelectorAll('.action-text').forEach(el => out.push(el.textContent));
            return out;
        }, receita ? receita.toString() : null).catch(e => { console.error('ERRO em', pag, e.message); return []; });
        brutas.push(...r);
        if (!limpar && await page.evaluate(() => typeof limparTextoFala === 'function')) limpar = pag;
        console.log(`${pag}: ${r.length} frases`);
    }

    // Limpa igual ao tts.js (tira emoji, asterisco, espacos repetidos)
    await page.goto(base + limpar);
    const finais = await page.evaluate(lista => {
        const s = new Set();
        lista.forEach(t => {
            const l = limparTextoFala(String(t || '').replace(/\s+/g, ' ').trim());
            if (l && /[\p{L}\p{N}]/u.test(l)) s.add(l);
        });
        return [...s].sort((a, b) => a.localeCompare(b, 'pt-BR'));
    }, brutas);

    await browser.close();
    srv.close();
    fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
    fs.writeFileSync(SAIDA, finais.join('\n') + '\n');
    console.log(`\nTotal: ${finais.length} frases em ${path.relative(RAIZ, SAIDA)}`);
})();
