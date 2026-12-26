# Atividade 03 — Abrir o plano na GUI

## Objetivo

Reconhecer, no plano aberto, os elementos que fazem o smoke funcionar.

## Antes de começar

Leia [docs/montar_plano_na_gui.md](../docs/montar_plano_na_gui.md).

## Tarefa

1. Abra a GUI.
2. Abra `examples/smoke/smoke_blazedemo.jmx`.
3. Localize e explique, com suas palavras:
   - Test Plan
   - HTTP Request Defaults
   - Cookie Manager
   - Thread Group
   - CSV Data Set Config
   - `GET Home BlazeDemo`
   - `POST Buscar voos`
   - Response Assertion
   - Uniform Random Timer
4. Diga por que o CSV usa `../../data/blazedemo_rotas.csv`.
5. Diga por que `${__P(threads,1)}` existe no Thread Group.
6. Diga o que o Cookie Manager faz depois de uma resposta com cookie. O guia está em [docs/sessao_login.md](../docs/sessao_login.md).

## Entrega

Salve `atividades/entregas/03_gui.md` com a explicação de cada item.

## Critério de aceite

- Cada elemento foi encontrado no plano certo.
- A explicação do CSV menciona a pasta do `.jmx` na hora de executar.
- A explicação de `${__P(...)}` menciona o CLI e `-J`.
- A explicação do Cookie Manager diz que cada thread guarda a própria sessão.
