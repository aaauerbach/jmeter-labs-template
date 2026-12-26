# Atividade 02 — Rodar e ler o smoke

## Objetivo

Executar o primeiro plano em CLI e ler o resultado.

## Antes de começar

Leia [docs/como_rodar_exemplos.md](../docs/como_rodar_exemplos.md), [docs/executar_jmeter_cmd.md](../docs/executar_jmeter_cmd.md) e [docs/analisar_resultados.md](../docs/analisar_resultados.md).

## Tarefa

Na raiz do repositório:

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
```

Depois:

1. Confirme que o comando terminou sem erro de execução.
2. Abra o `.jtl` em `results/`.
3. Abra o `index.html` em `reports/`.
4. Anote amostras, taxa de erro, p95 e throughput.
5. Diga se o smoke passou.

## Entrega

Salve `atividades/entregas/02_smoke.md` com:

- o comando usado
- a pasta do resultado
- a tabela de métricas
- a decisão: passou ou falhou

## Critério de aceite

- O smoke rodou a partir da raiz com `scripts\executar.cmd`.
- Todas as amostras da jornada estão `success=true`, ou você explica a falha.
- O texto cita p95, e não só a média.
