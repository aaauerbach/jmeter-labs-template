# Fundamentos de teste de performance

Este capítulo apresenta o vocabulário e o raciocínio que o restante do livro usa. Quem já trabalha com teste funcional encontra aqui a diferença de objetivo, de evidência e de critério de aceite.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- explicar o que um teste de performance mede e o que ele deixa de fora;
- distinguir teste funcional de teste de performance;
- descrever uma requisição HTTP do ponto de vista do JMeter;
- separar o que o cliente mede do que o servidor precisa mostrar;
- dizer por que um resultado só vale se puder ser repetido.

## 1. O que é performance de um sistema

Performance, neste livro, é a capacidade do sistema de responder dentro de um tempo combinado, com uma quantidade combinada de trabalho, usando os recursos disponíveis. A norma ISO/IEC 25010 chama essa característica de **eficiência de desempenho** e a divide em três partes:

| Subcaracterística | Pergunta | Exemplo de medida |
| --- | --- | --- |
| Comportamento temporal | Quanto tempo o usuário espera? | p95 do login abaixo de 800 ms |
| Utilização de recursos | Quanto o sistema consome para atender? | CPU, memória, disco, banda |
| Capacidade | Qual é o limite ainda aceitável? | 180 usuários simultâneos no pico |

Um sistema pode estar funcionalmente correto e ainda assim falhar em performance. O login devolve a página certa, mas em 9 segundos. O checkout grava o pedido, mas só atende 4 compras por segundo. O teste de performance existe para tornar esses limites visíveis antes do usuário real.

> **Definição.** Teste de performance é a medição do comportamento de um sistema sob condições especificadas de carga, dados e ambiente, comparada a um critério de aceite definido antes da execução.

## 2. Teste funcional e teste de performance

Os dois testes usam a mesma jornada. A pergunta muda.

| | Teste funcional | Teste de performance |
| --- | --- | --- |
| Pergunta | A função faz o que foi pedido? | A função continua fazendo isso no tempo combinado, com a carga combinada? |
| Carga típica | 1 usuário | Vários usuários, ou uma taxa de chegada |
| Evidência | Passou ou falhou | Tempo, erro, throughput e uso de recurso |
| Falha típica | Tela errada, regra quebrada | Lentidão, fila, timeout, erro sob carga |
| Critério | Resultado esperado | SLA, SLO e taxa de erro |

O smoke deste laboratório é o ponto de encontro: 1 usuário, jornada completa, assertion de código e de texto. Se o smoke falha, ainda não há teste de performance. Há um script quebrado.

A carga também revela defeito funcional. Dois usuários gravando o mesmo registro podem duplicar um pedido. Esse caso está em [defeitos_performance.md](defeitos_performance.md).

## 3. O que o JMeter faz

O Apache JMeter é um gerador de carga. Ele não abre o navegador e não desenha a página. Ele envia requisições HTTP, guarda a resposta, mede o tempo e aplica regras de sucesso.

Uma **thread** do JMeter representa um usuário virtual. Cada thread:

1. lê a massa, quando houver CSV;
2. envia a requisição;
3. espera a resposta, até o timeout;
4. aplica extratores e assertions;
5. espera o think time;
6. passa ao próximo passo da jornada.

O JMeter mede o tempo visto pelo cliente. Ele não renderiza JavaScript, não calcula layout e não substitui a monitoração do servidor. Por isso um teste completo junta três evidências: o `.jtl` do JMeter, o dashboard HTML e os gráficos do servidor.

> **Atenção.** Um teste que só olha o JMeter vê o sintoma. A causa — consulta lenta, pool esgotado, memória — aparece no servidor. Sem os dois lados, o relatório descreve o problema e não explica a origem.

## 4. Anatomia de uma requisição HTTP

HTTP é o protocolo que o navegador e o JMeter usam para falar com o site. Uma troca tem pedido e resposta.

A Figura 2.1 mostra o pedido e a resposta de uma busca no BlazeDemo. O que o plano precisa acertar em cada chamada:

| Parte | Exemplo | Onde fica no JMeter |
| --- | --- | --- |
| Método | `GET`, `POST` | HTTP Request |
| Host e protocolo | `https://blazedemo.com` | HTTP Request Defaults |
| Caminho | `/reserve.php` | Path do sampler |
| Cabeçalhos | `Content-Type`, `Authorization` | HTTP Header Manager |
| Corpo ou parâmetros | `fromPort`, JSON | Parameters ou Body Data |
| Cookie de sessão | `JSESSIONID=...` | HTTP Cookie Manager |

O código de status, como `200` ou `401`, vem na primeira linha da resposta. O significado de cada família está em [status_http.md](status_http.md). A especificação oficial é a RFC 9110.

HTTPS acrescenta a negociação TLS antes do pedido. No JMeter, esse tempo entra em `Connect`. A linha do tempo completa está em [indicadores_performance.md](indicadores_performance.md).

## 5. Carga, concorrência e taxa

