# Atividade 06 — Estudar a jornada completa

## Objetivo

Ler um cenário ponta a ponta e explicar cada correlação, sem ainda montar o seu.

## Antes de começar

Leia [docs/cenario_completo.md](../docs/cenario_completo.md) e [docs/como_rodar_testes.md](../docs/como_rodar_testes.md).

## Tarefa

1. Rode:

```cmd
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
```

2. Abra o plano na GUI e desenhe a jornada em passos.
3. Para cada passo, anote dado de entrada, correlação e assertion.
4. Confirme no resultado a transação `Compra completa` e a confirmação da compra.
5. Responda: por que este plano é mais completo do que `examples/smoke/smoke_blazedemo.jmx`?

## Entrega

Salve `atividades/entregas/06_jornada.md` com o desenho da jornada e a comparação.

## Critério de aceite

- A compra completa passou, ou a falha foi diagnosticada.
- A jornada lista busca, escolha do voo, dados do passageiro e confirmação.
- A comparação cita correlação e assertion de negócio.
