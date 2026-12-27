# Estratégias e planos de teste

Um teste de performance começa pela pergunta. A estratégia é o desenho da carga que responde essa pergunta. Este capítulo apresenta os objetivos possíveis, as seis estratégias do laboratório, a duração, o cenário e as configurações que precisam estar decididas antes da execução.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de escolher a estratégia certa para a pergunta do teste, justificar a duração e descrever o cenário com think time e critério de aceite.

Cada estratégia abaixo tem uma pasta em `examples/` com um plano pronto e a pasta equivalente em `tests/` para os próximos projetos. Os comandos estão em [como_rodar_exemplos.md](como_rodar_exemplos.md).

## 1. Objetivos possíveis de um teste

A carga gradativa serve para achar o momento em que a infraestrutura degrada e o gargalo aparece. Esse é um objetivo. Há outros, e cada um pede um desenho diferente:

| Objetivo | Pergunta | Estratégia típica |
| --- | --- | --- |
| Baseline | Qual é o resultado de referência desta versão? | Smoke e load curto |
| Validar SLA no pico esperado | O sistema atende tempo e erro na carga combinada? | Load |
| Achar o ponto de ruptura | Em que carga o sistema deixa de atender? | Stress ou breakpoint |
| Resistir a uma rajada | O sistema sobrevive e se recupera de um salto de usuários? | Spike |
| Degradar com o tempo | Memória, pool ou log pioram ao longo de horas? | Soak |
| Gate de regressão | A build nova piorou o smoke ou o load curto? | Smoke no CI |

Escreva o objetivo numa frase mensurável, como no [modelo de plano](modelo_plano_de_teste.md). “Ver se o sistema aguenta” não é objetivo.

## 2. Estratégias de performance

Cada estratégia responde a uma pergunta diferente. Usar stress quando a pergunta era “o sistema atende o pico esperado?” produz um número que ninguém pediu.

| Estratégia | Nome em português | Pergunta | Exemplo |
| --- | --- | --- | --- |
| Smoke | Teste de fumaça | O script, a massa e o ambiente funcionam? | `examples/smoke/smoke_blazedemo.jmx` |
| Load | Teste de carga | O SLA se mantém na carga esperada? | `examples/load/load_jpetstore.jmx` |
| Stress | Teste de estresse | O que acontece acima do pico esperado? | `examples/stress/stress_demoblaze.jmx` |
| Spike | Teste de pico | O sistema aguenta e se recupera de uma rajada? | `examples/spike/spike_quickpizza.jmx` |
| Soak | Continuidade ou resistência | O sistema se mantém estável por horas? | `examples/soak/soak_gatling_ecomm.jmx` |
| Breakpoint | Capacidade ou ponto de ruptura | Em que degrau o sistema deixa de atender? | `examples/breakpoint/breakpoint_restful_booker.jmx` |

- **Smoke:** carga mínima, em geral 1 usuário, para validar script, massa, autenticação e um baseline inicial.
- **Load:** ramp-up até o tráfego esperado, platô constante e ramp-down. O SLA se mede no platô.
- **Stress:** carga acima do pico esperado, em degraus, para observar saturação, fila e modo de falha.
- **Spike:** salto quase imediato para um volume alto, janela curta, queda e observação da recuperação.
- **Breakpoint:** subida contínua até violar o critério ou o serviço cair. Apoia o dimensionamento.
- **Soak:** carga média mantida por horas, para expor efeito cumulativo.

Os quatro tipos mais usados no mercado são carga, estresse, pico e continuidade. O smoke vem antes deles para validar o script. O breakpoint é uma variação do estresse que sobe até achar o limite.

Além de threads simultâneas, o plano pode medir taxa de chegada. O Thread Group clássico é modelo fechado. A diferença está em [fundamentos_performance.md](fundamentos_performance.md) e o cálculo em [dimensionar_carga.md](dimensionar_carga.md).

Os exemplos deste repositório usam carga baixa porque os sites são públicos e compartilhados. A tabela de pastas está em [estrutura_repositorio.md](estrutura_repositorio.md).

## 3. Duração do teste

