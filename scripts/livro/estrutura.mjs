// Ordem do livro. Os textos continuam nos arquivos de docs/ e atividades/; aqui só se define a sequência e as figuras.

export const livro = {
  titulo: 'Testes de Performance com Apache JMeter',
  subtitulo: 'Livro didático do laboratório jmeter-labs-template',
  edicao: 'Edição de dezembro de 2026',
  apresentacao: 'docs/livro/apresentacao.md',
  saida: 'docs/livro/livro_testes_performance_jmeter.pdf',
  imagens: 'docs/livro/imagens',
};

export const partes = [
  {
    titulo: 'Primeiros passos',
    resumo: 'Entender o que o teste mede, preparar o laboratório e rodar o primeiro smoke.',
    capitulos: [
      { arquivo: 'docs/trilha_aprendizado.md' },
      { arquivo: 'docs/fundamentos_performance.md' },
      { arquivo: 'docs/pre_requisitos.md' },
      { arquivo: 'docs/estrutura_repositorio.md' },
      { arquivo: 'docs/uso_etico_sites_compartilhados.md' },
      { arquivo: 'docs/como_rodar_exemplos.md' },
      { arquivo: 'docs/executar_jmeter_cmd.md', titulo: 'Executar o JMeter pelo CMD' },
      { arquivo: 'docs/componentes_jmeter.md' },
      { arquivo: 'docs/montar_plano_na_gui.md' },
    ],
  },
  {
    titulo: 'Planejar o teste',
    resumo: 'Escolher a estratégia, escrever o plano no papel e justificar a carga.',
    capitulos: [
      { arquivo: 'docs/exemplos_plano_testes_performance.md', titulo: 'Estratégias e planos de teste' },
      { arquivo: 'docs/modelo_plano_de_teste.md' },
      { arquivo: 'docs/dimensionar_carga.md' },
    ],
  },
  {
    titulo: 'Construir o script',
    resumo: 'Massa de dados, correlação, sessão, gravação e jornadas completas.',
    capitulos: [
      { arquivo: 'docs/massa_csv_correlacao_assertions.md', titulo: 'CSV, correlação e assertions' },
      { arquivo: 'docs/sessao_login.md' },
      { arquivo: 'docs/guia_gravacao_jmeter_recording_controller.md', titulo: 'Gravação de requisições' },
      { arquivo: 'docs/recursos_estaticos.md' },
      { arquivo: 'docs/cenario_completo.md' },
      { arquivo: 'docs/como_rodar_testes.md' },
    ],
  },
  {
    titulo: 'Ler o resultado',
    resumo: 'Dashboard, indicadores, códigos HTTP e defeitos que a carga revela.',
    capitulos: [
      { arquivo: 'docs/analisar_resultados.md' },
      { arquivo: 'docs/indicadores_performance.md' },
      { arquivo: 'docs/status_http.md' },
      { arquivo: 'docs/defeitos_performance.md' },
    ],
  },
  {
    titulo: 'Operação e próximos passos',
    resumo: 'Hábitos de equipe, solução de problemas, plugins e automação.',
    capitulos: [
      { arquivo: 'docs/boas_praticas.md' },
      { arquivo: 'docs/troubleshooting.md', titulo: 'Solução de problemas (troubleshooting)' },
      { arquivo: 'docs/jmeter_plugins.md' },
      { arquivo: 'docs/avancado_ci_maven_taurus.md' },
      { arquivo: 'docs/referencias_repositorios.md' },
    ],
  },
];

export const posfacio = [
  { arquivo: 'docs/livro/glossario.md', titulo: 'Glossário' },
  { arquivo: 'docs/livro/referencias.md', titulo: 'Referências' },
];

