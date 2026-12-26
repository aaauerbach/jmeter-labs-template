# Estrutura do repositório

O template separa aula curta, cenário completo, massa, método e artefatos de execução.

```
jmeter-labs-template/
  README.md
  .gitignore
  config/
    laboratorio.properties
  data/
  docs/
  atividades/
  examples/
    smoke/ load/ stress/ spike/ soak/ breakpoint/ gravacao/
  tests/
    _modelo/
    smoke/ load/ stress/ spike/ soak/ breakpoint/
  fragments/
  scripts/
  results/
  reports/
```

## Pastas

| Pasta | Função |
| --- | --- |
| `docs/` | Guias didáticos. Comece por [trilha_aprendizado.md](trilha_aprendizado.md). |
| `atividades/` | Exercícios para aplicar o método. Entregas ficam em `atividades/entregas/`. |
| `data/` | CSVs de massa. Os planos leem `../../data/arquivo.csv`. |
| `config/` | Propriedades padrão, como threads e duração. |
| `examples/` | Planos curtos para estudar cada estratégia. |
| `examples/gravacao/` | Exemplo de gravação já limpa. |
| `tests/` | Cenários completos de referência e pasta dos próximos projetos. |
| `tests/_modelo/` | Esqueleto `plano_base.jmx` para copiar. |
| `fragments/` | Espaço para login e trechos reutilizáveis. |
| `scripts/` | `executar.cmd` para o dia a dia e geradores de manutenção. |
| `results/` | `.jtl` e logs locais. O Git ignora o conteúdo, menos o `.gitkeep`. |
| `reports/` | Dashboards HTML locais. |
| `.gitignore` | Impede versionar resultado, log, HTML e certificado. |

## `examples/` e `tests/`

As duas árvores usam os mesmos nomes de estratégia:

| Pasta | Estratégia | Aula curta | Cenário completo |
| --- | --- | --- | --- |
| `smoke/` | Validar script e ambiente | `examples/smoke/smoke_blazedemo.jmx` | `tests/smoke/smoke_blazedemo_compra.jmx` |
| `load/` | Carga média sustentada | `examples/load/load_jpetstore.jmx` | `tests/load/load_jpetstore_jornada.jmx` |
| `stress/` | Carga acima do uso normal | `examples/stress/stress_demoblaze.jmx` | `tests/stress/stress_demoblaze_carrinho.jmx` |
| `spike/` | Pico curto de usuários | `examples/spike/spike_quickpizza.jmx` | `tests/spike/spike_quickpizza_pedido.jmx` |
| `soak/` | Execução contínua | `examples/soak/soak_gatling_ecomm.jmx` | `tests/soak/soak_gatling_jornada.jmx` |
| `breakpoint/` | Subida em degraus | `examples/breakpoint/breakpoint_restful_booker.jmx` | `tests/breakpoint/breakpoint_restful_booker_jornada.jmx` |

Estude o exemplo. Depois abra o cenário completo. Quando for testar um sistema da equipe, copie `tests/_modelo/plano_base.jmx`.

## Branch `projeto-base` para projeto novo

Esta `main` guarda o material didático completo. A branch `projeto-base` guarda só as pastas necessárias para iniciar um repositório novo.

```cmd
git fetch origin
git checkout projeto-base
```

Pastas da `projeto-base`: `config/`, `data/`, `docs/`, `tests/`, `fragments/`, `scripts/`, `results/` e `reports/`.

`atividades/` e `examples/` permanecem nesta `main`. A primeira é o caderno de exercícios. A segunda guarda as aulas curtas por estratégia.

Agentes de IA leem [AGENTS.md](../AGENTS.md). Quando o pedido for um repositório novo, partem da branch `projeto-base`.

## Como criar um teste novo

1. Preencha [modelo_plano_de_teste.md](modelo_plano_de_teste.md).
2. Calcule a carga em [dimensionar_carga.md](dimensionar_carga.md).
3. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
4. Monte o plano com [montar_plano_na_gui.md](montar_plano_na_gui.md).
5. Salve CSV em `data/` e use `../../data/seu_arquivo.csv`.
6. Rode com 1 usuário. Depois aplique a carga do plano.
7. Leia o resultado com [analisar_resultados.md](analisar_resultados.md).

## Resultados

`scripts\executar.cmd` grava em `results/` e `reports/`. Se você rodar na pasta do cenário, `.jtl`, `.log` e `relatorio-html/` também ficam de fora do Git.
