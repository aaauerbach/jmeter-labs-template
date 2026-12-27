# Trilha de aprendizado

Este repositório foi montado como material de aula. Siga a trilha na ordem. Cada etapa tem um objetivo, um arquivo para abrir e um exercício.

Voltar ao [índice](README.md).

## Objetivos

Ao final da trilha, você será capaz de montar, executar e relatar um teste de performance com JMeter, do smoke ao relatório repetível.

## Como usar esta trilha

- Iniciante: etapas 1 a 6.
- Intermediário: etapas 7 a 12.
- Avançado: etapas 13 a 16.
- Equipe: use também [modelo_plano_de_teste.md](modelo_plano_de_teste.md) antes de cada campanha.

Os sites de `examples/` e `tests/` são públicos e compartilhados. Mantenha a carga baixa. Veja [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md).

Depois de cada nível, aplique as atividades em [atividades/README.md](../atividades/README.md). A leitura ensina o método. A atividade mostra se ele foi incorporado.

Quando a equipe for abrir um projeto novo, use a branch `projeto-base`. Ela contém só as pastas necessárias para o trabalho. O método e as aulas continuam nesta `main`.

## Nível 1 — Iniciante

### 1. Preparar o laboratório

- Leia [fundamentos_performance.md](fundamentos_performance.md).
- Leia [pre_requisitos.md](pre_requisitos.md).
- Confirme `java -version` e `"C:\jmeter\bin\jmeter.bat" -v`.
- Exercício: abra a GUI com `"C:\jmeter\bin\jmeter.bat"`.

### 2. Entender o mapa do repositório

- Leia [estrutura_repositorio.md](estrutura_repositorio.md).
- Exercício: localize `examples/smoke/smoke_blazedemo.jmx`, `data/blazedemo_rotas.csv` e `tests/_modelo/plano_base.jmx`.

### 3. Rodar o primeiro smoke

- Leia [como_rodar_exemplos.md](como_rodar_exemplos.md) e [executar_jmeter_cmd.md](executar_jmeter_cmd.md).
- Exercício: rode o smoke e confirme `Err: 0`.

```cmd
scripts\executar.cmd examples\smoke smoke_blazedemo.jmx
```

### 4. Abrir o plano na GUI

- Leia [componentes_jmeter.md](componentes_jmeter.md) e [montar_plano_na_gui.md](montar_plano_na_gui.md).
- Exercício: abra o smoke, identifique Thread Group, HTTP Defaults, CSV, sampler e assertion.

### 5. Entender as estratégias

- Leia [exemplos_plano_testes_performance.md](exemplos_plano_testes_performance.md).
- Exercício: rode load e spike e compare a quantidade de amostras.

### 6. Ler o resultado

- Leia [analisar_resultados.md](analisar_resultados.md).
- Leia [indicadores_performance.md](indicadores_performance.md) e [defeitos_performance.md](defeitos_performance.md).
- Exercício: no dashboard HTML, anote p95, taxa de erro e throughput do smoke.
- Exercício: no `.jtl`, compare `Connect`, `Latency` e `elapsed` de uma amostra e diga onde o tempo foi gasto.

## Nível 2 — Intermediário

### 7. Massa, correlação e assertions

- Leia [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).
- Leia [sessao_login.md](sessao_login.md).
- Exercício: abra `examples/spike/spike_quickpizza.jmx` e ache o JSON Extractor do token.
- Exercício: diga quais componentes da lista HTTP mantêm a sessão e quais só cuidam de cache.
- Exercício: explique por que captcha e campo oculto impedem um login gravado de funcionar.

### 8. Jornada completa

- Leia [cenario_completo.md](cenario_completo.md).
- Exercício: rode `tests/smoke/smoke_blazedemo_compra.jmx` e confirme a frase `Thank you for your purchase`.

### 9. Gravação e limpeza

- Leia [guia_gravacao_jmeter_recording_controller.md](guia_gravacao_jmeter_recording_controller.md).
- Leia [recursos_estaticos.md](recursos_estaticos.md).
- Abra `examples/gravacao/gravacao_limpa_blazedemo.jmx`.
- Exercício: liste o que uma gravação bruta costuma trazer a mais (CSS, imagens, nomes genéricos).
- Exercício: diga quando a home deve baixar recursos embutidos e quando o plano deve medir só a jornada.

### 10. Dimensionar a carga

- Leia [dimensionar_carga.md](dimensionar_carga.md).
- Exercício: preencha [modelo_plano_de_teste.md](modelo_plano_de_teste.md) para um sistema fictício com 20 mil visitas por dia.

### 11. Criar um plano novo

- Copie `tests/_modelo/plano_base.jmx` para `tests/load/meu_cenario.jmx`.
- Troque host, CSV e samplers.
- Exercício: rode com 1 usuário antes de qualquer carga.

### 12. Boas práticas

- Leia [boas_praticas.md](boas_praticas.md) e [troubleshooting.md](troubleshooting.md).
- Exercício: explique por que View Results Tree fica desligado no CLI.

## Nível 3 — Avançado

### 13. Plugins e perfis de carga

- Leia [jmeter_plugins.md](jmeter_plugins.md).
- Exercício: instale o Ultimate Thread Group e desenhe um spike com ramp-up, hold e shutdown.

### 14. Cenários reais do template

Rode, um de cada vez, com a carga padrão:

| Estratégia | Plano |
| --- | --- |
| Smoke | `tests/smoke/smoke_blazedemo_compra.jmx` |
| Load | `tests/load/load_jpetstore_jornada.jmx` |
| Stress | `tests/stress/stress_demoblaze_carrinho.jmx` |
| Spike | `tests/spike/spike_quickpizza_pedido.jmx` |
| Soak | `tests/soak/soak_gatling_jornada.jmx` |
| Breakpoint | `tests/breakpoint/breakpoint_restful_booker_jornada.jmx` |

Os comandos estão em [como_rodar_testes.md](como_rodar_testes.md).

### 15. CI, Maven e Taurus

- Leia [avancado_ci_maven_taurus.md](avancado_ci_maven_taurus.md).
- Exercício: descreva um gate de smoke que falha se a taxa de erro passar de 1%.

### 16. Referências da comunidade

- Leia [referencias_repositorios.md](referencias_repositorios.md).
- Exercício: escolha um padrão daqueles repositórios e diga se ele entra agora ou depois neste template.

## Atividades correspondentes

| Nível | Atividades |
| --- | --- |
| Iniciante | 01 a 04 |
| Intermediário | 05 a 09 |
| Avançado | 10 a 12 |

## Critério de conclusão

Você concluiu a trilha quando consegue:

1. Explicar a diferença entre smoke, load, stress, spike, soak e breakpoint.
2. Montar um plano na GUI com CSV, correlação e assertion.
3. Rodar em CLI e ler p95, p99 e taxa de erro.
4. Preencher um plano de teste com carga justificada.
5. Recusar carga alta em site compartilhado.
6. Concluir a [prova de autonomia](../atividades/12_prova_de_autonomia.md) com relatório repetível.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual*. [https://jmeter.apache.org/usermanual/](https://jmeter.apache.org/usermanual/)
- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018.
