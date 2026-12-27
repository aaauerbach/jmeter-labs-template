// Gera o livro didático em PDF a partir de docs/ e atividades/.
// Uso, na raiz do repositório: scripts\gerar_livro.cmd

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { Marked } from 'marked';
import puppeteer from 'puppeteer-core';
import { PDFDocument, PDFHexString, PDFName, StandardFonts, rgb } from 'pdf-lib';
import { figuras } from './figuras.mjs';
import { apendices, figurasPorArquivo, livro, partes, posfacio, tabelaJtl } from './estrutura.mjs';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const RAIZ = path.resolve(AQUI, '..', '..');
const BUILD = path.join(AQUI, '.build');
const CSS = readFileSync(path.join(AQUI, 'estilo.css'), 'utf8');
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

const abs = (rel) => path.join(RAIZ, rel);
const chave = (p) => path.normalize(p).toLowerCase();
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function lerMd(rel) {
  return readFileSync(abs(rel), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
}

function tituloDe(rel) {
  const m = lerMd(rel).match(/^# (.+)$/m);
  return m ? m[1].trim() : path.basename(rel, '.md');
}

// ---------- Unidades do livro e mapa de referências ----------

const unidades = [];
const refs = new Map();

unidades.push({ tipo: 'capa' });
unidades.push({ tipo: 'folha' });
unidades.push({ tipo: 'creditos' });
unidades.push({ tipo: 'sumario' });
unidades.push({ tipo: 'texto', arquivo: livro.apresentacao, rotulo: '', titulo: 'Apresentação', cabecalho: 'Apresentação', outline: 'Apresentação', sumario: { nivel: 1, nome: 'Apresentação' }, abertura: true });
refs.set(chave(abs(livro.apresentacao)), { titulo: 'Apresentação', rotulo: 'Apresentação' });

let numCap = 0;
partes.forEach((parte, ip) => {
  const romano = ROMANOS[ip];
  const caps = parte.capitulos.map((c) => {
    numCap += 1;
    const titulo = c.titulo || tituloDe(c.arquivo);
    refs.set(chave(abs(c.arquivo)), { titulo, rotulo: `cap. ${numCap}` });
    return { ...c, numero: numCap, titulo };
  });
  unidades.push({ tipo: 'parte', romano, titulo: parte.titulo, resumo: parte.resumo, capitulos: caps, outline: `Parte ${romano} — ${parte.titulo}`, sumario: { nivel: 0, nome: `Parte ${romano} — ${parte.titulo}` } });
  for (const c of caps) {
    unidades.push({
      tipo: 'texto', arquivo: c.arquivo, rotulo: `Capítulo ${c.numero}`, titulo: c.titulo,
      cabecalho: `Capítulo ${c.numero} · ${c.titulo}`, outline: `${c.numero}. ${c.titulo}`, outlinePai: true,
      sumario: { nivel: 1, num: c.numero, nome: c.titulo }, abertura: true, numeroCapitulo: c.numero,
    });
  }
});

for (const item of posfacio) {
  refs.set(chave(abs(item.arquivo)), { titulo: item.titulo, rotulo: item.titulo.toLowerCase() });
  unidades.push({
    tipo: 'texto', arquivo: item.arquivo, rotulo: '', titulo: item.titulo,
    cabecalho: item.titulo, outline: item.titulo, abertura: true,
    sumario: { nivel: 0, nome: item.titulo },
  });
}

for (const ap of apendices) {
  const nomeAp = `Apêndice ${ap.letra} — ${ap.titulo}`;
  if (ap.introducao) {
    refs.set(chave(abs(ap.introducao)), { titulo: ap.titulo, rotulo: `apêndice ${ap.letra}` });
    unidades.push({ tipo: 'texto', arquivo: ap.introducao, rotulo: `Apêndice ${ap.letra}`, titulo: ap.titulo, cabecalho: nomeAp, outline: nomeAp, sumario: { nivel: 0, nome: nomeAp } });
  }
  ap.itens.forEach((rel, i) => {
    const original = tituloDe(rel);
    const m = original.match(/^Atividade (\d+)\s*[—–-]\s*(.+)$/);
    const titulo = m ? m[2] : original;
    const rotulo = m ? `Apêndice ${ap.letra} · Atividade ${m[1]}` : `Apêndice ${ap.letra}`;
    refs.set(chave(abs(rel)), { titulo, rotulo: m ? `apêndice ${ap.letra}, atividade ${m[1]}` : `apêndice ${ap.letra}` });
    const primeiroSemIntro = !ap.introducao && i === 0;
    unidades.push({
      tipo: 'texto', arquivo: rel, rotulo, titulo, cabecalho: nomeAp, preencher: ap.preencher,
      outline: primeiroSemIntro ? nomeAp : (m ? `Atividade ${m[1]} — ${titulo}` : titulo),
      outlineFilhoDe: primeiroSemIntro ? null : nomeAp,
      sumarioExtra: primeiroSemIntro ? { nivel: 0, nome: nomeAp } : null,
      sumario: { nivel: 2, nome: m ? `Atividade ${m[1]} — ${titulo}` : titulo },
    });
  });
}

// ---------- Markdown para HTML ----------

let arquivoAtual = '';
let contadorFiguras = 0;
let capituloFigura = 0;
let figuraNoCapitulo = 0;

const marked = new Marked({ gfm: true });
marked.use({
  renderer: {
    link(token) {
      const texto = this.parser.parseInline(token.tokens);
      const href = token.href || '';
      if (/^(https?:|mailto:)/i.test(href)) {
        const limpo = (s) => s.replace(/^https?:\/\//, '').replace(/\/$/, '');
        if (limpo(token.text.trim()) === limpo(href)) return `<a class="ext-url" href="${escHtml(href)}">${texto}</a>`;
        return `<a href="${escHtml(href)}" style="color:inherit;text-decoration:none">${texto}</a> <span class="ext-url">(${escHtml(href)})</span>`;
      }
      if (href.startsWith('#')) return texto;
      const alvo = path.resolve(path.dirname(abs(arquivoAtual)), decodeURI(href.split('#')[0]));
      const ref = refs.get(chave(alvo));
      if (ref) {
        const pareceArquivo = /\.md$/i.test(token.text.trim()) || token.text.includes('/');
        const nome = pareceArquivo ? escHtml(ref.titulo) : texto;
        return `<span class="ref">${nome}</span> <span class="refcap">(${ref.rotulo})</span>`;
      }
      return texto;
    },
  },
});

function figuraHtml(fig) {
  let corpo;
  if (fig.svg) {
    corpo = figuras[fig.svg]();
  } else if (fig.imagem) {
    const arquivo = path.join(abs(livro.imagens), fig.imagem);
    if (!existsSync(arquivo)) {
      console.warn(`  imagem ausente, figura ignorada: ${fig.imagem}`);
      return null;
    }
    corpo = `<img src="${pathToFileURL(arquivo).href}" alt="${escHtml(fig.legenda)}">`;
  } else if (fig.html === 'tabelaJtl') {
    const cab = tabelaJtl.colunas.map((c) => `<th>${c}</th>`).join('');
    const lin = tabelaJtl.linhas.map((l) => `<tr>${l.map((v) => `<td>${escHtml(v)}</td>`).join('')}</tr>`).join('');
    corpo = `<table><thead><tr>${cab}</tr></thead><tbody>${lin}</tbody></table><p class="nota-fig">${escHtml(tabelaJtl.nota)}</p>`;
  }
  contadorFiguras += 1;
  figuraNoCapitulo += 1;
  const numero = capituloFigura ? `${capituloFigura}.${figuraNoCapitulo}` : String(figuraNoCapitulo);
  return `<figure>${corpo.replace(/\n\s*/g, ' ')}<figcaption><b>Figura ${numero}.</b> ${escHtml(fig.legenda)}</figcaption></figure>`;
}

function marcarCaixas(html) {
  return html
    .replace(/<blockquote>\s*<p><strong>(Definição\.)<\/strong>/g, '<blockquote class="definicao"><p><strong>$1</strong>')
    .replace(/<blockquote>\s*<p><strong>(Atenção\.)<\/strong>/g, '<blockquote class="atencao"><p><strong>$1</strong>')
    .replace(/<blockquote>\s*<p><strong>(Exemplo\.)<\/strong>/g, '<blockquote class="exemplo"><p><strong>$1</strong>')
    .replace(/<blockquote>\s*<p><strong>(No trabalho\.)<\/strong>/g, '<blockquote class="trabalho"><p><strong>$1</strong>')
    .replace(/<h2>Objetivos<\/h2>([\s\S]*?)(?=<h2>|$)/, '<section class="caixa objetivos"><h2>Objetivos</h2>$1</section>')
    .replace(/<h2>Síntese<\/h2>([\s\S]*?)(?=<h2>|$)/, '<section class="caixa sintese"><h2>Síntese</h2>$1</section>')
    .replace(/<h2>Para revisar<\/h2>([\s\S]*?)(?=<h2>|$)/, '<section class="caixa revisar"><h2>Para revisar</h2>$1</section>')
    .replace(/<h2>Referências<\/h2>([\s\S]*?)(?=<h2>|$)/, '<section class="caixa referencias"><h2>Referências</h2>$1</section>');
}

function inserirFiguras(rel, linhas) {
  const lista = (figurasPorArquivo[rel] || []).map((f, ordem) => ({ ...f, ordem, idx: linhas.findIndex((l) => l.startsWith(f.secao)) }));
  for (const f of lista) if (f.idx < 0) console.warn(`  seção não encontrada em ${rel}: ${f.secao}`);
  const validas = lista.filter((f) => f.idx >= 0).sort((a, b) => a.idx - b.idx || a.ordem - b.ordem);

  const blocos = new Map();
  for (const f of validas) {
    const html = figuraHtml(f);
    if (!html) continue;
    if (!blocos.has(f.idx)) blocos.set(f.idx, []);
    blocos.get(f.idx).push(html);
  }
  const indices = [...blocos.keys()].sort((a, b) => b - a);
  for (const idx of indices) {
    let j = idx + 1;
    while (j < linhas.length && linhas[j].trim() === '') j++;
    while (j < linhas.length && linhas[j].trim() !== '') j++;
    const bloco = blocos.get(idx).flatMap((h) => ['', h, '']);
    linhas.splice(j, 0, ...bloco);
  }
  return linhas;
}

function corpoTexto(u) {
  arquivoAtual = u.arquivo;
  capituloFigura = u.numeroCapitulo || 0;
  figuraNoCapitulo = 0;
  let linhas = lerMd(u.arquivo).split('\n');
  const iTitulo = linhas.findIndex((l) => /^# /.test(l));
  if (iTitulo >= 0) linhas.splice(iTitulo, 1);
  linhas = linhas.filter((l) => !/^Voltar (ao|à|para)\b/.test(l.trim()));
  linhas = inserirFiguras(u.arquivo, linhas);
  const conteudo = marcarCaixas(marked.parse(linhas.join('\n')));
  const numero = u.rotulo ? `<div class="cap-num">${escHtml(u.rotulo)}</div>` : '';
  return `<header class="cap-topo">${numero}<h1>${escHtml(u.titulo)}</h1></header><article${u.preencher ? ' class="preencher"' : ''}>${conteudo}</article>`;
}

function corpoCapa() {
  return `<div class="capa">
<div class="instituicao">Curso de teste de performance</div>
<div class="filete"></div>
<h1>${escHtml(livro.titulo)}</h1>
<p class="sub">${escHtml(livro.subtitulo)}</p>
<div class="arte">${figuras.perfisCarga()}</div>
<div class="rodape"><span>${escHtml(livro.edicao)}</span><span>Laboratório jmeter-labs-template</span></div>
</div>`;
}

function corpoFolha() {
  return `<div class="folha">
<div class="instituicao">Material de curso superior</div>
<h1>${escHtml(livro.titulo)}</h1>
<p class="sub">${escHtml(livro.subtitulo)}</p>
<p class="meta">Apache JMeter 5.6.3<br>Laboratório Windows, com CMD<br>${escHtml(livro.edicao)}<br>Material de estudo do repositório jmeter-labs-template</p>
</div>`;
}

function corpoCreditos() {
  return `<div class="creditos">
<h1>Créditos e uso</h1>
<p>Este livro reúne o método do repositório jmeter-labs-template, de uso didático. Os guias de docs/ são a fonte. O PDF é gerado a partir desses guias e pode ser impresso para estudo em sala e em casa.</p>
<p>Licença de uso: o material acompanha o repositório público. Pode ser copiado e impresso para estudo. Não use os sites de exemplo para carga alta.</p>
<p>As figuras de perfil, correlação, sessão e linha do tempo são diagramas didáticos. As telas do JMeter são representações dos rótulos da versão 5.6.3. As capturas do dashboard vêm de um smoke real com 1 usuário no BlazeDemo.</p>
<p>Os sites citados são públicos e compartilhados. A carga dos exemplos é baixa de propósito. Teste de estresse, pico, continuidade longa e ponto de ruptura de verdade só em ambiente próprio ou autorizado.</p>
<p>Não versione resultado, log, dashboard, certificado, senha real, token de produção nem cookie de sessão.</p>
<p class="miudo">Referências normativas e bibliográficas estão no fim do livro. Marcas citadas pertencem aos respectivos titulares e aparecem só para identificar a ferramenta ou o site de estudo.</p>
</div>`;
}

function corpoParte(u) {
  const itens = u.capitulos.map((c) => `<li><span>${c.numero}</span>${escHtml(c.titulo)}</li>`).join('');
  return `<div class="parte"><div class="rotulo">Parte ${u.romano}</div><h1>${escHtml(u.titulo)}</h1><p class="resumo">${escHtml(u.resumo)}</p><ol>${itens}</ol></div>`;
}

function corpoSumario(paginas) {
  const linhas = [];
  unidades.forEach((u, i) => {
    const pag = paginas ? paginas[i] : 888;
    for (const s of [u.sumarioExtra, u.sumario]) {
      if (!s) continue;
      const classe = s.nivel === 0 ? 'item parte-item' : s.nivel === 1 ? 'item sub-item' : 'item subsub-item';
      const num = s.num ? `<span class="num">${s.num}</span>` : '';
      linhas.push(`<div class="${classe}"><span class="nome">${num}${escHtml(s.nome)}</span><span class="pontos"></span><span class="pag">${pag}</span></div>`);
    }
  });
  return `<div class="sumario"><h1>Sumário</h1>${linhas.join('')}</div>`;
}

function documento(corpo) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${escHtml(livro.titulo)}</title><style>${CSS}</style></head><body>${corpo}</body></html>`;
}

// ---------- PDF ----------

function acharNavegador() {
  const candidatos = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ].filter(Boolean);
  const achado = candidatos.find((c) => existsSync(c));
  if (!achado) throw new Error('Chrome ou Edge não encontrado. Defina CHROME_PATH.');
  return achado;
}

async function htmlParaPdf(pagina, nome, html, semMargem = false) {
  const arquivo = path.join(BUILD, `${nome}.html`);
  writeFileSync(arquivo, documento(html), 'utf8');
  await pagina.goto(pathToFileURL(arquivo).href, { waitUntil: 'load' });
  await pagina.evaluate(() => document.fonts.ready);
  const margem = semMargem ? { top: '0', bottom: '0', left: '0', right: '0' } : { top: '22mm', bottom: '20mm', left: '22mm', right: '18mm' };
  return Buffer.from(await pagina.pdf({ format: 'A4', printBackground: true, margin: margem }));
}

async function contarPaginas(buffer) {
  return (await PDFDocument.load(buffer)).getPageCount();
}

function textoSeguro(fonte, s) {
  try {
    fonte.encodeText(s);
    return s;
  } catch {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7E]/g, '-');
  }
}

async function embedFonteTexto(doc) {
  const candidatos = [
    'C:\\Windows\\Fonts\\pala.ttf',
    'C:\\Windows\\Fonts\\georgia.ttf',
    'C:\\Windows\\Fonts\\calibri.ttf',
    'C:\\Windows\\Fonts\\segoeui.ttf',
  ];
  const arquivo = candidatos.find((c) => existsSync(c));
  if (!arquivo) return doc.embedFont(StandardFonts.TimesRoman);
  try {
    const fontkit = await import('@pdf-lib/fontkit');
    doc.registerFontkit(fontkit.default || fontkit);
    return doc.embedFont(readFileSync(arquivo));
  } catch {
    return doc.embedFont(StandardFonts.TimesRoman);
  }
}

function criarOutline(doc, itens) {
  const ctx = doc.context;
  const paginas = doc.getPages();
  const raiz = ctx.nextRef();
  const montar = (lista, pai) => {
    const refsItens = lista.map(() => ctx.nextRef());
    lista.forEach((it, i) => {
      const dict = ctx.obj({});
      dict.set(PDFName.of('Title'), PDFHexString.fromText(it.titulo));
      dict.set(PDFName.of('Parent'), pai);
      dict.set(PDFName.of('Dest'), ctx.obj([paginas[it.pagina].ref, 'XYZ', null, null, null]));
      if (i > 0) dict.set(PDFName.of('Prev'), refsItens[i - 1]);
      if (i < lista.length - 1) dict.set(PDFName.of('Next'), refsItens[i + 1]);
      if (it.filhos && it.filhos.length) {
        const [primeiro, ultimo] = montar(it.filhos, refsItens[i]);
        dict.set(PDFName.of('First'), primeiro);
        dict.set(PDFName.of('Last'), ultimo);
        dict.set(PDFName.of('Count'), ctx.obj(-it.filhos.length));
      }
      ctx.assign(refsItens[i], dict);
    });
    return [refsItens[0], refsItens[refsItens.length - 1]];
  };
  const [primeiro, ultimo] = montar(itens, raiz);
  ctx.assign(raiz, ctx.obj({ Type: 'Outlines', First: primeiro, Last: ultimo, Count: itens.length }));
  doc.catalog.set(PDFName.of('Outlines'), raiz);
  doc.catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));
}

async function main() {
  rmSync(BUILD, { recursive: true, force: true });
  mkdirSync(BUILD, { recursive: true });

  const navegador = await puppeteer.launch({ executablePath: acharNavegador(), headless: true, args: ['--allow-file-access-from-files'] });
  const pagina = await navegador.newPage();

  console.log('Renderizando capítulos...');
  const pdfs = new Array(unidades.length);
  for (let i = 0; i < unidades.length; i++) {
    const u = unidades[i];
    const nome = String(i).padStart(2, '0');
    if (u.tipo === 'capa') pdfs[i] = await htmlParaPdf(pagina, nome, corpoCapa(), true);
    else if (u.tipo === 'folha') pdfs[i] = await htmlParaPdf(pagina, nome, corpoFolha());
    else if (u.tipo === 'creditos') pdfs[i] = await htmlParaPdf(pagina, nome, corpoCreditos());
    else if (u.tipo === 'parte') pdfs[i] = await htmlParaPdf(pagina, nome, corpoParte(u));
    else if (u.tipo === 'texto') {
      console.log(`  ${u.rotulo || u.titulo}: ${u.arquivo}`);
      pdfs[i] = await htmlParaPdf(pagina, nome, corpoTexto(u));
    }
  }

  const iSumario = unidades.findIndex((u) => u.tipo === 'sumario');
  pdfs[iSumario] = await htmlParaPdf(pagina, 'sumario', corpoSumario(null));
  const contagens = await Promise.all(pdfs.map(contarPaginas));
  const inicio = [];
  let pag = 1;
  for (const n of contagens) {
    inicio.push(pag);
    pag += n;
  }
  pdfs[iSumario] = await htmlParaPdf(pagina, 'sumario', corpoSumario(inicio));
  if ((await contarPaginas(pdfs[iSumario])) !== contagens[iSumario]) throw new Error('O sumário mudou de tamanho entre as passagens.');
  await navegador.close();

  console.log('Juntando PDF...');
  const final = await PDFDocument.create();
  const unidadeDaPagina = [];
  for (let i = 0; i < pdfs.length; i++) {
    const origem = await PDFDocument.load(pdfs[i]);
    const copiadas = await final.copyPages(origem, origem.getPageIndices());
    for (const p of copiadas) {
      final.addPage(p);
      unidadeDaPagina.push(i);
    }
  }

  const fonte = await embedFonteTexto(final);
  const cinza = rgb(0.32, 0.36, 0.4);
  const primeiraPagina = new Set();
  unidades.forEach((_, i) => primeiraPagina.add(inicio[i] - 1));
  final.getPages().forEach((p, n) => {
    const u = unidades[unidadeDaPagina[n]];
    if (u.tipo === 'capa') return;
    const { width, height } = p.getSize();
    const numero = String(n + 1);
    const verso = (n + 1) % 2 === 0;
    const xNum = verso ? 52 : width - 52 - fonte.widthOfTextAtSize(numero, 9);
    p.drawText(numero, { x: xNum, y: 28, size: 9, font: fonte, color: cinza });
    if (u.tipo === 'parte' || u.tipo === 'sumario' || u.tipo === 'folha' || u.tipo === 'creditos') return;
    if (u.abertura && primeiraPagina.has(n)) return;
    const cabeca = textoSeguro(fonte, verso ? livro.titulo : (u.cabecalho || livro.titulo));
    const m = 52;
    const xCab = verso ? m : width - m - fonte.widthOfTextAtSize(cabeca, 8);
    p.drawText(cabeca, { x: xCab, y: height - 32, size: 8, font: fonte, color: cinza });
    p.drawLine({ start: { x: m, y: height - 37 }, end: { x: width - m, y: height - 37 }, thickness: 0.4, color: rgb(0.72, 0.75, 0.78) });
  });

  const outline = [];
  unidades.forEach((u, i) => {
    if (!u.outline) return;
    const item = { titulo: u.outline, pagina: inicio[i] - 1, filhos: [] };
    if (u.outlinePai || u.outlineFilhoDe) {
      const pai = u.outlineFilhoDe ? outline.find((o) => o.titulo === u.outlineFilhoDe) : outline[outline.length - 1];
      (pai || outline[outline.length - 1]).filhos.push(item);
    } else {
      outline.push(item);
    }
  });
  criarOutline(final, outline);

  final.setTitle(livro.titulo);
  final.setSubject(livro.subtitulo);
  final.setAuthor('jmeter-labs-template');
  final.setLanguage('pt-BR');
  final.setCreator('scripts/livro/gerar_livro.mjs');

  const saida = abs(livro.saida);
  mkdirSync(path.dirname(saida), { recursive: true });
  writeFileSync(saida, await final.save());
  console.log(`Livro gerado: ${livro.saida} (${final.getPageCount()} páginas, ${contadorFiguras} figuras)`);
}

main().catch((erro) => {
  console.error(erro);
  process.exit(1);
});
