# Atividade 10 — Ciclo completo

## Objetivo

Executar o ciclo mínimo de um trabalho real, ainda em site de estudo e com carga baixa: smoke, baseline, load curto e decisão.

## Antes de começar

Leia [docs/exemplos_plano_testes_performance.md](../docs/exemplos_plano_testes_performance.md), [docs/analisar_resultados.md](../docs/analisar_resultados.md) e [docs/boas_praticas.md](../docs/boas_praticas.md).

## Tarefa

Use `tests/smoke/smoke_blazedemo_compra.jmx` como jornada. Não aumente a carga além do combinado abaixo.

### 1. Smoke

```cmd
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
```

O smoke precisa passar antes de qualquer outra etapa.

### 2. Baseline

Rode de novo com 1 usuário e 1 volta. Esse resultado é a linha de base do laboratório.

### 3. Load curto

Como o site é compartilhado, o load deste exercício é didático:

```cmd
cd tests\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo_compra.jmx -Jthreads=2 -Jloops=2 -l resultado-load.jtl -j jmeter-load.log -e -o relatorio-load
```

Não use `-Jthreads` alto.

### 4. SLA do laboratório

Considere passou se:

- erro = 0
- a compra completa aparece no `.jtl`
- p95 da jornada fica abaixo de 5 segundos

Esse SLA é largo porque o alvo é público. Em sistema próprio, o SLA vem do negócio.

### 5. Decisão

Diga se o ciclo passou, qual transação foi a mais lenta e o que você mediria no servidor se o ambiente fosse seu.

## Entrega

Salve `atividades/entregas/10_ciclo.md` com as três execuções, a tabela de métricas e a decisão.

## Critério de aceite

- O smoke passou antes do load.
- Baseline e load estão separados.
- A decisão usa o SLA escrito, não impressão.
- A carga permaneceu baixa.