A duração de laboratório serve para aprender a ler o resultado. A duração de ambiente próprio serve para medir.

| Estratégia | Laboratório deste livro | Ambiente próprio |
| --- | --- | --- |
| Smoke | 1 usuário, 1 volta | 2 a 5 minutos |
| Load | 2 usuários, 40 s | 15 a 60 minutos, com platô estável |
| Stress | 3 usuários, 45 s | 30 a 120 minutos, ou até o critério de parada |
| Spike | pico depois de 15 s | rajada curta e janela de recuperação |
| Soak | 1 usuário, 60 s | algumas horas, conforme o risco |
| Breakpoint | degraus de 1, 2 e 3 usuários | degraus até degradar |

Uma bateria de load costuma ficar perto de 30 minutos quando o objetivo é estabilidade, e pode ir a 60 minutos quando o platô precisa mostrar tendência. Inclua ramp-up, para evitar que todos os usuários entrem no mesmo segundo, platô estável e uma janela depois de reduzir a carga.

Quando o alvo for um sistema da equipe, aumente a duração até os valores de ambiente próprio. Nos sites de `examples/`, mantenha a duração curta.

## 4. Cenário de teste

Um plano pode ter um ou mais cenários, ponderados pelo perfil de tráfego. Exemplos:

| Cenário | Jornada | Onde aparece neste livro |
| --- | --- | --- |
| Navegação | Abrir home, categorias e produtos | Load do JPetStore |
| Busca | Home, busca, lista de resultados | Smoke do BlazeDemo |
| Autenticação e consulta | Login, token, leitura de pedidos | Spike da QuickPizza |
| Escrita e checkout | Carrinho, reserva ou pedido, em ambiente controlado | Cenários completos de `tests/` |
| API pura | Chamadas REST encadeadas, com correlação de id | Stress, soak e breakpoint |

Separe cenários em Thread Groups ou controladores nomeados. Use massa isolada por thread quando houver risco de contenção. Valide p95, p99 e taxa de erro por transação, não só o total.

## 5. Configurações iniciais

Entre um passo e outro, o usuário real pausa. Em navegação, o think time fica entre 10 e 30 segundos. Nos exemplos didáticos a pausa é menor, entre 0,3 e 1,5 segundo, para o laboratório terminar. Em teste real de navegação, volte à faixa de 10 a 30 segundos.

Checklist antes da execução:

- Timers: Uniform Random Timer ou Gaussian Random Timer, para não martelar o servidor sem pausa.
- Execução: CLI (`-n`), View Results Tree desligado, resultado em `.jtl`.
- Dados e correlação: CSV anonimizado, Cookie Manager, Cache Manager quando fizer sentido, cabeçalhos parametrizados. Veja [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).
- Critério de aceite: p95, p99, throughput mínimo e erro máximo definidos antes de iniciar.
- Observabilidade: CPU, memória, pool, fila e log do servidor, junto com as métricas do cliente. O procedimento mínimo está em [analisar_resultados.md](analisar_resultados.md).
- Gerador: a máquina do JMeter não pode ser o gargalo de rede, CPU ou heap.

## Síntese

- Smoke valida o script. Load valida o SLA na carga esperada. Stress passa do pico. Spike mede a rajada. Soak mede o tempo. Breakpoint procura o limite.
- Duração de laboratório não se copia para teste real.
- Think time de navegação real fica entre 10 e 30 segundos.

## Para revisar

1. A equipe pergunta se o checkout atende o pico da Black Friday. Qual estratégia responde essa pergunta?
2. Por que o soak deste laboratório dura 60 segundos e o soak real dura horas?
3. O que muda no throughput se o think time de 15 segundos for retirado do plano?

## Referências

- Grafana Labs. *Types of load testing*. [https://grafana.com/load-testing/types-of-load-testing/](https://grafana.com/load-testing/types-of-load-testing/)
- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018. [https://istqb.org](https://istqb.org)
- Molyneux, I. *The Art of Application Performance Testing*. 2. ed. O'Reilly, 2014.
- Apache Software Foundation. *Apache JMeter User's Manual*. [https://jmeter.apache.org/usermanual/](https://jmeter.apache.org/usermanual/)
