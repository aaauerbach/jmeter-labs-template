# Avançado: CI, Maven, Taurus e monitoramento

Este guia é o passo seguinte, depois que a equipe já monta JMX, roda CLI e lê p95. Nada aqui é obrigatório para o primeiro laboratório.

Voltar ao [índice](README.md).

## 1. Gate de smoke no CI

O primeiro uso em pipeline é um smoke curto:

1. Subir ou apontar o ambiente de teste.
2. Rodar `tests/smoke/...` ou o smoke do sistema da equipe.
3. Falhar o job se houver erro ou se o p95 passar do SLA.

Comando base no agente Windows:

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t tests\smoke\smoke_blazedemo_compra.jmx -Jthreads=1 -Jloops=1 -l results\smoke.jtl -j results\smoke.log -e -o reports\smoke
```

Publique `reports/smoke` como artefato do job.

Critério mínimo:

- taxa de erro = 0 no smoke
- jornada completa presente no `.jtl`
- p95 abaixo do SLA combinado

## 2. Propriedades por ambiente

Mantenha o mesmo JMX e troque o alvo:

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t tests\load\load_jpetstore_jornada.jmx -Jhost=petstore.octoperf.com -Jthreads=2 -Jduration=40 -l resultado.jtl
```

Arquivos úteis:

- `config/laboratorio.properties` — padrão local
- `-q arquivo.properties` — propriedades do JMeter
- `-Jnome=valor` — sobrescreve na hora

No CI, o host e a carga vêm de variável do pipeline, não de edição manual do JMX.

## 3. Maven

O [jmeter-maven-plugin](https://github.com/jmeter-maven-plugin/jmeter-maven-plugin) baixa o JMeter e executa os `.jmx`.

Use Maven quando:

- o pipeline já é Java/Maven
- a equipe quer `mvn verify` como comando único
- os relatórios precisam nascer em `target/`

Estrutura típica:

```
src/test/jmeter/
  smoke.jmx
  load.jmx
src/test/resources/
  usuarios.csv
pom.xml
```

Este template continua válido: os `.jmx` e CSVs podem ser apontados pelo plugin. Não é preciso reescrever o plano.

## 4. Taurus

O [Taurus](https://gettaurus.org/) executa JMeter a partir de YAML e aplica critérios de passa/falha.

Exemplo didático:

```yaml
execution:
  - scenario:
      script: tests/smoke/smoke_blazedemo_compra.jmx
    concurrency: 1
    iterations: 1

reporting:
  - module: passfail
    criteria:
      - fail>0%
      - p95>5s
```

Taurus ajuda o CI. O aluno ainda precisa saber ler o JMX, senão o YAML vira caixa-preta.

## 5. Monitoramento ao vivo

Quando o dashboard final já for rotina:

1. Suba InfluxDB e Grafana, em geral com Docker.
2. No JMX, adicione **Backend Listener** com a URL do InfluxDB.
3. Acompanhe usuários ativos, p95 e erro durante o teste.

Isso aparece em vários repositórios da comunidade. Entre só depois que a equipe já interpreta o relatório nativo.

## 6. Teste distribuído

Uma máquina gera uma quantidade limitada de threads. Quando o gerador saturar:

- meça CPU e rede do injetor
- reduza listeners
- só então use JMeter server (`-r` / `-R`)

Teste distribuído sem calibrar o injetor só espalha o problema.

## 7. O que automatizar primeiro

1. Smoke no CI
2. Publicação do HTML
3. Propriedades por ambiente
4. Load noturno no ambiente de performance
5. Monitoramento ao vivo
6. Soak e breakpoint sob demanda

## 8. Exercício

Desenhe o pipeline da equipe:

- qual plano roda em cada pull request
- qual plano roda à noite
- qual SLA falha o job
- onde o HTML fica publicado
