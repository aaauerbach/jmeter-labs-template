# Como rodar os exemplos

Cada pasta de `examples/` tem um plano didático. Os comandos abaixo partem da raiz do repositório. Entre na pasta do `.jmx` antes de executar, para o CSV relativo `../../data/...` ser encontrado.

Os valores padrão são baixos porque os sites são compartilhados. Detalhes em [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md).

## Comando padrão

Troque a pasta e o arquivo conforme a tabela abaixo:

```cmd
cd examples\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log -e -o relatorio-html
```

Abra `relatorio-html\index.html` para ver o dashboard.

## Exemplos

| Estratégia | Pasta | Arquivo | Site de estudo | Carga padrão |
| --- | --- | --- | --- | --- |
| Smoke | `examples\smoke` | `smoke_blazedemo.jmx` | [blazedemo.com](https://blazedemo.com) | 1 usuário, 1 volta |
| Load | `examples\load` | `load_jpetstore.jmx` | [petstore.octoperf.com](https://petstore.octoperf.com) | 2 usuários, 40 s |
| Stress | `examples\stress` | `stress_demoblaze.jmx` | [api.demoblaze.com](https://api.demoblaze.com) | 3 usuários, 45 s |
| Spike | `examples\spike` | `spike_quickpizza.jmx` | [quickpizza.grafana.com](https://quickpizza.grafana.com) | 1 usuário de base + pico de 4 |
| Soak | `examples\soak` | `soak_gatling_ecomm.jmx` | [api-ecomm.gatling.io](https://api-ecomm.gatling.io) | 1 usuário, 60 s |
| Breakpoint | `examples\breakpoint` | `breakpoint_restful_booker.jmx` | [restful-booker.herokuapp.com](https://restful-booker.herokuapp.com) | degraus de 1, 2 e 3 usuários |

## Comandos por exemplo

### Smoke

```cmd
cd examples\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log
```

Valida home e busca de voos no BlazeDemo, com massa em `data/blazedemo_rotas.csv`.

### Load

```cmd
cd examples\load
"C:\jmeter\bin\jmeter.bat" -n -t load_jpetstore.jmx -l resultado.jtl -j jmeter.log
```

Navega home, catálogo e categoria no JPetStore, com massa em `data/jpetstore_categorias.csv`.

### Stress

```cmd
cd examples\stress
"C:\jmeter\bin\jmeter.bat" -n -t stress_demoblaze.jmx -l resultado.jtl -j jmeter.log
```

Consulta a API do DemoBlaze, extrai o id do produto e abre o detalhe.

### Spike

```cmd
cd examples\spike
"C:\jmeter\bin\jmeter.bat" -n -t spike_quickpizza.jmx -l resultado.jtl -j jmeter.log
```

Faz login na QuickPizza, correlaciona o token e pede uma pizza. O segundo grupo entra depois de 15 segundos.

### Soak

```cmd
cd examples\soak
"C:\jmeter\bin\jmeter.bat" -n -t soak_gatling_ecomm.jmx -l resultado.jtl -j jmeter.log
```

Mantém leitura contínua da API de demonstração do Gatling. A duração padrão é curta para estudo.

### Breakpoint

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
4. Para ler percentis e taxa de erro, veja [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).
