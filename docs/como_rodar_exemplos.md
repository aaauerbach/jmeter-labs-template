# Como rodar os exemplos

Cada pasta de `examples/` tem um plano didático. Os comandos abaixo partem da raiz do repositório. Entre na pasta do `.jmx` antes de executar, para o CSV relativo `../../data/...` ser encontrado.

## Objetivos

Ao final deste capítulo, você será capaz de rodar cada exemplo curto, reconhecer a estratégia pelo perfil de carga e conferir se o comando terminou sem erro.

Os valores padrão são baixos porque os sites são compartilhados. Detalhes em [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md).

## Comando padrão

Troque a pasta e o arquivo conforme a tabela abaixo:

```cmd
cd examples\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log -e -o relatorio-html
```

Abra `relatorio-html\index.html` para ver o dashboard.

## Exemplos

| Estratégia | Nome em português | Pasta | Arquivo | Site de estudo | Carga padrão |
| --- | --- | --- | --- | --- | --- |
| Smoke | Teste de fumaça | `examples\smoke` | `smoke_blazedemo.jmx` | [blazedemo.com](https://blazedemo.com) | 1 usuário, 1 volta |
| Load | Teste de carga | `examples\load` | `load_jpetstore.jmx` | [petstore.octoperf.com](https://petstore.octoperf.com) | 2 usuários, 40 s |
| Stress | Teste de estresse | `examples\stress` | `stress_demoblaze.jmx` | [api.demoblaze.com](https://api.demoblaze.com) | 3 usuários, 45 s |
| Spike | Teste de pico | `examples\spike` | `spike_quickpizza.jmx` | [quickpizza.grafana.com](https://quickpizza.grafana.com) | 1 usuário de base + pico de 4 |
| Soak | Teste de continuidade ou resistência | `examples\soak` | `soak_gatling_ecomm.jmx` | [api-ecomm.gatling.io](https://api-ecomm.gatling.io) | 1 usuário, 60 s |
| Breakpoint | Teste de capacidade ou ponto de ruptura | `examples\breakpoint` | `breakpoint_restful_booker.jmx` | [restful-booker.herokuapp.com](https://restful-booker.herokuapp.com) | degraus de 1, 2 e 3 usuários |

Os quatro tipos mais usados no mercado são carga (`load`), estresse (`stress`), pico (`spike`) e continuidade (`soak`). O smoke vem antes deles para validar o script. O breakpoint é uma variação do estresse que sobe até achar o limite.

## Comandos por exemplo

### Smoke — teste de fumaça

```cmd
cd examples\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log
```

Valida home e busca de voos no BlazeDemo, com massa em `data/blazedemo_rotas.csv`.

### Load — teste de carga

```cmd
cd examples\load
"C:\jmeter\bin\jmeter.bat" -n -t load_jpetstore.jmx -l resultado.jtl -j jmeter.log
```

Navega home, catálogo e categoria no JPetStore, com massa em `data/jpetstore_categorias.csv`.

### Stress — teste de estresse

```cmd
cd examples\stress
"C:\jmeter\bin\jmeter.bat" -n -t stress_demoblaze.jmx -l resultado.jtl -j jmeter.log
```

Consulta a API do DemoBlaze, extrai o id do produto e abre o detalhe.

### Spike — teste de pico

```cmd
cd examples\spike
"C:\jmeter\bin\jmeter.bat" -n -t spike_quickpizza.jmx -l resultado.jtl -j jmeter.log
```

Faz login na QuickPizza, correlaciona o token e pede uma pizza. O segundo grupo entra depois de 15 segundos.

### Soak — teste de continuidade

```cmd
cd examples\soak
"C:\jmeter\bin\jmeter.bat" -n -t soak_gatling_ecomm.jmx -l resultado.jtl -j jmeter.log
```

Mantém leitura contínua da API de demonstração do Gatling. A duração padrão é curta para estudo.

### Breakpoint — teste de capacidade

```cmd
cd examples\breakpoint
"C:\jmeter\bin\jmeter.bat" -n -t breakpoint_restful_booker.jmx -l resultado.jtl -j jmeter.log
```

Sobe a carga em três degraus na API Restful Booker e consulta uma reserva pelo id extraído.

## Ajustar a carga sem editar o JMX

Os planos leem propriedades com `${__P(...)}`. Exemplos:

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -Jthreads=1 -Jloops=1
"C:\jmeter\bin\jmeter.bat" -n -t load_jpetstore.jmx -l resultado.jtl -Jthreads=2 -Jduration=40
```

Use valores maiores somente em ambiente próprio.

A gravação limpa fica em `examples\gravacao\gravacao_limpa_blazedemo.jmx`. Os cenários completos estão em [como_rodar_testes.md](como_rodar_testes.md).

## Depois de rodar

1. Confira se o CMD terminou com `Err: 0`.
2. Abra o `.jtl` ou o dashboard HTML.
3. Se algo falhar, vá para [troubleshooting.md](troubleshooting.md).
4. Para ler percentis e taxa de erro, veja [analisar_resultados.md](analisar_resultados.md).

## Por que entrar na pasta do plano

O CSV Data Set Config guarda um caminho relativo, como `../../data/blazedemo_rotas.csv`. Esse caminho parte da pasta em que o JMeter foi iniciado. Se o CMD estiver na raiz do repositório, o JMeter procura o CSV em outro lugar e a requisição sai com `${fromPort}` literal.

O script `scripts\executar.cmd` entra na pasta sozinho. O comando manual exige o `cd`.

## Síntese

- Cada estratégia tem um exemplo curto em `examples/`.
- A carga padrão é baixa porque o site é compartilhado.
- `Err: 0` no CMD ainda não prova que a jornada passou. Abra o `.jtl` ou o dashboard.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Getting Started, Non-GUI Mode*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
- Grafana Labs. *Types of load testing*. [https://grafana.com/load-testing/types-of-load-testing/](https://grafana.com/load-testing/types-of-load-testing/)
