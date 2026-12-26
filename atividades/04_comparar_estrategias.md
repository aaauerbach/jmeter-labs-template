# Atividade 04 — Comparar estratégias

## Objetivo

Ver, na prática, que smoke, load e spike não são o mesmo teste com outro nome.

## Antes de começar

Leia [docs/exemplos_plano_testes_performance.md](../docs/exemplos_plano_testes_performance.md).

## Tarefa

Rode, um de cada vez, com a carga padrão:

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
scripts\executar.cmd examples\load load_jpetstore.jmx
scripts\executar.cmd examples\spike spike_quickpizza.jmx
```

Para cada execução, anote:

- quantidade de amostras
- duração aproximada
- usuários
- se houve mais de um Thread Group

Depois responda:

1. Por que o smoke termina rápido?
2. Por que o load repete a jornada?
3. O que o spike faz de diferente depois de alguns segundos?

## Entrega

Salve `atividades/entregas/04_estrategias.md` com a tabela e as três respostas.

## Critério de aceite

- As três execuções usaram a carga padrão.
- A comparação fala de objetivo e perfil de carga, não só de quantidade de amostras.
- O spike menciona o segundo grupo atrasado.

Gabarito: [gabarito/04_comparar_estrategias.md](gabarito/04_comparar_estrategias.md).
