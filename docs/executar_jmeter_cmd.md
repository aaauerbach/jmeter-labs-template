# Executar testes do JMeter pelo CMD

Guia de referência para rodar planos de teste do **Apache JMeter** em modo não-gráfico (CLI) pelo Prompt de Comando (**CMD**) do Windows, incluindo flags oficiais, comandos mais usados no dia a dia e utilitários auxiliares da pasta `bin/`.

## Objetivos

Ao final deste capítulo, você será capaz de executar um plano em CLI, gerar o dashboard HTML, trocar a carga com `-J` e encerrar um teste que não para.

Voltar ao [índice da documentação](README.md).

## Pré-requisito de diretório

Antes de executar o comando, **navegue até a pasta onde está o arquivo `.jmx`**. Os exemplos deste repositório leem CSV com caminho relativo `../../data/...`, então o diretório atual precisa ser a pasta do plano.

Exemplo:

```cmd
cd examples\smoke
```

Para um teste futuro em `tests/load`, entre em `tests\load`.

Usar caminhos relativos evita quebrar referências internas e mantém `resultado.jtl`, `jmeter.log` e `relatorio-html` junto do cenário.

## Comando base

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl
```

Você também pode salvar o log em **CSV** (o formato do arquivo de saída pode ser `.jtl` ou `.csv`):

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.csv
```

**Execução base com dashboard HTML (`-e -o`):**

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -e -o relatorio-html
```

A pasta `relatorio-html` precisa estar vazia ou ainda não existir. Para reexecutar, use `-f` ou apague a pasta anterior.

## Referência de flags e opções CLI

| Flag / Comando | Finalidade | Observação |
| :--- | :--- | :--- |
| `-h`, `-?` | Exibe a ajuda com as opções de linha de comando | Útil para confirmar flags da sua versão |
| `-v` | Exibe a versão do JMeter | Verificação rápida de ambiente |
| `-n` | Executa em modo não-GUI (CLI) | Use este modo nos testes de carga |
| `-t <arquivo.jmx>` | Define o plano de teste a ser executado | Caminho relativo ou absoluto |
| `-l <arquivo.jtl\|.csv>` | Grava os resultados das amostras | Aceita `.jtl` ou `.csv` |
| `-j <arquivo.log>` | Define o arquivo de log da execução do JMeter | Separa logs de diagnóstico do teste |
| `-e` | Gera o relatório HTML dashboard ao final | Usado em conjunto com `-o` |
| `-o <pasta>` | Pasta de destino do relatório HTML | Deve estar vazia ou não existir |
| `-g <arquivo.jtl\|.csv>` | Gera o relatório HTML a partir de log existente | Não reexecuta o teste |
| `-f` | Sobrescreve arquivo de resultado/pasta de relatório | Evita falha por pasta já existente |
| `-J<prop>=<valor>` | Define propriedade local do JMeter | Ex.: threads, ramp-up, host |
| `-G<prop>=<valor>` | Envia propriedade para servidores remotos | Uso em execução distribuída |
| `-p <arquivo>` | Arquivo de propriedades adicionais | Complementa `user.properties` |
| `-r` | Executa nos servidores remotos configurados | Baseado em `remote_hosts` |
| `-R <hosts>` | Lista de servidores remotos para execução | Ex.: `host1,host2` |
| `-X` | Encerra servidores remotos ao terminar | Bom para limpeza em cluster |
| `-H <host>` / `-P <porta>` | Proxy HTTP/HTTPS para o JMeter | Quando o ambiente exige proxy |

## Comandos mais utilizados no dia a dia

1. **Apenas executar o teste (sem salvar `.jtl`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx
   ```
2. **Executar o teste e salvar o log de resultados:**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl
   ```
3. **Execução limpa com dashboard HTML (recomendado para evidência):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -e -o relatorio-html
   ```
4. **Reexecutar sobrescrevendo artefatos anteriores (`-f`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -f -e -o relatorio-html
   ```
5. **Gerar o relatório HTML depois (a partir de um `.jtl` ou `.csv` já salvo):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -g resultado.jtl -o relatorio-html
   ```
6. **Executar usando proxy HTTP/HTTPS (`-H` e `-P`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -H my.proxy.server -P 8080
   ```
7. **Separar log técnico do JMeter (`-j`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -j jmeter.log
   ```
8. **Sobrescrever propriedades em tempo de execução (`-J`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl -Jthreads=1 -Jloops=1
   ```
   Isso funciona porque o `.jmx` lê essas propriedades via `${__P(threads,1)}` e `${__P(loops,1)}`.
9. **Parar um teste em andamento pela pasta `bin/`:**
   - Encerramento gracioso (aguarda threads atuais): `shutdown.cmd`
   - Encerramento imediato: `stoptest.cmd`

Os comandos de cada exemplo estão em [como_rodar_exemplos.md](como_rodar_exemplos.md).

## Boas práticas e repositório

- **GUI vs. CLI:** use a interface gráfica para montar e depurar; rode testes de carga em modo CLI e desative ouvintes pesados, como *View Results Tree*.
- **`.gitignore`:** o arquivo na raiz já ignora `*.jtl`, logs de execução e pastas de relatório HTML geradas automaticamente.
- **Carga em sites de estudo:** mantenha os valores padrão dos exemplos. Veja [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md).

## Síntese

- Carga oficial roda com `-n`.
- `-l` grava o `.jtl`. `-e -o` gera o dashboard. A pasta de saída precisa estar vazia.
- `-Jnome=valor` troca propriedade sem editar o `.jmx`.
- `shutdown.cmd` encerra com calma. `stoptest.cmd` interrompe na hora.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual*. [https://jmeter.apache.org/usermanual/](https://jmeter.apache.org/usermanual/)
- Apache Software Foundation. *Getting Started — Non-GUI Mode*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
