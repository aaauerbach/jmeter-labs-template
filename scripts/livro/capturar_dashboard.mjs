// Captura o dashboard HTML de um smoke para as figuras do livro.
// Uso, na pasta scripts\livro: node capturar_dashboard.mjs ..\..\reports\<pasta-do-relatorio>
// Sem argumento, usa o relatório mais recente de reports/.

import { existsSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import { livro } from './estrutura.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');

function relatorioMaisRecente() {
  const base = path.join(RAIZ, 'reports');
  const pastas = readdirSync(base)
    .map((n) => path.join(base, n))
    .filter((p) => existsSync(path.join(p, 'index.html')))
    .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
  if (!pastas.length) throw new Error('Nenhum dashboard em reports/. Rode o smoke com scripts\\executar.cmd antes.');
  return pastas[0];
}

const pasta = process.argv[2] ? path.resolve(process.argv[2]) : relatorioMaisRecente();
const navegadores = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

const navegador = await puppeteer.launch({ executablePath: navegadores.find((c) => existsSync(c)), headless: true, args: ['--allow-file-access-from-files'] });
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 1280, height: 1000, deviceScaleFactor: 2 });
await pagina.goto(pathToFileURL(path.join(pasta, 'index.html')).href, { waitUntil: 'networkidle0' });
await pagina.waitForSelector('#statisticsTable tbody tr');
await new Promise((r) => setTimeout(r, 800));

// Retângulo que cobre os painéis dos elementos indicados.
async function recorte(...seletores) {
  return pagina.evaluate((lista) => {
    const rs = lista.map((s) => document.querySelector(s).closest('.panel').getBoundingClientRect());
    const x = Math.min(...rs.map((r) => r.left));
    const y = Math.min(...rs.map((r) => r.top));
    const direita = Math.max(...rs.map((r) => r.right));
    const baixo = Math.max(...rs.map((r) => r.bottom));
    return { x, y: y + window.scrollY, width: direita - x, height: baixo - y };
  }, seletores);
}

const destino = path.join(RAIZ, livro.imagens);
await pagina.screenshot({ path: path.join(destino, 'dashboard_resumo.png'), clip: await recorte('#generalInfos', '#apdexTable', '#flot-requests-summary') });
await pagina.screenshot({ path: path.join(destino, 'dashboard_estatisticas.png'), clip: await recorte('#statisticsTable') });
await navegador.close();
console.log(`Capturas salvas em ${livro.imagens} a partir de ${pasta}`);
