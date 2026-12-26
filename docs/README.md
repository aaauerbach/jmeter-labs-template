# Documentação do template

Índice dos guias deste repositório. Na primeira vez, siga a [trilha de aprendizado](trilha_aprendizado.md) e aplique as [atividades práticas](../atividades/README.md).

## Ordem de estudo

### Base

1. [Trilha de aprendizado](trilha_aprendizado.md) — caminho do iniciante ao avançado.
2. [Pré-requisitos](pre_requisitos.md) — Java, JMeter e pasta `C:\jmeter`.
3. [Estrutura do repositório](estrutura_repositorio.md) — função de cada pasta.
4. [Como rodar os exemplos](como_rodar_exemplos.md) — aulas curtas em `examples/`.
5. [Executar JMeter pelo CMD](executar_jmeter_cmd.md) — flags e dashboard HTML.
6. [Montar um plano na GUI](montar_plano_na_gui.md) — construção passo a passo.

### Método

7. [Plano de testes de performance](exemplos_plano_testes_performance.md) — objetivos, tipos de teste e duração.
8. [Modelo de plano de teste](modelo_plano_de_teste.md) — folha para copiar antes do JMX.
9. [Dimensionar a carga](dimensionar_carga.md) — threads, ramp-up, think time e duração.
10. [CSV, correlação, assertions e resultados](massa_csv_correlacao_assertions.md) — massa e extração.
11. [Cenário completo](cenario_completo.md) — jornadas ponta a ponta em `tests/`.
12. [Como rodar os cenários completos](como_rodar_testes.md) — comandos de `tests/`.
13. [Analisar resultados](analisar_resultados.md) — p95, p99, erro e dashboard.
14. [Gravação de requisições](guia_gravacao_jmeter_recording_controller.md) — quando o fluxo vier do navegador.
15. [Recursos estáticos](recursos_estaticos.md) — CSS, JS, imagens, download paralelo e filtros da gravação.

### Operação

16. [Boas práticas](boas_praticas.md) — hábitos de script, carga e relatório.
17. [Plugins](jmeter_plugins.md) — Plugins Manager e Ultimate Thread Group.
18. [Uso ético dos sites compartilhados](uso_etico_sites_compartilhados.md) — carga baixa nos ambientes públicos.
19. [Troubleshooting](troubleshooting.md) — problemas comuns.

### Avançado

20. [CI, Maven, Taurus e monitoramento](avancado_ci_maven_taurus.md) — depois do laboratório local.
21. [Referências da comunidade](referencias_repositorios.md) — o que foi estudado em repositórios públicos.

### Prática

22. [Atividades](../atividades/README.md) — 12 exercícios, do laboratório à prova de autonomia.

## Mapa rápido

| Preciso de... | Abra |
| --- | --- |
| Seguir a aula do zero | [trilha_aprendizado.md](trilha_aprendizado.md) |
| Aplicar o que estudei | [atividades/README.md](../atividades/README.md) |
| Instalar e validar o ambiente | [pre_requisitos.md](pre_requisitos.md) |
| Rodar um exemplo agora | [como_rodar_exemplos.md](como_rodar_exemplos.md) |
| Rodar uma jornada completa | [como_rodar_testes.md](como_rodar_testes.md) |
| Montar um teste novo | [montar_plano_na_gui.md](montar_plano_na_gui.md) e `tests/_modelo/plano_base.jmx` |
| Baixar CSS, JS e imagem como o navegador | [recursos_estaticos.md](recursos_estaticos.md) |
| Filtrar a gravação | [guia_gravacao_jmeter_recording_controller.md](guia_gravacao_jmeter_recording_controller.md) e [recursos_estaticos.md](recursos_estaticos.md) |
| Começar um projeto novo | Branch `projeto-base`, só com as pastas necessárias |
| Calcular usuários e duração | [dimensionar_carga.md](dimensionar_carga.md) |
| Ler o dashboard | [analisar_resultados.md](analisar_resultados.md) |
| Resolver um erro de execução | [troubleshooting.md](troubleshooting.md) |
