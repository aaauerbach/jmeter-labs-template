# Analisar resultados

O teste só termina quando alguém lê o resultado e decide se o sistema passou. Este guia mostra o que olhar, em que ordem, e o que não concluir cedo demais.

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

## 2. Ordem de leitura

1. O comando terminou com `Err: 0`?
2. A taxa de erro está dentro do combinado?
3. O p95 e o p99 atendem o SLA?
4. O throughput chegou perto do esperado?
5. Alguma transação específica puxou o resultado para baixo?
6. O gerador de carga estava saudável? CPU e rede da máquina do JMeter importam.

Não comece pelo tempo médio. A média esconde a cauda.

## 3. Percentis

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

No `.jtl`, filtre `success=false` e leia `failureMessage`.

Um smoke passou quando todas as amostras da jornada estão `success=true`.

## 5. Throughput

Throughput é amostras por segundo. Compare com o objetivo do plano.

Throughput alto com erro alto não é sucesso. Throughput baixo com p95 alto costuma indicar saturação.

## 6. APDEX

O dashboard HTML mostra APDEX. Ele resume satisfação com um limiar de tempo. Use como sinal, e confirme com p95 e erro.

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

## 9. Relatório mínimo da equipe

1. Objetivo e ambiente
2. Carga, ramp-up, duração e think time
3. Tabela por transação: amostras, erro, p95, p99, throughput
4. Gráfico de usuários ativos e tempo de resposta
5. Gargalo observado no servidor
6. Decisão: passou, falhou, ou precisa repetir

## 10. Exercício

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
