// Figuras desenhadas em SVG. Os valores ilustram o conceito; as capturas reais ficam em docs/livro/imagens/.

const C = {
  azul: '#1f4e79',
  azulClaro: '#dce8f4',
  verde: '#3d7a34',
  verdeClaro: '#e3f0df',
  vermelho: '#b8423c',
  vermelhoClaro: '#f6dddb',
  laranja: '#c9731d',
  laranjaClaro: '#fbe9d6',
  cinza: '#5f6670',
  cinzaClaro: '#eef0f2',
  texto: '#1d232b',
};

const FONTE = "'Segoe UI', Arial, sans-serif";

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function svg(w, h, corpo) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${FONTE}" font-size="13" fill="${C.texto}">
<defs>
<marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.cinza}"/></marker>
<marker id="setaAzul" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${C.azul}"/></marker>
</defs>
${corpo}
</svg>`;
}

function t(x, y, s, o = {}) {
  const attrs = [
    `x="${x}"`, `y="${y}"`,
    o.size ? `font-size="${o.size}"` : '',
    o.weight ? `font-weight="${o.weight}"` : '',
    o.anchor ? `text-anchor="${o.anchor}"` : '',
    o.fill ? `fill="${o.fill}"` : '',
    o.italic ? 'font-style="italic"' : '',
    o.mono ? `font-family="Consolas, monospace"` : '',
    o.rotate ? `transform="rotate(${o.rotate} ${x} ${y})"` : '',
  ].filter(Boolean).join(' ');
  return `<text ${attrs}>${esc(s)}</text>`;
}

function linhas(x, y, lista, o = {}) {
  const passo = o.passo || 17;
  return lista.map((s, i) => t(x, y + i * passo, s, o)).join('');
}

function caixa(x, y, w, h, o = {}) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 8}" fill="${o.fill || C.azulClaro}" stroke="${o.stroke || C.azul}" stroke-width="${o.sw || 1.5}"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}

function seta(x1, y1, x2, y2, o = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.cor || C.cinza}" stroke-width="${o.sw || 1.8}" marker-end="url(#${o.azul ? 'setaAzul' : 'seta'})"${o.dash ? ' stroke-dasharray="5 4"' : ''}/>`;
}

function linha(x1, y1, x2, y2, o = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.cor || C.cinza}" stroke-width="${o.sw || 1}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
}

