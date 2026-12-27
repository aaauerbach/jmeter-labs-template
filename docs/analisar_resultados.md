# Analisar resultados

O teste só termina quando alguém lê o resultado e decide se o sistema passou. Este capítulo mostra o que olhar, em que ordem, e o que não concluir cedo demais.

## Objetivos

Ao final deste capítulo, você será capaz de ler o `.jtl`, o log e o dashboard na ordem certa, interpretar percentis, erro, throughput e APDEX, e escrever o relatório mínimo da equipe.

Voltar ao [índice](README.md).

## 1. Três artefatos

| Arquivo | Para que serve |
| --- | --- |
| `resultado.jtl` | Amostra por amostra |
| `jmeter.log` | Erro de execução, CSV ausente, plugin |
| `relatorio-html/index.html` | Dashboard com percentis e gráficos |

Gere o dashboard no mesmo comando do teste:

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t plano.jmx -l resultado.jtl -j jmeter.log -e -o relatorio-html
```

Ou use `scripts\executar.cmd`, que grava em `results/` e `reports/`.

As Figuras 19.1 e 19.3 vêm de um smoke real da compra no BlazeDemo, com 1 usuário. Leia-as assim:

- Na Figura 19.1, o resumo marca **PASS 100%**. Todas as amostras passaram. O APDEX total, porém, é **0,700**, e **Compra completa** está em **0,000**. O limiar padrão do JMeter é T = 500 ms. A jornada inteira levou 1 716 ms, acima de 4T = 1 500 ms, então o APDEX da transação pai cai a zero. Verde no resumo não significa satisfação no limiar padrão.
- Na Figura 19.3, a linha **Total** diz 4 amostras. São os quatro samplers. **Compra completa** aparece à parte porque é a amostra pai do Transaction Controller: ela soma a jornada e não entra no total de requisições. Por isso o total mostra 429 ms de média e a compra mostra 1 716 ms.
- Com 1 amostra por linha, mínimo, média, mediana e percentis coincidem. Esse smoke ensina a ler a tabela. Ele não fecha SLA.

## 2. Ordem de leitura

1. O comando terminou com `Err: 0`?
2. A taxa de erro está dentro do combinado?
3. O p95 e o p99 atendem o SLA?
4. O throughput chegou perto do esperado?
5. Alguma transação específica puxou o resultado para baixo?
6. O gerador de carga estava saudável? CPU e rede da máquina do JMeter importam.

Não comece pelo tempo médio. A média esconde a cauda.

O significado de cada indicador está em [indicadores_performance.md](indicadores_performance.md). Quando o resultado falhar, use [defeitos_performance.md](defeitos_performance.md) para ligar o sintoma à causa provável.

## 3. Percentis

Percentil é o valor abaixo do qual cai aquela porcentagem das amostras. O p95 de 1 200 ms significa que 95% das amostras levaram até 1 200 ms. Os 5% restantes levaram mais.

Para calcular à mão, ordene os tempos do menor para o maior. O p95 fica perto da posição `0,95 × quantidade de amostras`. Com poucas amostras, o percentil oscila. Por isso o smoke de 1 volta ensina a ler o dashboard e não fecha SLA.

O dashboard do JMeter estima os percentis. Com poucas amostras, o número pode diferir do Aggregate Report da GUI. A documentação oficial descreve essa diferença e a propriedade `backend_metrics_percentile_estimator`.

| Métrica | Leitura |
| --- | --- |
| p50 | experiência típica |
| p90 | a maior parte dos usuários |
| p95 | SLA mais comum em load test |
| p99 | cauda, filas e saturação |
| max | útil para achar outlier, ruim como único critério |

Se p50 está bom e p99 explodiu, o sistema atende a maioria e falha com uma minoria. Investigue pool, lock, GC e dependência lenta.

## 4. Taxa de erro

Olhe:

- erro HTTP, como 500 e 503
- assertion falhou, mesmo com 200
- timeout
- conexão recusada

No `.jtl`, filtre `success=false` e leia `responseCode` e `failureMessage`. O significado de cada código está em [status_http.md](status_http.md).

Um smoke passou quando todas as amostras da jornada estão `success=true`.

## 5. Throughput

Throughput é amostras por segundo. Compare com o objetivo do plano.

Throughput alto com erro alto não é sucesso. Throughput baixo com p95 alto costuma indicar saturação.

## 6. APDEX

O dashboard HTML mostra APDEX. Ele resume satisfação com um limiar de tempo. Use como sinal, e confirme com p95 e erro.

A fórmula, com limiar T de satisfação e 4T de tolerância, é:

```
APDEX = (satisfeitos + tolerantes / 2) / total
```

Amostra satisfeita: tempo até T. Tolerante: tempo entre T e 4T. Frustrada: acima de 4T. O padrão do JMeter é T = 500 ms e 4T = 1 500 ms. Um APDEX de 1,00 diz que todas as amostras ficaram até T. Um APDEX de 0,00 diz que todas passaram de 4T.

Os limiares padrão do JMeter podem não ser o SLA da equipe. Ajuste em `jmeter.properties` quando o relatório for evidência oficial:

```
jmeter.reportgenerator.apdex_satisfied_threshold=500
jmeter.reportgenerator.apdex_tolerated_threshold=1500
```

## 7. Aquecimento

Os primeiros segundos misturam ramp-up, cache frio e JIT. No load real, descarte o aquecimento ou rode um warmup separado.

Os laboratórios deste repositório são curtos. Use-os para aprender a ler o dashboard, não para fechar capacidade.

## 8. O que comparar

Compare sempre com um baseline:

- mesma jornada
- mesma massa
- mesma carga
- mesmo ambiente

Sem baseline, um p95 de 1,2 s não diz se a release piorou.

## 9. Monitoração mínima do servidor

O JMeter mostra o tempo visto pelo usuário virtual. A causa aparece no servidor. Antes do teste, peça ao time ou combine no ambiente:

1. CPU e memória do servidor de aplicação, no mesmo horário do teste.
2. Uso do pool de conexões do banco, contra o máximo configurado.
3. Log de erro da aplicação e log de consulta lenta, se houver banco.
4. Um gráfico de cada nó, quando houver balanceador.

Durante a leitura, confronte quatro sinais com o p95:

| Se o JMeter mostra | Olhe no servidor |
| --- | --- |
| p95 sobe e throughput para | CPU, fila e pool |
| Latency alta com Connect baixo | tempo de processamento e consulta |
| erro 5xx ou timeout | log da aplicação e do proxy |
| tempo sobe só no fim de um soak | memória e garbage collector |

Se não houve monitoração, escreva isso no relatório: “gargalo do servidor não observado”. Não invente a causa.

## 10. Relatório mínimo da equipe

1. Objetivo e ambiente
2. Carga, ramp-up, duração e think time
3. Tabela por transação: amostras, erro, p95, p99, throughput
4. Gráfico de usuários ativos e tempo de resposta
5. Gargalo observado no servidor
6. Decisão: passou, falhou, ou precisa repetir

## 11. Exercício

Rode o smoke completo:

```cmd
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
```

Abra o dashboard e anote:

- quantidade de amostras
- taxa de erro
- p95 da transação `Compra completa`
- p95 de `POST Confirmar compra`

Se a compra falhar, abra o `.jtl` e procure `flight_NAO_ENCONTRADO` ou assertion de texto.

## Para revisar

1. Por que o APDEX de Compra completa pode ser 0,000 com PASS 100%?
2. Por que a linha Total da Figura 19.3 mostra 4 amostras, e não 5?
3. O relatório diz que o p95 passou do SLA e não houve monitoração. O que você escreve no campo de gargalo?

## Síntese

- Leia erro, p95, p99 e throughput antes da média.
- Percentil com poucas amostras oscila.
- APDEX é sinal, não critério único.
- Sem baseline, o número isolado não compara versões.
- Sem monitoração do servidor, o relatório registra que o gargalo não foi observado.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Generating Report Dashboard*. [https://jmeter.apache.org/usermanual/generating-dashboard.html](https://jmeter.apache.org/usermanual/generating-dashboard.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Glossary*. [https://jmeter.apache.org/usermanual/glossary.html](https://jmeter.apache.org/usermanual/glossary.html)
- Apdex Alliance. *Apdex Technical Specification*. [https://www.apdex.org](https://www.apdex.org)
