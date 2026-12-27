# Scripts do template

| Arquivo | Para quem | Funcao |
| --- | --- | --- |
| `executar.cmd` | Alunos e equipe | Roda um plano em CLI, grava `.jtl` e gera o dashboard HTML |
| `gerar_jmx_exemplos.ps1` | Manutencao do template | Recria os planos didaticos de `examples/` |
| `gerar_jmx_testes.ps1` | Manutencao do template | Recria o esqueleto, a gravacao limpa e os cenarios de `tests/` |
| `gerar_livro.cmd` | Manutencao do template | Gera o livro em PDF de `docs/livro/` a partir de `docs/` e `atividades/` |
| `livro/` | Manutencao do template | Codigo do gerador do livro: ordem dos capitulos, figuras e estilo |

Os alunos nao precisam rodar os geradores. Eles existem para reconstruir os `.jmx` se algum arquivo for apagado.

## Executar um plano

Na raiz do repositorio:

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
scripts\executar.cmd tests\load load_jpetstore_jornada.jmx
```

O script entra na pasta do `.jmx`, grava o resultado em `results\` e gera o HTML em `reports\`.

## Gerar o livro em PDF

Precisa de Node.js 20 ou mais novo e do Chrome ou Edge instalado. Na raiz do repositorio:

```cmd
scripts\gerar_livro.cmd
```

Na primeira vez, o script instala as dependencias em `scripts\livro\node_modules`. O PDF sai em `docs\livro\livro_testes_performance_jmeter.pdf`. Detalhes em [docs/livro/README.md](../docs/livro/README.md).
