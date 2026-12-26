# Atividade 09 — Criar um plano a partir do modelo

## Objetivo

Montar um smoke novo sem copiar `smoke_blazedemo_compra.jmx`.

## Antes de começar

Leia [docs/montar_plano_na_gui.md](../docs/montar_plano_na_gui.md) e [tests/_modelo/README.md](../tests/_modelo/README.md).

Abra o smoke completo só se travar em um detalhe. Não salve uma cópia dele.

## Tarefa

1. Copie `tests/_modelo/plano_base.jmx` para `tests/smoke/meu_smoke_blazedemo.jmx`.
2. Troque o host para `blazedemo.com`.
3. Troque o CSV para `../../data/blazedemo_rotas.csv`.
4. Monte a jornada curta:
   - `GET /`
   - `POST /reserve.php` com `${fromPort}` e `${toPort}`
5. Coloque assertion de código 200 e um texto da home ou da lista de voos.
6. Rode com 1 usuário:

```cmd
cd tests\smoke
"C:\jmeter\bin\jmeter.bat" -n -t meu_smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log
```

7. Só no final, compare com `examples/smoke/smoke_blazedemo.jmx` e anote o que faltou no seu plano.

## Entrega

- o arquivo `tests/smoke/meu_smoke_blazedemo.jmx`
- `atividades/entregas/09_meu_smoke.md` com o resultado e a comparação

## Critério de aceite

- O plano nasceu do modelo, não de uma cópia do exemplo.
- A busca usa o CSV.
- O smoke passou com 1 usuário.
- A comparação é sua, não um print do exemplo.
