# jmeter-labs-template

Template didático para montar, executar e reutilizar testes de performance com **Apache JMeter**.

O material cobre o caminho do primeiro smoke até o cenário completo de equipe: fundamentos, plano de teste, GUI, CSV, correlação, assertions, CLI, leitura de p95 e atividades para aplicar o método. O livro em PDF está em `docs/livro/`.

## Por onde começar

1. Leia [docs/trilha_aprendizado.md](docs/trilha_aprendizado.md).
2. Confira os [pré-requisitos](docs/pre_requisitos.md).
3. Faça as [atividades práticas](atividades/README.md) na ordem.
4. Quando for criar um teste novo, copie `tests/_modelo/plano_base.jmx`.
5. Para começar um projeto novo, use a branch `projeto-base`.
6. Agentes de IA devem seguir [AGENTS.md](AGENTS.md) antes de criar um cenário.

## Agentes de IA

`AGENTS.md` é a instrução comum. Os outros arquivos só apontam para ela, para cada ferramenta ler o mesmo padrão.

| Ferramenta | Arquivo |
| --- | --- |
| Codex, Cursor, Copilot, Cline, Junie, Windsurf | `AGENTS.md` |
| Cursor | `.cursor/rules/jmeter-cenarios.mdc` e `.cursor/skills/jmeter-cenarios/SKILL.md` |
| Claude Code | `CLAUDE.md` |
| Gemini | `GEMINI.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |
| Cline | `.clinerules/jmeter.md` |
| Windsurf | `.windsurf/rules/jmeter.md` |
| Junie | `.junie/AGENTS.md` |
| Amazon Q | `.amazonq/rules/jmeter.md` |
| Continue | `.continue/rules/jmeter.md` |
| Aider | `CONVENTIONS.md` |

Projeto novo parte da branch `projeto-base`. O cenário novo copia `tests/_modelo/plano_base.jmx` e começa com smoke de 1 usuário.

## Branch `projeto-base`

A branch `projeto-base` é o ponto de partida de um repositório novo. Ela contém só as pastas necessárias para o trabalho da equipe: `config/`, `data/`, `docs/`, `tests/`, `fragments/`, `scripts/`, `results/` e `reports/`.

As pastas `atividades/` e `examples/` ficam nesta `main`, porque servem para estudo.

```cmd
git fetch origin
git checkout projeto-base
```

Depois copie essas pastas para o repositório da equipe, ou crie o projeto a partir dessa branch.

## Estrutura

```
jmeter-labs-template/
  README.md
  .gitignore
  atividades/           exercicios para aplicar o metodo
  config/               propriedades padrao
  data/                 massa CSV
  docs/                 guias do basico ao avancado
  examples/             aulas curtas por estrategia
    smoke/ load/ stress/ spike/ soak/ breakpoint/ gravacao/
  tests/                cenarios completos e pasta de projeto
    _modelo/
    smoke/ load/ stress/ spike/ soak/ breakpoint/
  fragments/            trechos reutilizaveis
  scripts/              execucao e manutencao
  results/              JTL e logs locais
  reports/              dashboards HTML locais
```

Detalhes em [docs/estrutura_repositorio.md](docs/estrutura_repositorio.md).

## Execução rápida

Na raiz do repositório:

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
```

Ou, a partir da pasta do plano:

```cmd
cd examples\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log -e -o relatorio-html
```

Os sites usados são ambientes públicos de estudo. Mantenha a carga baixa. Veja [docs/uso_etico_sites_compartilhados.md](docs/uso_etico_sites_compartilhados.md).

## Documentação

| Guia | Conteúdo |
| --- | --- |
| [docs/README.md](docs/README.md) | Índice e ordem de estudo |
| [docs/livro/](docs/livro/README.md) | Todos os guias em um livro PDF para imprimir |
| [docs/trilha_aprendizado.md](docs/trilha_aprendizado.md) | Trilha do iniciante ao avançado |
| [atividades/README.md](atividades/README.md) | Exercícios para aplicar o que foi estudado |
| [docs/pre_requisitos.md](docs/pre_requisitos.md) | Java, JMeter e pasta `C:\jmeter` |
| [docs/montar_plano_na_gui.md](docs/montar_plano_na_gui.md) | Construção do plano na interface |
| [docs/dimensionar_carga.md](docs/dimensionar_carga.md) | Threads, ramp-up, think time e duração |
| [docs/cenario_completo.md](docs/cenario_completo.md) | Jornadas ponta a ponta em `tests/` |
| [docs/analisar_resultados.md](docs/analisar_resultados.md) | p95, p99, erro e dashboard |
| [docs/indicadores_performance.md](docs/indicadores_performance.md) | Indicadores, latência, largura de banda e termos |
| [docs/status_http.md](docs/status_http.md) | Códigos HTTP e erros sem resposta |
| [docs/defeitos_performance.md](docs/defeitos_performance.md) | Defeitos de performance, funcionais, estruturais e de segurança |
| [docs/como_rodar_exemplos.md](docs/como_rodar_exemplos.md) | Aulas curtas em `examples/` |
| [docs/como_rodar_testes.md](docs/como_rodar_testes.md) | Cenários completos em `tests/` |
| [docs/recursos_estaticos.md](docs/recursos_estaticos.md) | CSS, JS, imagens e filtros da gravação |
| [docs/sessao_login.md](docs/sessao_login.md) | Cookie, cabeçalho, token, captcha e sessão |

A lista completa está em [docs/README.md](docs/README.md).

## O que versionar

Versione planos `.jmx`, CSVs de massa, docs, atividades, config e scripts.

O `.gitignore` ignora `*.jtl`, `*.log`, relatórios HTML e certificados temporários de gravação.
