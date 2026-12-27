# Indicadores e terminologia de performance

Vocabulário usado para planejar o teste e ler o resultado. Cada termo aponta onde ele aparece no JMeter.

## Objetivos

Ao final deste capítulo, você será capaz de separar ambiente, volume e cenário, ler Connect, Latency e elapsed juntos, converter KB/s em Mbps e usar o vocabulário de SLA, SLO, baseline e saturação no relatório.

Voltar ao [índice](README.md).

## 1. Ambiente, volume e cenários

São as três decisões que vêm antes do primeiro número.

- **Ambiente:** onde o teste roda. Precisa ser autorizado, isolado e o mais parecido possível com produção em servidores, configuração e tamanho do banco. Resultado de um ambiente menor não vale para produção sem ressalva.
- **Volume:** quanto o sistema recebe. Volume de usuários é a carga do Thread Group. Volume de dados é o tamanho da base. Um banco com 100 registros responde diferente de um com 10 milhões. O teste de volume foca nesse segundo caso.
- **Cenários:** quais jornadas entram e em que proporção. Exemplo: 70% navegam, 20% buscam e 10% compram.

Registre as três no [modelo de plano](modelo_plano_de_teste.md). O cálculo de usuários está em [dimensionar_carga.md](dimensionar_carga.md).

## 2. Indicadores principais

| Indicador | Pergunta que responde | Onde ver no JMeter |
| --- | --- | --- |
| Tempo de resposta | Quanto o usuário esperou? | `elapsed` no `.jtl`; **Response Times Over Time** |
| Latência | Quanto demorou o primeiro byte? | `Latency` no `.jtl`; **Latencies Over Time** |
| Tempo de conexão | Quanto demorou abrir a conexão? | `Connect` no `.jtl`; **Connect Time Over Time** |
| Throughput | Quantas requisições por segundo? | **Transactions Per Second**; coluna Throughput |
| Taxa de erro | Quantas falharam? | `success=false`; coluna Error % |
| Usuários ativos | Quanta carga havia naquele momento? | `allThreads`; **Active Threads Over Time** |
| Largura de banda usada | Quantos bytes trafegaram? | `bytes` e `sentBytes`; Received e Sent KB/sec |
| Percentis | Como foi a cauda? | p90, p95 e p99 na tabela **Statistics** |

O JMeter mede o lado do cliente. CPU, memória, disco, pool de conexões e fila ficam no servidor e precisam de monitoração própria. Sem os dois lados, você vê o sintoma e não a causa.

## 3. Tempo de resposta, latência e conexão

As três medidas se encaixam assim:

```
Connect  = abrir conexão TCP e TLS
Latency  = Connect + envio + processamento até o primeiro byte
elapsed  = Latency + download do restante da resposta
```

Com isso dá para separar a causa:

- `Connect` alto: rede, TLS ou servidor sem conseguir aceitar novas conexões.
- `Latency` alto com `Connect` baixo: o servidor demorou para processar.
- `elapsed` muito maior que `Latency`: resposta grande ou rede lenta no download.

Tempo de resposta é o que o usuário sente. Use percentil, não média. A leitura dos percentis está em [analisar_resultados.md](analisar_resultados.md).

## 4. Largura de banda

Largura de banda é a capacidade do link, em bits por segundo. O JMeter mostra o que trafegou em KB/s.

Para comparar com o link, converta:

```
Mbps ≈ KB/s * 8 / 1000
```

Esta conta trata 1 KB como 1 000 bytes, a convenção de rede. Alguns relatórios usam 1 024. O dashboard do JMeter informa KB/sec; use a mesma convenção em todo o relatório e diga qual foi.

Exemplo: 5 000 KB/s recebidos são cerca de 40 Mbps. Se o gerador tem um link de 50 Mbps, ele está perto do limite e passa a medir a própria rede.

Para simular usuário com internet lenta, o JMeter limita a banda por propriedade, em caracteres por segundo:

```
httpclient.socket.http.cps=...
httpclient.socket.https.cps=...
```

Valor `0` desliga o limite.

## 5. Terminologia

| Termo | Significado |
| --- | --- |
| Usuário virtual | Uma thread do JMeter executando a jornada |
| Usuários simultâneos | Threads ativas ao mesmo tempo |
| Usuários concorrentes | Usuários fazendo requisição no mesmo instante. Costuma ser menor que o de simultâneos, por causa do think time. |
| Requisição ou hit | Uma chamada HTTP |
| Transação | Grupo de requisições de uma ação de negócio |
| Think time | Pausa humana entre ações |
| Pacing | Intervalo entre o início de uma iteração e a próxima |
| Ramp-up | Tempo para todas as threads entrarem |
| Platô | Trecho com carga estável, onde se mede o SLA |
| Ramp-down | Saída gradual das threads |
| Warmup | Aquecimento antes da medição |
| Baseline | Primeiro resultado de referência para comparar |
| Benchmark | Comparação entre versões, ambientes ou produtos |
| SLA | Acordo de nível de serviço com o cliente |
| SLO | Meta interna, como p95 abaixo de 2 s |
| SLI | O indicador medido para checar o SLO |
| APDEX | Índice de satisfação entre 0 e 1 baseado em tempo |
| Gargalo | O recurso que limita o sistema primeiro |
| Saturação | O recurso chegou ao máximo e passa a enfileirar |
| Escalabilidade | Capacidade de crescer adicionando recurso |
| Capacidade | Carga máxima atendida dentro do SLA |
| Ponto de ruptura | Carga em que o sistema falha |

Usuários simultâneos e requisições por segundo não se substituem. O modelo de cada um está em [dimensionar_carga.md](dimensionar_carga.md).

## 6. Como os indicadores se relacionam

- Carga sobe e throughput sobe junto: o sistema ainda escala.
- Carga sobe e throughput para de subir: chegou à saturação.
- Throughput parado e tempo de resposta subindo: as requisições estão em fila.
- Erro surge junto com tempo de resposta alto: o sistema passou do limite.

Os defeitos que aparecem nesses momentos estão em [defeitos_performance.md](defeitos_performance.md).

## Checklist

- [ ] Ambiente, volume e cenários descritos no plano
- [ ] p95, p99, erro e throughput por transação
- [ ] `Connect`, `Latency` e `elapsed` lidos juntos quando o tempo sobe
- [ ] KB/s do gerador comparado com o link
- [ ] Monitoração do servidor durante o teste

## Para revisar

1. Connect alto e Latency quase igual ao elapsed: onde o tempo foi gasto?
2. 2 500 KB/s são cerca de quantos Mbps, na convenção deste capítulo?
3. Carga sobe, throughput para e p95 dispara. Em que fase o sistema está?

## Síntese

- Ambiente, volume e cenário vêm antes do primeiro número.
- Connect, Latency e elapsed separam rede, servidor e download.
- Throughput parado com tempo subindo indica saturação.
- Baseline é o resultado de referência da próxima comparação.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Glossary*. [https://jmeter.apache.org/usermanual/glossary.html](https://jmeter.apache.org/usermanual/glossary.html)
- ISO/IEC 25010:2011. Subcaracterísticas *time behaviour*, *resource utilisation* e *capacity*.
- ISTQB. *Certified Tester Advanced Level Technical Test Analyst Syllabus*, v4.0, seção 4.5.
