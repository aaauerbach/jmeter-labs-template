# Como rodar os cenários completos

Os planos em `tests/` são jornadas ponta a ponta nos mesmos tipos de site de estudo. A carga padrão continua baixa.

## Objetivos

Ao final deste capítulo, você será capaz de rodar cada cenário completo pelo script do repositório ou pelo comando manual, e de saber o que conferir depois da execução.

Voltar ao [índice](README.md).

## Comando recomendado

Na raiz do repositório:

```cmd
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
```

O script entra na pasta do plano, grava o `.jtl` em `results/` e gera o HTML em `reports/`. O arquivo `config/laboratorio.properties` fica comentado de propósito, para cada plano usar a própria carga padrão.

## Comando manual

Entre na pasta do `.jmx` para o CSV `../../data/...` ser encontrado:

```cmd
cd tests\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo_compra.jmx -l resultado.jtl -j jmeter.log -e -o relatorio-html
```

## Cenários

| Estratégia | Pasta | Arquivo | Jornada |
| --- | --- | --- | --- |
| Smoke | `tests\smoke` | `smoke_blazedemo_compra.jmx` | Compra completa no BlazeDemo |
| Load | `tests\load` | `load_jpetstore_jornada.jmx` | Login, catálogo, carrinho e checkout no JPetStore |
| Stress | `tests\stress` | `stress_demoblaze_carrinho.jmx` | Login, catálogo e carrinho na API DemoBlaze |
| Spike | `tests\spike` | `spike_quickpizza_pedido.jmx` | Login e pedido de pizza, com pico atrasado |
| Soak | `tests\soak` | `soak_gatling_jornada.jmx` | Login, carrinho e checkout na API Gatling |
| Breakpoint | `tests\breakpoint` | `breakpoint_restful_booker_jornada.jmx` | Auth, consulta, criação e atualização em degraus |

## Comandos manuais

### Smoke

```cmd
cd tests\smoke
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo_compra.jmx -l resultado.jtl -j jmeter.log
```

### Load

```cmd
cd tests\load
"C:\jmeter\bin\jmeter.bat" -n -t load_jpetstore_jornada.jmx -l resultado.jtl -j jmeter.log
```

### Stress

```cmd
cd tests\stress
"C:\jmeter\bin\jmeter.bat" -n -t stress_demoblaze_carrinho.jmx -l resultado.jtl -j jmeter.log
```

### Spike

```cmd
cd tests\spike
"C:\jmeter\bin\jmeter.bat" -n -t spike_quickpizza_pedido.jmx -l resultado.jtl -j jmeter.log
```

### Soak

```cmd
cd tests\soak
"C:\jmeter\bin\jmeter.bat" -n -t soak_gatling_jornada.jmx -l resultado.jtl -j jmeter.log
```

### Breakpoint

```cmd
cd tests\breakpoint
"C:\jmeter\bin\jmeter.bat" -n -t breakpoint_restful_booker_jornada.jmx -l resultado.jtl -j jmeter.log
```

## Esqueleto e gravação

```cmd
cd examples\gravacao
"C:\jmeter\bin\jmeter.bat" -n -t gravacao_limpa_blazedemo.jmx -l resultado.jtl -j jmeter.log
```

`tests/_modelo/plano_base.jmx` aponta para `example.com`. Copie e troque o host antes de rodar.

## Depois de rodar

1. Confira `Err: 0`.
2. Leia o dashboard com [analisar_resultados.md](analisar_resultados.md).
3. Se a jornada falhar, vá para [troubleshooting.md](troubleshooting.md).
4. Para criar o próximo plano, siga [montar_plano_na_gui.md](montar_plano_na_gui.md).

## O que o script faz

`scripts\executar.cmd` entra na pasta do plano, carrega `config\laboratorio.properties`, grava o `.jtl` e o log em `results/` e gera o dashboard em `reports/`. As chaves do arquivo de propriedades vêm comentadas, para cada plano usar o próprio `${__P(...)}`.

## Síntese

- O comando recomendado parte da raiz: `scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx`.
- O comando manual exige `cd` na pasta do plano.
- `tests/_modelo/plano_base.jmx` aponta para `example.com`. Troque o host antes de rodar.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Getting Started, Non-GUI Mode*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
