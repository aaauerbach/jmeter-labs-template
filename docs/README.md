# Documentação do template

Índice dos guias deste repositório. Na primeira vez, siga a [trilha de aprendizado](trilha_aprendizado.md) e aplique as [atividades práticas](../atividades/README.md).

Para estudar no papel, os mesmos guias estão reunidos no [livro em PDF](livro/README.md), com figuras e as atividades no final.

## Ordem de estudo

### Base

1. [Trilha de aprendizado](trilha_aprendizado.md) — caminho do iniciante ao avançado.
2. [Fundamentos de teste de performance](fundamentos_performance.md) — o que o teste mede, HTTP e critério de aceite.
3. [Pré-requisitos](pre_requisitos.md) — Java, JMeter e pasta `C:\jmeter`.
4. [Estrutura do repositório](estrutura_repositorio.md) — função de cada pasta.
5. [Como rodar os exemplos](como_rodar_exemplos.md) — aulas curtas em `examples/`.
6. [Executar JMeter pelo CMD](executar_jmeter_cmd.md) — flags e dashboard HTML.
7. [Componentes do plano de teste](componentes_jmeter.md) — árvore, tipos e ordem de execução.
8. [Montar um plano na GUI](montar_plano_na_gui.md) — construção passo a passo.

### Método

9. [Plano de testes de performance](exemplos_plano_testes_performance.md) — objetivos, tipos de teste e duração.
10. [Modelo de plano de teste](modelo_plano_de_teste.md) — folha para copiar antes do JMX.
11. [Dimensionar a carga](dimensionar_carga.md) — threads, ramp-up, think time e duração.
12. [CSV, correlação, assertions e resultados](massa_csv_correlacao_assertions.md) — massa e extração.
13. [Sessão de login](sessao_login.md) — cookie, cabeçalho, token, captcha e as dificuldades do login.
14. [Cenário completo](cenario_completo.md) — jornadas ponta a ponta em `tests/`.
15. [Como rodar os cenários completos](como_rodar_testes.md) — comandos de `tests/`.
16. [Analisar resultados](analisar_resultados.md) — p95, p99, erro e dashboard.
17. [Indicadores e terminologia](indicadores_performance.md) — ambiente, volume, tempo de resposta, latência e largura de banda.
18. [Códigos de status HTTP](status_http.md) — o que cada código pede para investigar.
19. [Defeitos de performance](defeitos_performance.md) — defeitos de performance, funcionais, estruturais e de segurança.
20. [Gravação de requisições](guia_gravacao_jmeter_recording_controller.md) — quando o fluxo vier do navegador.
21. [Recursos estáticos](recursos_estaticos.md) — CSS, JS, imagens, download paralelo e filtros da gravação.

### Operação

22. [Boas práticas](boas_praticas.md) — hábitos de script, carga e relatório.
23. [Plugins](jmeter_plugins.md) — Plugins Manager e Ultimate Thread Group.
24. [Uso ético dos sites compartilhados](uso_etico_sites_compartilhados.md) — carga baixa nos ambientes públicos.
25. [Troubleshooting](troubleshooting.md) — problemas comuns.

### Avançado

26. [CI, Maven, Taurus e monitoramento](avancado_ci_maven_taurus.md) — depois do laboratório local.
27. [Referências da comunidade](referencias_repositorios.md) — o que foi estudado em repositórios públicos.

### Prática

28. [Atividades](../atividades/README.md) — 12 exercícios, do laboratório à prova de autonomia.

## Mapa rápido

| Preciso de... | Abra |
| --- | --- |
| Seguir a aula do zero | [trilha_aprendizado.md](trilha_aprendizado.md) |
| Entender o que o teste mede | [fundamentos_performance.md](fundamentos_performance.md) |
| Ler a árvore de um plano | [componentes_jmeter.md](componentes_jmeter.md) |
| Imprimir o material | [livro/livro_testes_performance_jmeter.pdf](livro/livro_testes_performance_jmeter.pdf) |
| Aplicar o que estudei | [atividades/README.md](../atividades/README.md) |
| Instalar e validar o ambiente | [pre_requisitos.md](pre_requisitos.md) |
| Rodar um exemplo agora | [como_rodar_exemplos.md](como_rodar_exemplos.md) |
| Rodar uma jornada completa | [como_rodar_testes.md](como_rodar_testes.md) |
| Montar um teste novo | [montar_plano_na_gui.md](montar_plano_na_gui.md) e `tests/_modelo/plano_base.jmx` |
| Manter a sessão depois do login | [sessao_login.md](sessao_login.md) |
| Baixar CSS, JS e imagem como o navegador | [recursos_estaticos.md](recursos_estaticos.md) |
| Filtrar a gravação | [guia_gravacao_jmeter_recording_controller.md](guia_gravacao_jmeter_recording_controller.md) e [recursos_estaticos.md](recursos_estaticos.md) |
| Começar um projeto novo | Branch `projeto-base`, só com as pastas necessárias |
| Pedir para uma IA criar o cenário | [AGENTS.md](../AGENTS.md) |
| Calcular usuários e duração | [dimensionar_carga.md](dimensionar_carga.md) |
| Ler o dashboard | [analisar_resultados.md](analisar_resultados.md) |
| Entender latência, throughput ou um termo de performance | [indicadores_performance.md](indicadores_performance.md) |
| Entender um código 4xx, 5xx ou timeout | [status_http.md](status_http.md) |
| Investigar timeout, cache, memory leak, pool ou balanceador | [defeitos_performance.md](defeitos_performance.md) |
| Resolver um erro de execução | [troubleshooting.md](troubleshooting.md) |
