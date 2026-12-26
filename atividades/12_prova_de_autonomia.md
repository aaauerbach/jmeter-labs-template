# Atividade 12 — Prova de autonomia

## Objetivo

Fazer um ciclo curto sem copiar um plano completo. Esta é a prova de que o material foi incorporado.

## Regras

- Não abra `tests/smoke/smoke_blazedemo_compra.jmx` nem `tests/load/load_jpetstore_jornada.jmx` durante a montagem.
- Pode consultar `docs/` e `tests/_modelo/plano_base.jmx`.
- Carga máxima neste laboratório: 2 usuários.
- Site: JPetStore, `petstore.octoperf.com`.

## Tarefa

1. Preencha o plano de teste para uma navegação: catálogo → categoria → produto.
2. Crie `data/prova_jpetstore.csv` com pelo menos três `categoryId`.
3. Copie o modelo para `tests/smoke/prova_autonomia.jmx`.
4. Monte a jornada com CSV, think time curto e assertions.
5. Rode smoke com 1 usuário.
6. Rode um load didático com 2 usuários e duração curta, por exemplo 20 segundos.
7. Preencha o relatório.
8. Preencha o [checklist de autonomia](modelos/checklist_autonomia.md).
9. Só no final, abra `examples/load/load_jpetstore.jmx` e compare.

## Entrega

- `tests/smoke/prova_autonomia.jmx`
- `data/prova_jpetstore.csv`
- `atividades/entregas/12_plano.md`
- `atividades/entregas/12_relatorio.md`
- `atividades/entregas/12_checklist.md`

## Critério de aceite

- O plano nasceu do modelo.
- O smoke passou com 1 usuário.
- O load didático rodou com 2 usuários.
- O relatório permite repetir.
- O checklist tem pelo menos 14 itens marcados.

Gabarito de conferência: [gabarito/12_prova_de_autonomia.md](gabarito/12_prova_de_autonomia.md).
