# Guia didático: Exemplos para planos de testes de performance

Material de referência para estruturar planos de testes de performance, especialmente em **JMeter**. Reúne os exemplos dos slides e amplia com padrões atuais de mercado.

Voltar ao [índice da documentação](README.md).

Cada estratégia abaixo tem uma pasta em `examples/` com um plano pronto e a pasta equivalente em `tests/` para os próximos projetos. Os comandos estão em [como_rodar_exemplos.md](como_rodar_exemplos.md).

## 1. Objetivos

- **Do slide (base):** *"Simulação de carga gradativa buscando alcançar o momento de degradação da infraestrutura, possibilitando assim a identificação de gargalos."*
- **Exemplos adicionais de mercado:**
  - **Estabelecer baseline (linha de base):** registrar latência (`p50`, `p95`, `p99`), throughput e taxa de erro com carga mínima/controlada para comparar futuras releases.
  - **Validar SLA / SLO em pico esperado:** confirmar se o sistema atende aos limites de tempo de resposta e disponibilidade sob o tráfego normal de pico.
  - **Descobrir o ponto de ruptura (*breakpoint*):** elevar a carga progressivamente até observar saturação ou falhas em cascata.
  - **Avaliar resiliência a picos repentinos:** medir sobrevivência, *autoscaling* e recuperação após saltos bruscos de usuários.
  - **Detectar degradação de longo prazo:** identificar vazamento de memória, esgotamento de *connection pool* ou acúmulo de logs em execuções prolongadas.
  - **Validar regressão em CI/CD:** rodar um gate rápido de fumaça/carga antes de promover builds.

## 2. Estratégias de performance

- **Do slide (base):** *"Usuários simultâneos: Muitos usuários acessando em curto período de tempo."*
- **Padrões e estratégias atuais (com formato de referência):**
  - **Smoke test (fumaça):** carga mínima por poucos minutos para validar script, massa, autenticação e *baseline* inicial. Exemplo: `examples/smoke/smoke_blazedemo.jmx`.
  - **Average-load test (carga média / sustentada):** *ramp-up* gradual até o tráfego esperado, platô constante e *ramp-down*, avaliando estabilidade e SLAs. Exemplo: `examples/load/load_jpetstore.jmx`.
  - **Stress test (estresse):** carga acima do pico esperado, com *ramp-up* escalonado, para observar saturação, filas e modo de falha. Exemplo: `examples/stress/stress_demoblaze.jmx`.
  - **Spike test (pico / rajada):** salto quase imediato para volume muito alto por janela curta, seguido de queda e observação de recuperação. Exemplo: `examples/spike/spike_quickpizza.jmx`.
  - **Breakpoint / capacity test (capacidade / limite):** subida contínua até violação de *thresholds* ou queda do serviço, apoiando dimensionamento. Exemplo: `examples/breakpoint/breakpoint_restful_booker.jmx`.
  - **Soak / endurance test (resistência):** carga moderada/média mantida por horas para expor efeitos cumulativos. Exemplo: `examples/soak/soak_gatling_ecomm.jmx`.
  - **Modelo aberto vs. fechado:** além de *threads* simultâneas, modele também taxas de chegada (*RPS* / iterações por segundo) quando o objetivo for refletir demanda real.

Os exemplos deste repositório usam carga baixa porque os sites são públicos e compartilhados. A tabela de pastas está em [estrutura_repositorio.md](estrutura_repositorio.md).

## 3. Duração do teste

- **Do slide (base):** *"Bateria de teste: aproximadamente 30 minutos."*
- **Referências práticas de duração por estratégia:**
  - **Smoke / validação:** poucos minutos (ex.: 2–5 min). O exemplo do repositório usa 1 usuário e 1 volta, só para validar o script.
  - **Carga média / *load*:** tipicamente 15–60 min, incluindo aquecimento e estabilização. O exemplo usa 40 segundos para estudo.
  - **Estresse / *breakpoint*:** 30–120 min, ou até atingir o critério de parada definido. Os exemplos usam menos de 1 minuto.
  - **Pico / *spike*:** janela curta de burst + janela de recuperação. O exemplo dispara o pico depois de 15 segundos.
  - **Soak / resistência:** de algumas horas a 24h+, conforme o risco e o SLA. O exemplo usa 60 segundos para estudo.
