// Gera offline.json: a lista de arquivos do app que o service worker (sw.js)
// guarda no aparelho para o Mundo da Yoyo funcionar sem internet.
// As vozes (audio/tts/*.mp3) vêm do audio/tts/manifest.json e não entram aqui.
// Roda no robô das vozes (gerar-vozes.yml) a cada push num ramo claude/**.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const RAIZ = path.join(__dirname, '..');
const TIPOS = /\.(html|js|css|svg|json|png|ico)$/i;
const FORA = new Set(['sw.js', 'offline.json', 'package.json', 'package-lock.json']);

const arquivos = fs.readdirSync(RAIZ)
    .filter(n => TIPOS.test(n) && !FORA.has(n) && fs.statSync(path.join(RAIZ, n)).isFile())
    .sort();

// versão = resumo do conteúdo de tudo (muda quando qualquer arquivo muda)
const hash = crypto.createHash('sha1');
for (const n of arquivos) hash.update(n).update(fs.readFileSync(path.join(RAIZ, n)));
hash.update(fs.readFileSync(path.join(RAIZ, 'audio/tts/manifest.json')));

const saida = { versao: hash.digest('hex').slice(0, 12), arquivos: ['./'].concat(arquivos.map(n => './' + n)) };
fs.writeFileSync(path.join(RAIZ, 'offline.json'), JSON.stringify(saida, null, 1) + '\n');
console.log('offline.json: ' + saida.arquivos.length + ' arquivos, versão ' + saida.versao);
