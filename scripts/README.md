# Scripts do template

| Arquivo | Para quem | Funcao |
| --- | --- | --- |
| `executar.cmd` | Alunos e equipe | Roda um plano em CLI, grava `.jtl` e gera o dashboard HTML |
| `gerar_jmx_exemplos.ps1` | Manutencao do template | Recria os planos didaticos de `examples/` |
| `gerar_jmx_testes.ps1` | Manutencao do template | Recria o esqueleto, a gravacao limpa e os cenarios de `tests/` |

Os alunos nao precisam rodar os geradores. Eles existem para reconstruir os `.jmx` se algum arquivo for apagado.

## Executar um plano

Na raiz do repositorio:

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
scripts\executar.cmd tests\load load_jpetstore_jornada.jmx
```

O script entra na pasta do `.jmx`, grava o resultado em `results\` e gera o HTML em `reports\`.
