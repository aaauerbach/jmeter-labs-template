# Estrutura do repositório

O template separa aula curta, cenário completo, massa, método e artefatos de execução. Cada pasta existe para uma etapa do trabalho: estudar, montar, executar ou guardar evidência.

## Objetivos

Ao final deste capítulo, você será capaz de localizar o plano, a massa, o script de execução e o resultado de um teste, e de dizer o que entra no Git.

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
| `docs/livro/` | Os mesmos guias reunidos em um livro PDF para imprimir. Veja [livro/README.md](livro/README.md). |
| `atividades/` | Exercícios para aplicar o método. Entregas ficam em `atividades/entregas/`. |
| `data/` | CSVs de massa. Os planos leem `../../data/arquivo.csv`. |
| `config/` | Propriedades padrão, como threads e duração. |
| `examples/` | Planos curtos para estudar cada estratégia. |
| `examples/gravacao/` | Exemplo de gravação já limpa. |
| `tests/` | Cenários completos de referência e pasta dos próximos projetos. |
| `tests/_modelo/` | Esqueleto `plano_base.jmx` para copiar. |
| `fragments/` | Espaço para login e trechos reutilizáveis. |
| `scripts/` | `executar.cmd` para o dia a dia, `gerar_livro.cmd` e geradores de manutenção. |
| `results/` | `.jtl` e logs locais. O Git ignora o conteúdo, menos o `.gitkeep`. |
| `reports/` | Dashboards HTML locais. |
| `.gitignore` | Impede versionar resultado, log, HTML e certificado. |

## `examples/` e `tests/`

As duas árvores usam os mesmos nomes de estratégia:

| Pasta | Estratégia | Aula curta | Cenário completo |
| --- | --- | --- | --- |
| `smoke/` | Validar script e ambiente | `smoke_blazedemo.jmx` | `smoke_blazedemo_compra.jmx` |
| `load/` | Carga média sustentada | `load_jpetstore.jmx` | `load_jpetstore_jornada.jmx` |
| `stress/` | Carga acima do uso normal | `stress_demoblaze.jmx` | `stress_demoblaze_carrinho.jmx` |
| `spike/` | Pico curto de usuários | `spike_quickpizza.jmx` | `spike_quickpizza_pedido.jmx` |
| `soak/` | Execução contínua | `soak_gatling_ecomm.jmx` | `soak_gatling_jornada.jmx` |
| `breakpoint/` | Subida em degraus | `breakpoint_restful_booker.jmx` | `breakpoint_restful_booker_jornada.jmx` |

A aula curta fica em `examples/<pasta>/`. O cenário completo fica em `tests/<pasta>/`.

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

## Síntese

- `examples/` ensina a peça. `tests/` junta a jornada.
- CSV fica em `data/`. O plano lê `../../data/arquivo.csv`.
- Resultado local não entra no Git.
- Projeto novo parte da branch `projeto-base`.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Getting Started*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