Três números aparecem em toda conversa de performance. Eles não se substituem.

- **Usuários simultâneos:** threads ativas ao mesmo tempo. É o que o Thread Group clássico configura.
- **Usuários concorrentes:** threads que, naquele instante, estão esperando resposta. Costuma ser menor, porque parte dos usuários está no think time.
- **Throughput:** requisições ou transações concluídas por segundo. É o trabalho que o sistema entregou.

A relação entre eles, em regime estável, é a lei de Little:

```
usuarios ≈ throughput × (tempo_de_resposta + think_time)
```

Se 40 requisições por segundo são atendidas em 0,5 s, bastam cerca de 20 usuários sem pausa. Com think time de 10 s, o mesmo throughput exige muito mais usuários simultâneos. O cálculo completo está em [dimensionar_carga.md](dimensionar_carga.md).

O Thread Group clássico é um **modelo fechado**: a thread espera a resposta antes de seguir. Se o servidor trava, as threads esperam e a taxa de envio cai. Um **modelo aberto** dispara chegadas numa taxa, mesmo que o servidor esteja lento. Os dois modelos são válidos. O plano precisa dizer qual deles está medindo.

## 6. Critério de aceite

Um teste sem critério produz gráfico, não decisão. O critério nasce antes da execução e usa pelo menos:

- um percentil de tempo, em geral p95;
- uma taxa de erro máxima;
- um throughput mínimo, quando o objetivo for capacidade;
- um critério de parada, para não continuar depois da ruptura.

SLA é o acordo com o cliente. SLO é a meta interna. SLI é o indicador medido. Exemplo: o SLA diz “a compra responde em até 2 s para 95% dos usuários”; o SLI é o p95 da transação `Compra completa`; o SLO da equipe pode ser 1,6 s, com folga em relação ao SLA.

A média sozinha não serve de critério. Ela esconde a cauda. A leitura dos percentis está em [analisar_resultados.md](analisar_resultados.md).

## 7. Reprodutibilidade

O ISTQB pede que o teste de performance seja repetível: no mesmo sistema, com a mesma carga, o resultado precisa ficar dentro de uma tolerância. Para isso o relatório registra:

- versão do sistema e do ambiente;
- jornada, massa e proporção dos cenários;
- threads, ramp-up, duração e think time;
- horário, duração real e se houve aquecimento;
- baseline anterior, quando existir.

Sem esses dados, um p95 de 1,2 s não diz se a versão nova piorou.

## 8. O ciclo deste laboratório

O trabalho segue sempre a mesma ordem:

1. Escrever o plano no papel.
2. Copiar `tests/_modelo/plano_base.jmx`.
3. Validar com smoke de 1 usuário.
4. Aplicar a carga da estratégia, só em ambiente autorizado.
5. Ler p95, p99, erro e throughput.
6. Relatar: passou, falhou ou precisa repetir.

Os capítulos seguintes ensinam cada passo. A trilha de estudo está em [trilha_aprendizado.md](trilha_aprendizado.md).

## Síntese

- Performance mede tempo, recurso e capacidade sob condições combinadas.
- Teste funcional pergunta se a função está certa. Teste de performance pergunta se ela continua certa no tempo e na carga combinados.
- O JMeter gera carga HTTP e mede o lado do cliente. O servidor precisa de monitoração própria.
- Usuários simultâneos, usuários concorrentes e throughput são medidas diferentes.
- Sem critério de aceite e sem registro do ambiente, o resultado não se compara.

## Para revisar

1. Por que um login com HTTP 200 e 9 segundos pode ser uma falha de performance e um sucesso funcional?
2. O que o JMeter deixa de fazer, em relação a um navegador?
3. Uma loja precisa de 30 req/s. O tempo médio é 0,4 s e o think time é 2 s. Quantos usuários simultâneos a lei de Little sugere?
4. Por que a média não deve ser o único critério de aceite?

## Referências

- ISO/IEC 25010:2011. *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — System and software quality models*. Característica *performance efficiency*.
- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018. Princípios de teste de performance. [https://istqb.org](https://istqb.org)
- ISTQB. *Certified Tester Advanced Level Technical Test Analyst Syllabus*, v4.0, seção 4.5. [https://istqb.org](https://istqb.org)
- Fielding, R.; Nottingham, M.; Reschke, J. (eds.). *HTTP Semantics*. RFC 9110, IETF, junho de 2022. [https://www.rfc-editor.org/info/rfc9110/](https://www.rfc-editor.org/info/rfc9110/)
- Apache Software Foundation. *Apache JMeter User's Manual — Glossary*. [https://jmeter.apache.org/usermanual/glossary.html](https://jmeter.apache.org/usermanual/glossary.html)
- Little, J. D. C. A proof for the queuing formula: L = λW. *Operations Research*, v. 9, n. 3, 1961.
- Molyneux, I. *The Art of Application Performance Testing*. 2. ed. O'Reilly, 2014.
