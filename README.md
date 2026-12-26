# Esqueleto de arquitetura JMeter

Esta branch contém só a estrutura de pastas para um projeto novo de testes de performance.

O material didático completo fica na branch `main`: exemplos, cenários, documentação e atividades.

## Como usar em um projeto novo

```cmd
git fetch origin
git checkout esqueleto
```

Depois crie o repositório do projeto a partir desta branch, ou copie estas pastas para o repositório da equipe.

## Estrutura

```
.
  README.md
  .gitignore
  atividades/           pasta opcional para exercicios do projeto
  config/               propriedades do projeto
  data/                 massa CSV
  docs/                 documentacao do projeto
  examples/             espaco opcional para planos de referencia
    smoke/ load/ stress/ spike/ soak/ breakpoint/ gravacao/
  tests/                planos do sistema sob teste
    _modelo/            ponto de partida
    smoke/ load/ stress/ spike/ soak/ breakpoint/
  fragments/            trechos reutilizaveis
  scripts/              execucao
  results/              JTL e logs locais
  reports/              dashboards HTML locais
```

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