export const apendices = [
  {
    letra: 'A',
    titulo: 'Atividades práticas',
    introducao: 'atividades/README.md',
    itens: [
      'atividades/01_preparar_laboratorio.md',
      'atividades/02_rodar_e_ler_smoke.md',
      'atividades/03_abrir_plano_na_gui.md',
      'atividades/04_comparar_estrategias.md',
      'atividades/05_csv_correlacao_assertions.md',
      'atividades/06_jornada_completa.md',
      'atividades/07_gravacao_e_limpeza.md',
      'atividades/08_dimensionar_carga.md',
      'atividades/09_plano_a_partir_do_modelo.md',
      'atividades/10_ciclo_completo.md',
      'atividades/11_relatorio_repetivel.md',
      'atividades/12_prova_de_autonomia.md',
    ],
  },
  {
    letra: 'B',
    titulo: 'Modelos de entrega',
    preencher: true,
    itens: [
      'atividades/modelos/diario.md',
      'atividades/modelos/relatorio.md',
      'atividades/modelos/checklist_autonomia.md',
    ],
  },
];

// secao: início do título da seção. A figura entra depois do primeiro parágrafo da seção.
export const figurasPorArquivo = {
  'docs/livro/apresentacao.md': [
    { secao: '## Como estudar', svg: 'cicloTrabalho', legenda: 'Ciclo de trabalho do teste. A seta tracejada indica que o resultado de uma rodada vira o baseline da seguinte. Observe que o smoke com 1 usuário vem antes de qualquer carga.' },
  ],
  'docs/fundamentos_performance.md': [
    { secao: '## 4. Anatomia', svg: 'pedidoHttp', legenda: 'Pedido e resposta HTTP de uma busca no BlazeDemo. O código 200 vem na primeira linha da resposta. O corpo ainda precisa ser validado pela assertion de texto.' },
    { secao: '## 5. Carga', svg: 'modeloCarga', legenda: 'Modelo fechado e modelo aberto. No fechado, a thread espera a resposta. No aberto, a chegada continua mesmo com o servidor lento.' },
  ],
  'docs/estrutura_repositorio.md': [
    { secao: '## Pastas', svg: 'estruturaRepositorio', legenda: 'Pastas do repositório agrupadas pelo uso: aprender, construir e executar. data/ e config/ alimentam os planos; scripts/ grava o resultado em results/ e reports/.' },
  ],
  'docs/componentes_jmeter.md': [
    { secao: '## 1. A árvore', svg: 'guiArvorePlano', legenda: 'Representação da GUI com o smoke completo aberto. A cor do quadrado indica o tipo do elemento. Assertions e extratores ficam dentro do sampler que eles leem.' },
  ],
  'docs/montar_plano_na_gui.md': [
    { secao: '## 2. Elementos mínimos', svg: 'arvoreMinima', legenda: 'Conjunto mínimo de um plano HTTP com sessão. O host fica nos defaults; o sampler guarda só o caminho e o nome da transação.' },
  ],
  'docs/exemplos_plano_testes_performance.md': [
    { secao: '## 2. Estratégias', svg: 'perfisCarga', legenda: 'Perfil de usuários ao longo do tempo em cada estratégia. Compare a altura do platô e a duração: o soak se mede em horas; o spike, numa janela curta.' },
  ],
  'docs/dimensionar_carga.md': [
    { secao: '## 3. Ramp-up', svg: 'rampaPlato', legenda: 'Ramp-up, platô e ramp-down de um load test. O SLA é medido no platô, depois que todas as threads já entraram.' },
  ],
  'docs/massa_csv_correlacao_assertions.md': [
    { secao: '## 2. Correlação', svg: 'correlacao', legenda: 'Correlação de token: o login devolve o valor, o extrator grava ${token} e o pedido seguinte reenvia o cabeçalho Authorization. Se a extração falhar, a variável recebe token_NAO_ENCONTRADO.' },
    { secao: '## 4. Como ler', html: 'tabelaJtl', legenda: 'Colunas principais de um resultado.jtl real do smoke completo, com 1 usuário. Compare Connect, Latency e elapsed da primeira amostra com as seguintes.' },
  ],
  'docs/sessao_login.md': [
    { secao: '## 3. Gerenciador do Cookie', svg: 'sessaoCookie', legenda: 'Sessão por cookie. O servidor devolve Set-Cookie no login; o Cookie Manager guarda o valor e a mesma thread o reenvia em GET /pedidos.' },
  ],
  'docs/recursos_estaticos.md': [
    { secao: '## 2. Configurar a home', svg: 'recursosEmbutidos', legenda: 'Recursos embutidos: o JMeter lê o HTML da home, encontra CSS, JS e imagens e baixa esses arquivos em paralelo, com Number = 6.' },
    { secao: '## 2. Configurar a home', svg: 'guiHttpAvancado', legenda: 'Representação da aba Advanced do HTTP Request. O quadro destacado marca Retrieve All Embedded Resources, Parallel downloads. Number: 6 e o filtro de domínio.' },
  ],
  'docs/analisar_resultados.md': [
    { secao: '## 1. Três artefatos', imagem: 'dashboard_resumo.png', legenda: 'Captura real do dashboard do smoke completo: APDEX e resumo de sucesso e falha. Use esta tela como ponto de partida, não como conclusão.' },
    { secao: '## 3. Percentis', svg: 'leituraPercentil', legenda: 'Leitura de percentil. A média pode parecer boa enquanto o p95 e o p99 mostram a cauda. O SLA deste laboratório se discute no p95.' },
    { secao: '## 3. Percentis', imagem: 'dashboard_estatisticas.png', legenda: 'Captura real da tabela Statistics do mesmo dashboard, com percentis, erro e throughput por transação. Leia linha a linha antes de olhar só o total.' },
  ],
  'docs/indicadores_performance.md': [
    { secao: '## 3. Tempo de resposta', svg: 'linhaTempoRequisicao', legenda: 'Connect, Latency e elapsed da amostra real GET Home. A maior parte do tempo foi abrir a conexão HTTPS; o download da página foi curto.' },
    { secao: '## 6. Como os indicadores', svg: 'saturacao', legenda: 'Carga crescente. Enquanto o sistema escala, o throughput sobe com os usuários. Na saturação o throughput para e o p95 dispara. Na ruptura surgem erro e queda.' },
  ],
  'docs/status_http.md': [
    { secao: '## 2. Famílias', svg: 'familiasStatus', legenda: 'Famílias de códigos HTTP e a regra do JMeter: 200 a 399 marcam sucesso da amostra; 400 em diante marcam falha. O corpo ainda precisa ser conferido.' },
  ],
  'docs/defeitos_performance.md': [
    { secao: '## 2. Visão geral', svg: 'assinaturasDefeitos', legenda: 'Assinaturas de quatro defeitos nos gráficos. Memory leak sobe aos poucos. Pool esgotado sobe em degrau. Pausa de GC gera picos regulares. Balanceador com um nó ruim falha em proporção fixa.' },
  ],
};

// Trecho do .jtl gerado pelo smoke de tests/smoke/smoke_blazedemo_compra.jmx com 1 usuário.
export const tabelaJtl = {
  colunas: ['label', 'responseCode', 'success', 'elapsed', 'Latency', 'Connect', 'bytes'],
  linhas: [
    ['GET Home', '200', 'true', '864', '857', '612', '4757'],
    ['POST Buscar voos', '200', 'true', '275', '254', '0', '7381'],
    ['POST Escolher voo', '200', 'true', '281', '271', '0', '6719'],
    ['POST Confirmar compra', '200', 'true', '296', '282', '0', '5780'],
    ['Compra completa', '200', 'true', '1716', '0', '612', '24637'],
  ],
  nota: 'Connect fica 0 depois da primeira requisição porque a conexão é reaproveitada. A linha Compra completa é o Transaction Controller: soma as quatro amostras e as pausas entre elas não entram no elapsed.',
};
