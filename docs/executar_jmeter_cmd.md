# Executar testes do JMeter pelo CMD

Guia de referência para rodar planos de teste do **Apache JMeter** em modo não-gráfico (CLI) pelo Prompt de Comando (**CMD**) do Windows, incluindo flags oficiais, comandos mais usados no dia a dia e utilitários auxiliares da pasta `bin/`.

## Pré-requisito de diretório

Antes de executar o comando, **navegue até a pasta onde está o arquivo `.jmx`** do seu teste (ex.: `cd C:\Users\Alex\Documents\jmeter-labs-template\tests\massa_dados`). Usar caminhos relativos evita quebrar referências internas (como arquivos CSV) e mantém os resultados organizados no diretório do cenário [1.1.3, 1.1.5].

## Comando base

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.jtl
```

Você também pode salvar o log em **CSV** (o formato do arquivo de saída pode ser `.jtl` ou `.csv`):

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.csv
```

**Execução base com dashboard HTML (`-e -o`):**

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.jtl -e -o relatorio-html
```

## Referência de flags e opções CLI

| Flag / Comando | Finalidade | Observação |
| :--- | :--- | :--- |
| `-h`, `-?` | Exibe a ajuda com as opções de linha de comando | Útil para confirmar flags da sua versão [1.1.3, 1.1.4, 1.1.5] |
| `-v` | Exibe a versão do JMeter | Verificação rápida de ambiente |
| `-n` | Executa em modo não-GUI (CLI) | Obrigatório para testes de carga confiáveis [1.1.2, 1.1.3, 1.1.5] |
| `-t <arquivo.jmx>` | Define o plano de teste a ser executado | Caminho relativo ou absoluto [1.1.3, 1.1.4, 1.1.5] |
| `-l <arquivo.jtl\|.csv>` | Grava os resultados das amostras | Aceita `.jtl` ou `.csv` [1.1.3, 1.1.4] |
| `-j <arquivo.log>` | Define o arquivo de log da execução do JMeter | Separa logs de diagnóstico do teste [1.1.4] |
| `-e` | Gera o relatório HTML dashboard ao final | Usado em conjunto com `-o` [1.1.3, 1.1.5] |
| `-o <pasta>` | Pasta de destino do relatório HTML | Deve estar vazia ou não existir [1.1.3, 1.1.5] |
| `-g <arquivo.jtl\|.csv>` | Gera o relatório HTML a partir de log existente | Não reexecuta o teste [1.1.3] |
| `-f` | Sobrescreve arquivo de resultado/pasta de relatório | Evita falha por pasta já existente [1.1.3] |
| `-J<prop>=<valor>` | Define propriedade local do JMeter | Ex.: threads, ramp-up, host [1.1.3] |
| `-G<prop>=<valor>` | Envia propriedade para servidores remotos | Uso em execução distribuída [1.1.3] |
| `-p <arquivo>` | Arquivo de propriedades adicionais | Complementa `user.properties` |
| `-r` | Executa nos servidores remotos configurados | Baseado em `remote_hosts` |
| `-R <hosts>` | Lista de servidores remotos para execução | Ex.: `host1,host2` [1.1.4] |
| `-X` | Encerra servidores remotos ao terminar | Bom para limpeza em cluster [1.1.3] |
| `-H <host>` / `-P <porta>` | Proxy HTTP/HTTPS para o JMeter | Quando o ambiente exige proxy [1.1.4] |

## Comandos mais utilizados no dia a dia

1. **Apenas executar o teste (sem salvar `.jtl`):**
   ```cmd
   jmeter -n -t meu_plano.jmx
   ```
2. **Executar o teste e salvar o log de resultados:**
   ```cmd
   jmeter -n -t meu_plano.jmx -l resultado.jtl
   ```
3. **Execução limpa com dashboard HTML (recomendado para evidência):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.jtl -e -o relatorio-html
   ```
4. **Reexecutar sobrescrevendo artefatos anteriores (`-f`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.jtl -f -e -o relatorio-html
   ```
5. **Gerar o relatório HTML depois (a partir de um `.jtl` ou `.csv` já salvo):**
   ```cmd
   jmeter -g resultado.jtl -o nomeMinhaDashboard
   ```
6. **Executar usando proxy HTTP/HTTPS (`-H` e `-P`):**
   ```cmd
   jmeter -n -t meu_plano.jmx -l resultado.jtl -H my.proxy.server -P 8080
   ```
7. **Separar log técnico do JMeter (`-j`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.csv -j jmeter-execucao.log
   ```
8. **Sobrescrever propriedades em tempo de execução (`-J`):**
   ```cmd
   "C:\jmeter\bin\jmeter.bat" -n -t massa_dados.jmx -l resultado.jtl -Jthreads=20 -Jrampup=10
   ```
   *(Funciona apenas se o `.jmx` ler essas propriedades via `${__P(threads,1)}`.)*
9. **Parar um teste em andamento pela pasta `bin/`:**
   - Encerramento gracioso (aguarda threads atuais): `shutdown.cmd` [1.1.3, 1.1.4, 1.1.5]
   - Encerramento imediato: `stoptest.cmd` [1.1.3, 1.1.4, 1.1.5]

## Boas práticas e repositório

- **GUI vs. CLI:** use a interface gráfica para montar e depurar; rode testes de carga em modo CLI e desative ouvintes pesados (como *View Results Tree*) [1.1.2, 1.1.3, 1.1.5].
- **`.gitignore`:** não versione `*.jtl`, logs de execução nem pastas de relatório HTML geradas automaticamente [1.1.3, 1.1.5].

## Fontes de referência

- [Apache JMeter User's Manual](https://jmeter.apache.org/usermanual/index.html) [1.1.1]
- [Apache JMeter Getting Started](https://jmeter.apache.org/usermanual/get-started.html) [1.1.2]
- [LoadFocus — Run JMeter in Non-GUI Mode](https://loadfocus.com/blog/2016/05/how-to-start-apache-jmeter-in-non-graphical-non-gui-mode) [1.1.3]
- [PerfMatrix — JMeter Test Execution in Non-GUI mode](https://perfmatrix.com/jmeter-non-gui-mode/) [1.1.5]