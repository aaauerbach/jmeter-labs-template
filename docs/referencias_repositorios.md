# Referências: repositórios e práticas da comunidade

Este template foi comparado com repositórios públicos conhecidos. A ideia foi trazer o que ajuda uma equipe a estudar e repetir testes, sem transformar o laboratório Windows/JMeter em um framework obrigatório de Maven ou nuvem.

## Objetivos

Ao final deste capítulo, você será capaz de reconhecer os padrões que este template aproveitou da comunidade e de decidir o que entra agora e o que fica para depois.

Voltar ao [índice](README.md).

## O que foi estudado

| Repositório | O que ensina | O que este template aproveitou |
| --- | --- | --- |
| [apache/jmeter](https://github.com/apache/jmeter) | Motor oficial, CLI, dashboard, componentes | JMeter 5.6.3, modo `-n`, `-e -o`, propriedades `__P` |
| [BlazeMeter/taurus](https://github.com/Blazemeter/taurus) | YAML de execução, critérios de passa/falha, BlazeDemo | Jornada BlazeDemo e a ideia de critério de aceite explícito |
| [BlazeMeter/jmeter-bzm-plugins](https://github.com/BlazeMeter/jmeter-bzm-plugins) | Plugins de relatório e integração | Plugins como passo avançado, depois do JMeter nativo |
| [abstracta/jmeter-java-dsl](https://github.com/abstracta/jmeter-java-dsl) | Teste como código, modularização, Influx/Grafana | Separar jornada, configuração e relatório; monitoramento como etapa seguinte |
| [jmeter-maven-plugin](https://github.com/jmeter-maven-plugin/jmeter-maven-plugin) | Execução Maven e CI | Caminho avançado documentado, sem obrigar Maven no primeiro dia |
| [aliesbelik/awesome-jmeter](https://github.com/aliesbelik/awesome-jmeter) | Mapa de plugins, tutoriais e ferramentas | Índice de próximos estudos |
| [gatling/se-ecommerce-demo-gatling-tests](https://github.com/gatling/se-ecommerce-demo-gatling-tests) | Jornada de e-commerce com login, carrinho e checkout | Cenário soak completo na API `api-ecomm.gatling.io` |
| Exemplos públicos de JPetStore, DemoBlaze e Restful Booker | Sites feitos para estudo de performance | Cenários completos em `tests/` |

## Padrões que valem para qualquer equipe

1. **Separar estudo e projeto.** Aqui isso virou `examples/` e `tests/`.
2. **Parametrizar carga e host.** Os planos leem `${__P(threads,1)}` e `${__P(host,...)}`.
3. **Guardar massa fora do JMX.** CSVs ficam em `data/`.
4. **Rodar carga em CLI.** GUI para montar, CLI para medir.
5. **Gerar dashboard HTML.** Evidência repetível.
6. **Definir passa/falha antes.** p95, erro e critério de parada.
7. **Aquecer e depois medir.** Os laboratórios são curtos; o teste real separa warmup.
8. **Observar o servidor, não só o cliente.** JMeter mostra o tempo visto pelo usuário virtual. CPU, pool e banco explicam o gargalo.
9. **Modularizar quando a suíte crescer.** `fragments/` fica pronto para login e cabeçalhos reutilizáveis.
10. **Levar o smoke para o CI.** Gate rápido antes da campanha longa.

## O que ficou de fora de propósito

| Prática avançada | Por que não é obrigatória agora |
| --- | --- |
| Maven como único jeito de rodar | O laboratório começa no Windows, com CMD e GUI |
| InfluxDB + Grafana | Útil depois que a equipe já lê o dashboard nativo |
| Teste distribuído com slaves | Só faz sentido quando uma máquina não gera a carga |
| Taurus/YAML | Bom para CI; o aluno precisa primeiro entender o JMX |
| k6 ou Gatling como substitutos | Este repositório é de JMeter; os sites do Gatling entram só como alvo de estudo |

Esses temas estão em [avancado_ci_maven_taurus.md](avancado_ci_maven_taurus.md).

## Como continuar depois deste template

1. Trocar os hosts de estudo pelo ambiente autorizado da equipe.
2. Recalcular carga com [dimensionar_carga.md](dimensionar_carga.md).
3. Publicar o smoke no pipeline.
4. Acrescentar Backend Listener quando houver InfluxDB.
5. Extrair login e cabeçalhos para `fragments/`.

## Fontes

- [Apache JMeter User Manual](https://jmeter.apache.org/usermanual/index.html)
- [JMeter Plugins](https://jmeter-plugins.org/)
- [Taurus documentation](https://gettaurus.org/docs/)
- [JMeter Maven Plugin](https://github.com/jmeter-maven-plugin/jmeter-maven-plugin)
- [Grafana types of load testing](https://grafana.com/load-testing/types-of-load-testing/)

## Síntese

- Estudo e projeto ficam em pastas diferentes.
- Carga e host se parametrizam. Massa fica fora do JMX.
- GUI monta. CLI mede. Dashboard registra.
- Maven, Grafana e teste distribuído entram depois do relatório nativo.
