# Atividade 05 — CSV, correlação e assertions

## Objetivo

Mostrar que o plano usa dado externo, reaproveita valor da resposta e valida o negócio.

## Antes de começar

Leia [docs/massa_csv_correlacao_assertions.md](../docs/massa_csv_correlacao_assertions.md).

## Tarefa

1. Abra `examples/smoke/smoke_blazedemo.jmx` e ache `${fromPort}` e `${toPort}`.
2. Abra `data/blazedemo_rotas.csv` e confira o cabeçalho.
3. Abra `examples/spike/spike_quickpizza.jmx` e ache:
   - o JSON Extractor do token
   - o header `Authorization`
4. Abra `tests/smoke/smoke_blazedemo_compra.jmx` e ache:
   - os Regex Extractors de `flight`, `price` e `airline`
   - a assertion `Thank you for your purchase`
5. Responda:
   - O que acontece se o CMD não estiver na pasta do `.jmx`?
   - O que acontece se o Template do Regex Extractor ficar `$1` em vez de `$1$`?
   - Por que HTTP 200 sozinho não basta no DemoBlaze?

## Entrega

Salve `atividades/entregas/05_massa_correlacao.md`.

## Critério de aceite

- Você aponta CSV, extrator e assertion no plano certo.
- As três respostas batem com o troubleshooting do repositório.
