# Projeto base de testes de performance com JMeter

Esta branch é o ponto de partida de um projeto novo. Ela contém só as pastas e os arquivos necessários para montar, executar e versionar testes de performance.

O material didático completo fica na branch `main`: exemplos, cenários, documentação e atividades.

## Como usar em um projeto novo

```cmd
git fetch origin
git checkout projeto-base
```

Depois crie o repositório do projeto a partir desta branch, ou copie estas pastas para o repositório da equipe.

## Estrutura

```
.
  README.md
  .gitignore
  config/               propriedades do projeto
  data/                 massa CSV
  docs/                 plano de teste, relatorio e decisoes
  tests/                planos do sistema sob teste
    _modelo/            ponto de partida
    smoke/ load/ stress/ spike/ soak/ breakpoint/
  fragments/            trechos reutilizaveis
  scripts/              execucao
  results/              JTL e logs locais
  reports/              dashboards HTML locais
```

## Pastas

| Pasta | Função |
| --- | --- |
| `tests/` | Planos `.jmx` do sistema sob teste, separados por estratégia. |
| `tests/_modelo/` | `plano_base.jmx` para copiar. |
| `data/` | CSVs de massa. Os planos leem `../../data/arquivo.csv`. |
| `config/` | Propriedades padrão, como host, threads e duração. |
| `fragments/` | Login, cabeçalhos e assertions reutilizáveis. |
| `docs/` | Plano de teste, relatório e decisões da equipe. |
| `scripts/` | `executar.cmd` para o dia a dia. |
| `results/` | `.jtl` e logs locais. O Git ignora o conteúdo, menos o `.gitkeep`. |
| `reports/` | Dashboards HTML locais. |
| `.gitignore` | Impede versionar resultado, log, HTML e certificado. |

As pastas `examples/` e `atividades/` ficam só na `main`. Elas servem para estudo, não para o projeto da equipe.

## Primeiro teste

1. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
2. Troque o host, a massa e a jornada.
3. Salve CSV em `data/` com caminho `../../data/arquivo.csv`.
4. Rode com 1 usuário:

```cmd
scripts\executar.cmd tests\smoke seu_plano.jmx
```

## O que versionar

Versione `.jmx`, CSV, docs, config e scripts.

O `.gitignore` ignora `*.jtl`, `*.log`, relatórios HTML e certificados temporários.