// Gráfico simples: pontos em porcentagem (0 a 100) nos dois eixos.
function grafico(x, y, w, h, o) {
  const ox = x + 34;
  const oy = y + h - 26;
  const pw = w - 46;
  const ph = h - 58;
  const px = (v) => ox + (v / 100) * pw;
  const py = (v) => oy - (v / 100) * ph;
  let s = '';
  s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="#c9ced5"/>`;
  if (o.titulo) s += t(x + w / 2, y + 20, o.titulo, { anchor: 'middle', weight: 600, size: 13.5 });
  if (o.faixas) {
    for (const f of o.faixas) {
      s += `<rect x="${px(f.de)}" y="${py(100)}" width="${px(f.ate) - px(f.de)}" height="${ph}" fill="${f.cor}" opacity="0.55"/>`;
      if (f.rotulo) s += t((px(f.de) + px(f.ate)) / 2, py(100) + (o.legenda ? 32 : 14), f.rotulo, { anchor: 'middle', size: 11, fill: C.cinza });
    }
  }
  s += linha(ox, oy, ox + pw, oy, { cor: '#8a929c', sw: 1.2 });
  s += linha(ox, oy, ox, oy - ph, { cor: '#8a929c', sw: 1.2 });
  s += t(ox + pw, oy + 17, o.eixoX || 'tempo', { anchor: 'end', size: 11, fill: C.cinza });
  s += t(x + 14, oy - ph / 2, o.eixoY || 'usuários', { anchor: 'middle', size: 11, fill: C.cinza, rotate: -90 });
  for (const r of o.referencias || []) {
    s += linha(ox, py(r.v), ox + pw, py(r.v), { cor: r.cor || C.laranja, sw: 1.2, dash: '5 4' });
    s += t(ox + 6, py(r.v) - 5, r.rotulo, { size: 10.5, fill: r.cor || C.laranja });
  }
  for (const serie of o.series) {
    const pts = serie.pontos.map(([a, b]) => `${px(a).toFixed(1)},${py(b).toFixed(1)}`).join(' ');
    if (serie.preencher) {
      const area = `${px(serie.pontos[0][0])},${oy} ${pts} ${px(serie.pontos.at(-1)[0])},${oy}`;
      s += `<polygon points="${area}" fill="${serie.preencher}" opacity="0.6"/>`;
    }
    s += `<polyline points="${pts}" fill="none" stroke="${serie.cor || C.azul}" stroke-width="${serie.sw || 2.4}" stroke-linejoin="round"${serie.dash ? ` stroke-dasharray="${serie.dash}"` : ''}/>`;
  }
  for (const m of o.marcas || []) {
    s += `<g stroke="${C.vermelho}" stroke-width="2.4"><line x1="${px(m.x) - 6}" y1="${py(m.y) - 6}" x2="${px(m.x) + 6}" y2="${py(m.y) + 6}"/><line x1="${px(m.x) + 6}" y1="${py(m.y) - 6}" x2="${px(m.x) - 6}" y2="${py(m.y) + 6}"/></g>`;
    if (m.rotulo) s += t(px(m.x) + (m.dx ?? 0), py(m.y) + (m.dy ?? -11), m.rotulo, { anchor: m.anchor || 'middle', size: 10.5, fill: C.vermelho, weight: 600 });
  }
  for (const n of o.notas || []) {
    s += t(px(n.x), py(n.y), n.texto, { anchor: n.anchor || 'middle', size: n.size || 10.5, fill: n.cor || C.cinza, weight: n.weight });
  }
  if (o.legenda) {
    let lx = ox + 6;
    for (const l of o.legenda) {
      s += `<line x1="${lx}" y1="${y + 36}" x2="${lx + 18}" y2="${y + 36}" stroke="${l.cor}" stroke-width="2.6"${l.dash ? ` stroke-dasharray="${l.dash}"` : ''}/>`;
      s += t(lx + 23, y + 40, l.texto, { size: 11 });
      lx += 30 + l.texto.length * 6.2;
    }
  }
  return s;
}

export function cicloTrabalho() {
  const passos = [
    ['1. Plano no papel', 'objetivo, carga e SLA'],
    ['2. Copiar o modelo', 'tests/_modelo/plano_base.jmx'],
    ['3. Smoke', '1 usuário, 1 volta'],
    ['4. Carga da estratégia', 'load, stress, spike...'],
    ['5. Analisar', 'p95, p99, erro, throughput'],
    ['6. Relatório', 'passou, falhou ou repetir'],
  ];
  const w = 860, h = 250;
  let s = '';
  const bw = 250, bh = 64;
  const pos = [[30, 30], [305, 30], [580, 30], [580, 156], [305, 156], [30, 156]];
  passos.forEach(([a, b], i) => {
    const [x, y] = pos[i];
    const cor = i === 2 ? { fill: C.verdeClaro, stroke: C.verde } : {};
    s += caixa(x, y, bw, bh, cor);
    s += t(x + bw / 2, y + 27, a, { anchor: 'middle', weight: 600, size: 15 });
    s += t(x + bw / 2, y + 48, b, { anchor: 'middle', size: 12, fill: C.cinza, mono: i === 1 });
  });
  s += seta(280, 62, 302, 62) + seta(555, 62, 577, 62) + seta(705, 94, 705, 153);
  s += seta(580, 188, 558, 188) + seta(305, 188, 283, 188);
  s += seta(155, 154, 155, 97, { dash: true, sw: 1.6 });
  s += t(167, 130, 'a próxima rodada usa o resultado como baseline', { size: 11.5, fill: C.cinza, italic: true });
  return svg(w, h, s);
}

export function estruturaRepositorio() {
  const w = 860, h = 330;
  let s = '';
  const grupos = [
    { x: 20, titulo: 'Aprender', cor: C.azulClaro, borda: C.azul, itens: [['docs/', 'método e guias'], ['examples/', 'aula curta por estratégia'], ['atividades/', 'exercícios e entregas']] },
    { x: 300, titulo: 'Construir', cor: C.verdeClaro, borda: C.verde, itens: [['tests/', 'cenários completos e novos'], ['data/', 'massa CSV'], ['config/', 'propriedades padrão'], ['fragments/', 'trechos reutilizáveis']] },
    { x: 580, titulo: 'Executar', cor: C.laranjaClaro, borda: C.laranja, itens: [['scripts/', 'executar.cmd'], ['results/', '.jtl e jmeter.log'], ['reports/', 'dashboard HTML']] },
  ];
  for (const g of grupos) {
    s += caixa(g.x, 15, 260, 300, { fill: '#fff', stroke: g.borda, r: 10 });
    s += `<rect x="${g.x}" y="15" width="260" height="38" rx="10" fill="${g.borda}"/>`;
    s += `<rect x="${g.x}" y="40" width="260" height="13" fill="${g.borda}"/>`;
    s += t(g.x + 130, 40, g.titulo, { anchor: 'middle', weight: 700, size: 16, fill: '#fff' });
    g.itens.forEach(([nome, desc], i) => {
      const y = 68 + i * 60;
      s += caixa(g.x + 15, y, 230, 48, { fill: g.cor, stroke: g.borda, r: 6, sw: 1 });
      s += t(g.x + 28, y + 21, nome, { weight: 700, mono: true, size: 14 });
      s += t(g.x + 28, y + 39, desc, { size: 12, fill: C.cinza });
    });
  }
  s += t(430, 312, 'data/ e config/ alimentam os planos de tests/; scripts/ grava em results/ e reports/', { anchor: 'middle', size: 11.5, fill: C.cinza, italic: true });
  return svg(w, h, s);
}

export function perfisCarga() {
  const w = 900, h = 520;
  const pw = 286, ph = 240;
  const paineis = [
    { titulo: 'Smoke — fumaça', series: [{ pontos: [[0, 0], [4, 12], [96, 12], [100, 0]], preencher: C.azulClaro }], notas: [{ x: 50, y: 22, texto: '1 usuário valida o script' }] },
    { titulo: 'Load — carga', series: [{ pontos: [[0, 0], [20, 60], [80, 60], [100, 0]], preencher: C.azulClaro }], notas: [{ x: 50, y: 68, texto: 'platô na carga esperada' }] },
    { titulo: 'Stress — estresse', referencias: [{ v: 55, rotulo: 'carga esperada' }], series: [{ pontos: [[0, 0], [15, 40], [30, 40], [35, 65], [55, 65], [60, 90], [85, 90], [100, 0]], preencher: C.vermelhoClaro, cor: C.vermelho }] },
    { titulo: 'Spike — pico', series: [{ pontos: [[0, 0], [8, 20], [40, 20], [43, 92], [55, 92], [58, 20], [92, 20], [100, 0]], preencher: C.laranjaClaro, cor: C.laranja }], notas: [{ x: 76, y: 30, texto: 'recuperação' }] },
    { titulo: 'Soak — continuidade', eixoX: 'horas', series: [{ pontos: [[0, 0], [6, 55], [94, 55], [100, 0]], preencher: C.verdeClaro, cor: C.verde }], notas: [{ x: 50, y: 63, texto: 'carga média por horas' }] },
    { titulo: 'Breakpoint — capacidade', series: [{ pontos: [[0, 0], [8, 15], [20, 15], [20, 30], [34, 30], [34, 45], [48, 45], [48, 60], [62, 60], [62, 75], [76, 75], [76, 88], [86, 88]], cor: C.vermelho }], marcas: [{ x: 86, y: 88, rotulo: 'ruptura', dx: -2, dy: -12, anchor: 'end' }] },
  ];
  let s = '';
  paineis.forEach((p, i) => {
    const x = 6 + (i % 3) * (pw + 15);
    const y = 6 + Math.floor(i / 3) * (ph + 18);
    s += grafico(x, y, pw, ph, p);
  });
  return svg(w, h, s);
}

export function rampaPlato() {
  const w = 860, h = 300;
  let s = grafico(10, 10, 840, 280, {
    titulo: 'Perfil de um load test',
    faixas: [
      { de: 0, ate: 18, cor: C.cinzaClaro, rotulo: 'ramp-up' },
      { de: 18, ate: 84, cor: C.verdeClaro, rotulo: 'platô: meça o SLA aqui' },
      { de: 84, ate: 100, cor: C.cinzaClaro, rotulo: 'ramp-down' },
    ],
    series: [{ pontos: [[0, 0], [18, 70], [84, 70], [100, 0]], cor: C.azul, sw: 3 }],
    notas: [
      { x: 9, y: 50, texto: '10% a 20%', size: 11 },
      { x: 9, y: 43, texto: 'do platô', size: 11 },
      { x: 51, y: 77, texto: 'usuários simultâneos calculados', size: 12, cor: C.azul, weight: 600 },
    ],
  });
  return svg(w, h, s);
}

export function linhaTempoRequisicao() {
  const w = 860, h = 250;
  const x0 = 40, escala = 0.8;
  const connect = 612, latency = 857, elapsed = 864;
  const xc = x0 + connect * escala, xl = x0 + latency * escala, xe = x0 + elapsed * escala;
  let s = '';
  s += t(x0, 28, 'Amostra real do smoke: GET Home do BlazeDemo', { weight: 600, size: 14 });
  const yb = 112, hb = 46;
  s += `<rect x="${x0}" y="${yb}" width="${xc - x0}" height="${hb}" fill="${C.laranjaClaro}" stroke="${C.laranja}"/>`;
  s += `<rect x="${xc}" y="${yb}" width="${xl - xc}" height="${hb}" fill="${C.azulClaro}" stroke="${C.azul}"/>`;
  s += `<rect x="${xl}" y="${yb}" width="${Math.max(xe - xl, 4)}" height="${hb}" fill="${C.verdeClaro}" stroke="${C.verde}"/>`;
  s += t((x0 + xc) / 2, yb + 22, 'conexão TCP + TLS', { anchor: 'middle', weight: 600 });
  s += t((x0 + xc) / 2, yb + 38, '612 ms', { anchor: 'middle', size: 12, fill: C.cinza });
  s += t((xc + xl) / 2, yb + 22, 'envio + servidor', { anchor: 'middle', weight: 600 });
  s += t((xc + xl) / 2, yb + 38, '245 ms', { anchor: 'middle', size: 12, fill: C.cinza });
  s += t(xe + 8, yb + 22, 'download', { weight: 600 });
  s += t(xe + 8, yb + 38, '7 ms', { size: 12, fill: C.cinza });
  const chave = (xa, xb, y, rotulo, cor) =>
    `<path d="M ${xa} ${y + 8} L ${xa} ${y} L ${xb} ${y} L ${xb} ${y + 8}" fill="none" stroke="${cor}" stroke-width="1.6"/>` +
    t((xa + xb) / 2, y - 6, rotulo, { anchor: 'middle', size: 12.5, weight: 600, fill: cor });
  s += chave(x0, xc, 92, 'Connect = 612 ms', C.laranja);
  s += chave(x0, xl, 60, 'Latency = 857 ms (até o primeiro byte)', C.azul);
  s += `<path d="M ${x0} ${yb + hb + 8} L ${x0} ${yb + hb + 16} L ${xe} ${yb + hb + 16} L ${xe} ${yb + hb + 8}" fill="none" stroke="${C.verde}" stroke-width="1.6"/>`;
  s += t((x0 + xe) / 2, yb + hb + 34, 'elapsed = 864 ms (tempo de resposta)', { anchor: 'middle', size: 12.5, weight: 600, fill: C.verde });
  s += t(x0, 232, 'Leitura: a maior parte do tempo foi abrir a conexão HTTPS. O servidor respondeu rápido e a página era pequena.', { size: 12, fill: C.cinza, italic: true });
  return svg(w, h, s);
}

export function saturacao() {
  const w = 860, h = 320;
  const s = grafico(10, 10, 840, 300, {
    titulo: 'Carga crescente: throughput e tempo de resposta',
    eixoX: 'usuários', eixoY: 'valor relativo',
    legenda: [{ cor: C.azul, texto: 'throughput (req/s)' }, { cor: C.vermelho, texto: 'tempo de resposta (p95)', dash: '7 4' }],
    faixas: [{ de: 0, ate: 55, cor: C.verdeClaro, rotulo: 'escala' }, { de: 55, ate: 78, cor: C.laranjaClaro, rotulo: 'saturação' }, { de: 78, ate: 100, cor: C.vermelhoClaro, rotulo: 'ruptura' }],
    series: [
      { pontos: [[0, 0], [15, 20], [30, 40], [45, 58], [55, 68], [65, 72], [78, 73], [88, 62], [100, 45]], cor: C.azul, sw: 3 },
      { pontos: [[0, 12], [30, 13], [50, 15], [60, 22], [70, 36], [80, 58], [90, 78], [100, 92]], cor: C.vermelho, sw: 3, dash: '7 4' },
    ],
  });
  return svg(w, h, s);
}

export function correlacao() {
  const w = 860, h = 250;
  let s = '';
  s += caixa(20, 30, 230, 70);
  s += t(135, 58, 'POST Login', { anchor: 'middle', weight: 700, size: 15 });
  s += t(135, 80, 'usuário e senha do CSV', { anchor: 'middle', size: 12, fill: C.cinza });
  s += caixa(315, 30, 230, 70, { fill: '#fff', stroke: C.cinza });
  s += t(430, 55, 'Resposta do servidor', { anchor: 'middle', weight: 600 });
  s += t(430, 80, '{"token": "a1b2c3"}', { anchor: 'middle', mono: true, size: 13 });
  s += caixa(610, 30, 230, 70, { fill: C.laranjaClaro, stroke: C.laranja });
  s += t(725, 55, 'JSON Extractor', { anchor: 'middle', weight: 700 });
  s += t(725, 78, '$.token → ${token}', { anchor: 'middle', mono: true, size: 13 });
  s += seta(252, 65, 312, 65) + seta(547, 65, 607, 65);
  s += `<path d="M 725 102 L 725 150 L 547 150" fill="none" stroke="${C.cinza}" stroke-width="1.8" marker-end="url(#seta)"/>`;
  s += caixa(315, 128, 230, 92, { fill: C.verdeClaro, stroke: C.verde });
  s += t(430, 152, 'GET Pedidos', { anchor: 'middle', weight: 700, size: 15 });
  s += t(430, 175, 'Header Manager:', { anchor: 'middle', size: 12, fill: C.cinza });
  s += t(430, 197, 'Authorization: Token ${token}', { anchor: 'middle', mono: true, size: 12.5 });
  s += t(20, 160, 'Se o extrator não achar o valor,', { size: 12, fill: C.cinza });
  s += t(20, 178, 'a variável recebe o padrão', { size: 12, fill: C.cinza });
  s += t(20, 198, 'token_NAO_ENCONTRADO', { size: 12, mono: true, fill: C.vermelho });
  s += t(20, 218, 'e a próxima chamada volta 401.', { size: 12, fill: C.cinza });
  return svg(w, h, s);
}

export function sessaoCookie() {
  const w = 860, h = 330;
  const xa = 170, xb = 690;
  let s = '';
  s += caixa(xa - 110, 14, 220, 44);
  s += t(xa, 42, 'Thread do JMeter', { anchor: 'middle', weight: 700 });
  s += caixa(xb - 110, 14, 220, 44, { fill: C.cinzaClaro, stroke: C.cinza });
  s += t(xb, 42, 'Servidor', { anchor: 'middle', weight: 700 });
  s += linha(xa, 58, xa, 318, { dash: '4 4' }) + linha(xb, 58, xb, 318, { dash: '4 4' });
  const msg = (y, ida, texto, sub) => {
    let r = ida ? seta(xa + 4, y, xb - 4, y, { azul: true, cor: C.azul }) : seta(xb - 4, y, xa + 4, y);
    r += t((xa + xb) / 2, y - 8, texto, { anchor: 'middle', weight: 600, size: 13 });
    if (sub) r += t((xa + xb) / 2, y + 17, sub, { anchor: 'middle', mono: true, size: 12, fill: C.cinza });
    return r;
  };
  s += msg(92, true, '1. POST /login', 'usuario=aluno01&senha=******');
  s += msg(150, false, '2. 302 Found', 'Set-Cookie: JSESSIONID=8F2A...');
  s += caixa(18, 168, 150, 54, { fill: C.laranjaClaro, stroke: C.laranja });
  s += linhas(93, 190, ['Cookie Manager', 'guarda o cookie'], { anchor: 'middle', size: 12, passo: 18 });
  s += msg(240, true, '3. GET /pedidos', 'Cookie: JSESSIONID=8F2A...');
  s += msg(298, false, '4. 200 OK', 'página com "Sair" e "Meus pedidos"');
  return svg(w, h, s);
}

export function recursosEmbutidos() {
  const w = 860, h = 300;
  let s = '';
  s += caixa(20, 110, 190, 80);
  s += t(115, 140, 'GET Home', { anchor: 'middle', weight: 700, size: 15 });
  s += t(115, 162, 'HTML da página', { anchor: 'middle', size: 12, fill: C.cinza });
  s += caixa(255, 95, 170, 110, { fill: C.laranjaClaro, stroke: C.laranja });
  s += linhas(340, 125, ['O JMeter lê o HTML', 'e acha CSS, JS', 'e imagens'], { anchor: 'middle', size: 12.5, passo: 19 });
  s += seta(212, 150, 252, 150);
  const arquivos = ['style.css', 'app.js', 'logo.png', 'banner.jpg', 'fonte.woff2', 'icone.svg'];
  arquivos.forEach((a, i) => {
    const y = 22 + i * 45;
    s += seta(427, 150, 512, y + 16, { cor: '#9aa1aa', sw: 1.3 });
    s += caixa(515, y, 160, 32, { fill: C.verdeClaro, stroke: C.verde, r: 5, sw: 1 });
    s += t(595, y + 21, a, { anchor: 'middle', mono: true, size: 12.5 });
  });
  s += caixa(700, 95, 145, 110, { fill: '#fff', stroke: C.cinza, dash: true });
  s += linhas(772, 125, ['Parallel downloads', 'Number = 6', 'como o navegador'], { anchor: 'middle', size: 12.5, passo: 19 });
  return svg(w, h, s);
}

export function familiasStatus() {
  const w = 860, h = 175;
  const fam = [
    ['1xx', 'Informativo', 'raro em teste', C.cinzaClaro, C.cinza],
    ['2xx', 'Sucesso', 'confira o corpo', C.verdeClaro, C.verde],
    ['3xx', 'Redirecionamento', 'login, cache 304', C.azulClaro, C.azul],
    ['4xx', 'Erro do pedido', 'script, massa, sessão', C.laranjaClaro, C.laranja],
    ['5xx', 'Erro do servidor', 'gargalo, falha', C.vermelhoClaro, C.vermelho],
  ];
  let s = '';
  fam.forEach(([cod, nome, dica, cor, borda], i) => {
    const x = 15 + i * 168;
    s += caixa(x, 15, 158, 96, { fill: cor, stroke: borda });
    s += t(x + 79, 46, cod, { anchor: 'middle', weight: 700, size: 22, fill: borda });
    s += t(x + 79, 70, nome, { anchor: 'middle', weight: 600, size: 13 });
    s += t(x + 79, 92, dica, { anchor: 'middle', size: 11.5, fill: C.cinza });
  });
  s += `<rect x="183" y="124" width="326" height="30" rx="6" fill="${C.verde}"/>`;
  s += t(346, 144, 'JMeter marca sucesso (200 a 399)', { anchor: 'middle', fill: '#fff', weight: 600 });
  s += `<rect x="519" y="124" width="326" height="30" rx="6" fill="${C.vermelho}"/>`;
  s += t(682, 144, 'JMeter marca falha (400 em diante)', { anchor: 'middle', fill: '#fff', weight: 600 });
  return svg(w, h, s);
}

export function assinaturasDefeitos() {
  const w = 900, h = 520;
  const pw = 438, ph = 245;
  const paineis = [
    {
      titulo: 'Memory leak (soak)', eixoX: 'horas', eixoY: 'valor relativo',
      legenda: [{ cor: C.laranja, texto: 'memória' }, { cor: C.vermelho, texto: 'tempo de resposta', dash: '7 4' }],
      series: [
        { pontos: [[0, 20], [8, 34], [9, 22], [18, 38], [19, 27], [28, 44], [29, 33], [38, 50], [39, 40], [48, 57], [49, 47], [58, 64], [59, 55], [68, 71], [69, 63], [78, 78], [79, 71], [88, 84], [89, 79], [98, 88]], cor: C.laranja, sw: 2 },
        { pontos: [[0, 10], [40, 14], [70, 22], [90, 38], [98, 60]], cor: C.vermelho, sw: 2.6, dash: '7 4' },
      ],
      notas: [{ x: 50, y: 6, texto: 'a memória não volta ao patamar depois de cada coleta', size: 11 }],
    },
    {
      titulo: 'Pool de conexões esgotado', eixoX: 'usuários', eixoY: 'tempo de resposta',
      series: [{ pontos: [[0, 12], [45, 15], [50, 16], [52, 48], [70, 52], [72, 80], [100, 86]], cor: C.vermelho }],
      notas: [{ x: 51, y: 62, texto: 'degrau quando o pool acaba', size: 11, anchor: 'end' }],
    },
    {
      titulo: 'Pausa de garbage collection', eixoX: 'tempo', eixoY: 'tempo de resposta',
      series: [{ pontos: [[0, 18], [18, 20], [19, 70], [20, 20], [42, 19], [43, 72], [44, 20], [66, 21], [67, 74], [68, 21], [90, 20], [91, 73], [92, 20], [100, 19]], cor: C.vermelho, sw: 2 }],
      notas: [{ x: 50, y: 90, texto: 'picos em intervalos regulares, em todas as transações', size: 11 }],
    },
    {
      titulo: 'Load balancer com um nó ruim', eixoX: 'requisições', eixoY: 'erros',
      series: [],
    },
  ];
  let s = '';
  paineis.forEach((p, i) => {
    const x = 6 + (i % 2) * (pw + 12);
    const y = 6 + Math.floor(i / 2) * (ph + 14);
    s += grafico(x, y, pw, ph, p);
    if (i === 3) {
      const ox = x + 34, oy = y + ph - 26, larg = pw - 46;
      for (let k = 0; k < 15; k++) {
        const ruim = k % 3 === 2;
        const bx = ox + 8 + k * (larg - 16) / 15;
        const alt = ruim ? 120 : 14;
        s += `<rect x="${bx}" y="${oy - alt}" width="${(larg - 16) / 15 - 5}" height="${alt}" fill="${ruim ? C.vermelho : C.verde}" opacity="0.85"/>`;
      }
      s += t(x + pw / 2, y + 50, '1 em cada 3 requisições falha: um de três servidores', { anchor: 'middle', size: 11, fill: C.cinza });
    }
  });
  return svg(w, h, s);
}

// Janela no estilo da GUI do JMeter.
function janela(w, h, titulo) {
  let s = `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="6" fill="#f3f4f6" stroke="#9aa1aa"/>`;
  s += `<path d="M1 7 Q1 1 7 1 L${w - 7} 1 Q${w - 1} 1 ${w - 1} 7 L${w - 1} 30 L1 30 Z" fill="#2b3a4a"/>`;
  s += `<rect x="9" y="9" width="12" height="12" rx="2" fill="${C.vermelho}"/>`;
  s += t(30, 20, titulo, { fill: '#fff', size: 12 });
  s += t(w - 60, 20, '—   ☐   ✕', { fill: '#cfd6de', size: 12 });
  s += `<rect x="1" y="30" width="${w - 2}" height="24" fill="#e7eaee"/>`;
  ['File', 'Edit', 'Search', 'Run', 'Options', 'Tools', 'Help'].forEach((m, i) => {
    s += t(12 + [0, 38, 76, 128, 162, 222, 268][i], 47, m, { size: 12, fill: '#333' });
  });
  s += `<rect x="1" y="54" width="${w - 2}" height="32" fill="#f8f9fa" stroke="#dde1e6"/>`;
  for (let i = 0; i < 9; i++) s += `<rect x="${12 + i * 27}" y="62" width="18" height="16" rx="3" fill="#c5ccd4"/>`;
  s += `<path d="M ${12 + 9 * 27 + 6} 61 L ${12 + 9 * 27 + 20} 70 L ${12 + 9 * 27 + 6} 79 Z" fill="${C.verde}"/>`;
  return s;
}

const CORES_TIPO = {
  plano: '#7b8794', config: '#c9731d', threads: '#1f4e79', controle: '#6a4c93', sampler: '#3d7a34', assercao: '#b8423c', extrator: '#2c7f8f', timer: '#8a6d1f',
};

export function guiArvorePlano() {
  const w = 900, h = 610;
  let s = janela(w, h, 'smoke_blazedemo_compra.jmx (tests\\smoke) - Apache JMeter (5.6.3)');
  const arvore = [
    [0, 'Smoke completo - compra BlazeDemo', 'Test Plan', 'plano'],
    [1, 'Padroes de requisicao HTTP', 'HTTP Request Defaults', 'config'],
    [1, 'Gerenciador de cookies', 'HTTP Cookie Manager', 'config'],
    [1, 'Gerenciador de cache', 'HTTP Cache Manager', 'config'],
    [1, 'Smoke compra 1 usuario', 'Thread Group', 'threads', true],
    [2, 'Massa CSV', 'CSV Data Set Config', 'config'],
    [2, 'Compra completa', 'Transaction Controller', 'controle'],
    [3, 'GET Home', 'HTTP Request', 'sampler'],
    [4, 'Assercao codigo 200', 'Response Assertion', 'assercao'],
    [4, 'SLA 4000 ms', 'Duration Assertion', 'assercao'],
    [4, 'Home visivel', 'Response Assertion', 'assercao'],
    [3, 'Think time', 'Uniform Random Timer', 'timer'],
    [3, 'POST Buscar voos', 'HTTP Request', 'sampler'],
    [4, 'Assercao codigo 200', 'Response Assertion', 'assercao'],
    [4, 'SLA 4000 ms', 'Duration Assertion', 'assercao'],
    [4, 'Voos encontrados', 'Response Assertion', 'assercao'],
    [4, 'Extrai flight', 'Regular Expression Extractor', 'extrator'],
    [4, 'Extrai price', 'Regular Expression Extractor', 'extrator'],
    [4, 'Extrai airline', 'Regular Expression Extractor', 'extrator'],
    [3, 'Think time', 'Uniform Random Timer', 'timer'],
    [3, '+ POST Escolher voo', 'HTTP Request', 'sampler'],
    [3, 'Think time', 'Uniform Random Timer', 'timer'],
    [3, '+ POST Confirmar compra', 'HTTP Request', 'sampler'],
  ];
  const xa = 1, ya = 87, wa = 468, ha = h - ya - 2;
  s += `<rect x="${xa}" y="${ya}" width="${wa}" height="${ha}" fill="#fff" stroke="#dde1e6"/>`;
  arvore.forEach(([nivel, nome, tipo, cat, sel], i) => {
    const y = ya + 20 + i * 21.5;
    const x = 14 + nivel * 20;
    if (sel) s += `<rect x="${x + 16}" y="${y - 13}" width="${nome.length * 7 + 10}" height="18" fill="#cfe0f3" stroke="${C.azul}" stroke-width="0.8"/>`;
    s += `<rect x="${x}" y="${y - 10}" width="11" height="11" rx="2" fill="${CORES_TIPO[cat]}"/>`;
    s += t(x + 20, y, nome, { size: 12.2, weight: sel ? 600 : 400 });
    s += t(wa - 10, y, tipo, { size: 10.5, fill: '#8a929c', anchor: 'end', italic: true });
  });
  const xp = wa + 14;
  s += t(xp, ya + 26, 'Thread Group', { size: 17, weight: 600 });
  const campo = (y, rotulo, valor, larg = 190) =>
    t(xp, y, rotulo, { size: 12 }) +
    `<rect x="${xp + 205}" y="${y - 14}" width="${larg}" height="20" fill="#fff" stroke="#b9c0c8"/>` +
    t(xp + 211, y + 1, valor, { size: 12, mono: true });
  s += campo(ya + 62, 'Name:', 'Smoke compra 1 usuario');
  s += t(xp, ya + 100, 'Action to be taken after a Sampler error', { size: 12, weight: 600 });
  s += `<circle cx="${xp + 7}" cy="${ya + 118}" r="5.5" fill="#fff" stroke="#555"/><circle cx="${xp + 7}" cy="${ya + 118}" r="2.8" fill="#333"/>`;
  s += t(xp + 18, ya + 122, 'Continue', { size: 12 });
  s += `<rect x="${xp - 4}" y="${ya + 140}" width="${w - xp - 10}" height="206" fill="none" stroke="#c9ced5" rx="4"/>`;
  s += t(xp + 6, ya + 160, 'Thread Properties', { size: 12, weight: 600 });
  s += campo(ya + 190, 'Number of Threads (users):', '${__P(threads,1)}');
  s += campo(ya + 222, 'Ramp-up period (seconds):', '${__P(rampup,1)}');
  s += campo(ya + 254, 'Loop Count:', '${__P(loops,1)}');
  const caixaMarca = (y, rotulo, marcado) =>
    `<rect x="${xp + 2}" y="${y - 11}" width="12" height="12" fill="#fff" stroke="#555"/>` +
    (marcado ? `<path d="M ${xp + 4} ${y - 5} L ${xp + 7} ${y - 1} L ${xp + 13} ${y - 10}" fill="none" stroke="#222" stroke-width="1.8"/>` : '') +
    t(xp + 22, y, rotulo, { size: 12 });
  s += caixaMarca(ya + 286, 'Same user on each iteration', true);
  s += caixaMarca(ya + 312, 'Delay Thread creation until needed', false);
  s += caixaMarca(ya + 338, 'Specify Thread lifetime', false);
  s += `<rect x="${xp - 4}" y="${ya + 372}" width="${w - xp - 10}" height="118" fill="${C.azulClaro}" stroke="${C.azul}" rx="6"/>`;
  s += linhas(xp + 8, ya + 395, [
    'O CLI troca os valores sem editar o plano:',
    '-Jthreads=1  -Jrampup=1  -Jloops=1',
    'Cada cor na árvore marca um tipo de elemento.',
    'Assertions e extratores ficam dentro do sampler',
    'que eles validam ou leem.',
  ], { size: 12, passo: 19 });
  return svg(w, h, s);
}

export function guiHttpAvancado() {
  const w = 900, h = 470;
  let s = janela(w, h, 'HTTP Request - aba Advanced');
  const x0 = 16;
  s += t(x0, 114, 'HTTP Request', { size: 17, weight: 600 });
  s += t(x0, 140, 'Name:', { size: 12 });
  s += `<rect x="${x0 + 50}" y="126" width="300" height="20" fill="#fff" stroke="#b9c0c8"/>` + t(x0 + 56, 141, 'GET Home', { size: 12, mono: true });
  s += `<rect x="${x0}" y="158" width="70" height="24" fill="#e7eaee" stroke="#b9c0c8"/>` + t(x0 + 35, 175, 'Basic', { size: 12, anchor: 'middle' });
  s += `<rect x="${x0 + 70}" y="158" width="90" height="24" fill="#fff" stroke="${C.azul}" stroke-width="1.5"/>` + t(x0 + 115, 175, 'Advanced', { size: 12, anchor: 'middle', weight: 600 });
  s += `<rect x="${x0}" y="182" width="${w - 2 * x0}" height="${h - 196}" fill="#fff" stroke="#b9c0c8"/>`;
  const quadro = (x, y, larg, alt, titulo, destaque) =>
    `<rect x="${x}" y="${y}" width="${larg}" height="${alt}" rx="4" fill="${destaque ? '#fdf6ec' : 'none'}" stroke="${destaque ? C.laranja : '#c9ced5'}" stroke-width="${destaque ? 2 : 1}"/>` +
    `<rect x="${x + 10}" y="${y - 9}" width="${titulo.length * 6.8 + 10}" height="16" fill="#fff"/>` + t(x + 15, y + 3, titulo, { size: 11.5, weight: 600 });
  s += quadro(x0 + 12, 202, 300, 50, 'Client implementation');
  s += t(x0 + 26, 236, 'Implementation:', { size: 12 }) + `<rect x="${x0 + 130}" y="222" width="140" height="20" fill="#fff" stroke="#b9c0c8"/>` + t(x0 + 136, 237, 'HttpClient4  ▾', { size: 12 });
  s += quadro(x0 + 330, 202, 520, 50, 'Timeouts (milliseconds)');
  s += t(x0 + 345, 236, 'Connect:', { size: 12 }) + `<rect x="${x0 + 405}" y="222" width="120" height="20" fill="#fff" stroke="#b9c0c8"/>`;
  s += t(x0 + 545, 236, 'Response:', { size: 12 }) + `<rect x="${x0 + 610}" y="222" width="120" height="20" fill="#fff" stroke="#b9c0c8"/>`;
  s += quadro(x0 + 12, 276, w - 2 * x0 - 24, 128, 'Embedded Resources from HTML Files', true);
  const marca = (x, y, rotulo) =>
    `<rect x="${x}" y="${y - 11}" width="12" height="12" fill="#fff" stroke="#555"/><path d="M ${x + 2} ${y - 5} L ${x + 5} ${y - 1} L ${x + 11} ${y - 10}" fill="none" stroke="#222" stroke-width="1.8"/>` + t(x + 20, y, rotulo, { size: 12.5, weight: 600 });
  s += marca(x0 + 28, 308, 'Retrieve All Embedded Resources');
  s += marca(x0 + 330, 308, 'Parallel downloads. Number:');
  s += `<rect x="${x0 + 548}" y="294" width="50" height="20" fill="#fff" stroke="#b9c0c8"/>` + t(x0 + 556, 309, '6', { size: 12.5, mono: true, weight: 700 });
  s += t(x0 + 28, 344, 'URLs must match:', { size: 12 }) + `<rect x="${x0 + 160}" y="330" width="${w - 2 * x0 - 190}" height="20" fill="#fff" stroke="#b9c0c8"/>`;
  s += t(x0 + 166, 345, 'https?://([\\w-]+\\.)?blazedemo\\.com/.*', { size: 12, mono: true });
  s += t(x0 + 28, 378, 'URLs must not match:', { size: 12 }) + `<rect x="${x0 + 160}" y="364" width="${w - 2 * x0 - 190}" height="20" fill="#fff" stroke="#b9c0c8"/>`;
  s += t(x0 + 28, 438, 'Abaixo ficam Source address, Proxy Server e Optional Tasks, que este laboratório não usa.', { size: 11.5, fill: C.cinza, italic: true });
  return svg(w, h, s);
}

export function pedidoHttp() {
  const w = 860, h = 280;
  let s = '';
  s += caixa(20, 20, 400, 240, { fill: '#fff', stroke: C.azul, r: 2 });
  s += t(40, 48, 'Pedido', { weight: 700, size: 15, fill: C.azul });
  s += linhas(40, 78, [
    'POST /reserve.php HTTP/1.1',
    'Host: blazedemo.com',
    'Content-Type: application/x-www-form-urlencoded',
    '',
    'fromPort=Paris&toPort=Buenos+Aires',
  ], { mono: true, size: 12, passo: 22 });
  s += caixa(440, 20, 400, 240, { fill: '#fff', stroke: C.verde, r: 2 });
  s += t(460, 48, 'Resposta', { weight: 700, size: 15, fill: C.verde });
  s += linhas(460, 78, [
    'HTTP/1.1 200 OK',
    'Content-Type: text/html; charset=UTF-8',
    '',
    '<html> ... lista de voos ... </html>',
  ], { mono: true, size: 12, passo: 22 });
  s += t(430, 268, 'O código 200 não prova que a lista de voos veio certa. A assertion lê o corpo.', { anchor: 'middle', size: 12, fill: C.cinza, italic: true });
  return svg(w, h, s);
}

export function modeloCarga() {
  const w = 860, h = 250;
  let s = '';
  s += caixa(20, 20, 400, 200, { fill: C.azulClaro, stroke: C.azul, r: 2 });
  s += t(220, 50, 'Modelo fechado', { anchor: 'middle', weight: 700, size: 16 });
  s += linhas(40, 84, [
    'Quantidade fixa de threads.',
    'A thread espera a resposta.',
    'Se o servidor trava, a taxa cai.',
    'Thread Group clássico do JMeter.',
  ], { size: 13, passo: 26 });
  s += caixa(440, 20, 400, 200, { fill: C.laranjaClaro, stroke: C.laranja, r: 2 });
  s += t(640, 50, 'Modelo aberto', { anchor: 'middle', weight: 700, size: 16 });
  s += linhas(460, 84, [
    'Taxa de chegada combinada.',
    'Pedido novo entra mesmo com atraso.',
    'A fila cresce se o servidor atrasa.',
    'O plano precisa dizer qual modelo usa.',
  ], { size: 13, passo: 26 });
  return svg(w, h, s);
}

export function arvoreMinima() {
  const w = 860, h = 280;
  const itens = [
    [0, 'Test Plan'],
    [1, 'HTTP Request Defaults'],
    [1, 'HTTP Cookie Manager'],
    [1, 'HTTP Cache Manager'],
    [1, 'Thread Group'],
    [2, 'CSV Data Set Config'],
    [2, 'HTTP Request  ·  GET Home'],
    [3, 'Response Assertion'],
    [2, 'Uniform Random Timer'],
  ];
  let s = '';
  itens.forEach(([nivel, nome], i) => {
    const y = 28 + i * 26;
    const x = 40 + nivel * 28;
    s += `<rect x="${x}" y="${y - 12}" width="10" height="10" fill="${C.azul}"/>`;
    s += t(x + 18, y, nome, { size: 14, mono: nome.startsWith('HTTP') || nome.startsWith('CSV') || nome.startsWith('Uniform') || nome.startsWith('Response') || nome.startsWith('Thread') || nome.startsWith('Test') });
  });
  s += t(520, 80, 'Defaults: host, porta, protocolo', { size: 13, fill: C.cinza });
  s += t(520, 110, 'Cookie: sessão da thread', { size: 13, fill: C.cinza });
  s += t(520, 140, 'CSV: massa da jornada', { size: 13, fill: C.cinza });
  s += t(520, 170, 'Assertion: código e texto', { size: 13, fill: C.cinza });
  s += t(520, 200, 'Timer: think time', { size: 13, fill: C.cinza });
  return svg(w, h, s);
}

export function leituraPercentil() {
  const w = 860, h = 260;
  let s = grafico(10, 10, 840, 240, {
    titulo: 'Tempos ordenados de uma transação',
    eixoX: 'amostras, da mais rápida à mais lenta',
    eixoY: 'tempo',
    series: [{ pontos: [[0, 18], [20, 22], [40, 26], [60, 32], [75, 40], [85, 52], [92, 68], [97, 82], [100, 96]], cor: C.azul, sw: 3 }],
    referencias: [
      { v: 32, rotulo: 'p50', cor: C.verde },
      { v: 52, rotulo: 'p95', cor: C.laranja },
      { v: 82, rotulo: 'p99', cor: C.vermelho },
    ],
  });
  return svg(w, h, s);
}

export const figuras = {
  guiArvorePlano,
  guiHttpAvancado,
  cicloTrabalho,
  estruturaRepositorio,
  perfisCarga,
  rampaPlato,
  linhaTempoRequisicao,
  saturacao,
  correlacao,
  sessaoCookie,
  recursosEmbutidos,
  familiasStatus,
  assinaturasDefeitos,
  pedidoHttp,
  modeloCarga,
  arvoreMinima,
  leituraPercentil,
};