- **Boas práticas:** inclua *ramp-up* para evitar *thundering herd* artificial, platô estável e janela de recuperação após reduzir a carga.

Quando o alvo for um sistema seu, aumente a duração até os valores de mercado acima. Nos sites de `examples/`, mantenha a duração curta.

## 4. Cenário de teste

Um plano de teste pode ter **um ou mais cenários**, por exemplo jornadas ponderadas por perfil de tráfego.

- **Do slide (Cenário de teste 1):** *"Usuário navegador: abrir home, acessar categorias diferentes, acessar produtos diferentes."* Esse fluxo aparece no exemplo de load do JPetStore.
- **Outros exemplos de cenários:**
  - **Cenário 2 — Busca e filtro:** carregar home, buscar termo, aplicar filtros e paginar resultados. O smoke do BlazeDemo cobre a busca de voos.
  - **Cenário 3 — Autenticação e consulta:** login, uso de token e leitura de perfil ou pedidos. O spike da QuickPizza faz login e reutiliza o token.
  - **Cenário 4 — Escrita / checkout (ambiente controlado):** adicionar item, calcular frete/imposto, simular reserva ou envio de pedido.
  - **Cenário 5 — Integração / API pura:** chamadas REST encadeadas com correlação de IDs e validação de *payload*. Os exemplos de stress, soak e breakpoint seguem esse formato.
- **Dica de modelagem:** separe cenários em *Thread Groups* ou controladores nomeados, use massa de dados isolada por thread quando houver risco de contenção e valide percentis (`p95`/`p99`) e taxa de erro por transação.

## 5. Configurações iniciais

- **Do slide (base):** *"Entre um passo e outro iremos adicionar um think time de 10 a 30 segundos."*
- Nos exemplos didáticos o think time é menor, entre 0,3 e 1,5 segundo, para o laboratório terminar rápido. Em um teste real de navegação, use a faixa de 10 a 30 segundos do slide.
- **Checklist recomendado antes da execução:**
  - **Timers / *think time*:** use atrasos realistas, como *Uniform Random Timer* ou *Gaussian Random Timer*, para não martelar o servidor sem pausa.
  - **Execução e ouvintes:** rode em modo CLI (`-n`), desative ouvintes pesados como *View Results Tree* e salve em `.jtl`/`.csv`.
  - **Dados e correlação:** CSVs anonimizados, *Cookie Manager*, *Cache Manager* quando fizer sentido e *Headers* parametrizados. O passo a passo está em [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).
  - **Critérios de aceite (*thresholds*):** defina limites de `p95`/`p99`, *throughput* mínimo e erro aceitável antes de iniciar.
  - **Observabilidade:** monitore CPU, memória, *connection pools*, filas e logs no lado do servidor junto com as métricas do cliente.
  - **Calibração do gerador:** garanta que a máquina do JMeter não seja o gargalo de rede, CPU ou heap.

## Fontes de referência

- [Grafana Labs — Types of load testing](https://grafana.com/load-testing/types-of-load-testing/)
- [QASkills.sh — Load vs Stress vs Soak vs Spike Testing (2026 Guide)](https://qaskills.sh/blog/load-vs-stress-vs-soak-vs-spike-testing-2026)
- [RadView — 4 Types of Load Testing: Load, Stress, Capacity & Soak Explained](https://www.radview.com/performance_testing/4-types-of-load-testing-and-when-each-should-be-used/)
- [The Testing Academy — Types of Performance Testing](https://app.thetestingacademy.com/blog/types-of-performance-testing)
- [Grafana k6 Documentation](https://grafana.com/docs/k6/latest/)
- [Apache JMeter User's Manual](https://jmeter.apache.org/usermanual/index.html)
