# Glossário

Os termos abaixo aparecem no livro e no relatório da equipe. A definição segue o uso deste laboratório. Quando o termo vem de norma ou do manual do JMeter, a referência está no capítulo correspondente.

**APDEX.** Índice de satisfação entre 0 e 1, calculado a partir de um limiar de tempo. O dashboard do JMeter usa, por padrão, 500 ms para satisfeito e 1 500 ms para tolerado.

**Assertion.** Regra que decide se a amostra passou. Pode olhar código, texto, duração ou campo JSON.

**Baseline.** Primeiro resultado de referência, obtido com a mesma jornada, massa, carga e ambiente. A comparação seguinte usa esse resultado.

**Benchmark.** Comparação de desempenho entre versões, ambientes ou produtos, com o mesmo roteiro.

**Capacidade.** Carga máxima que o sistema atende ainda dentro do SLA.

**Carga.** Quantidade de trabalho aplicada ao sistema: usuários simultâneos, taxa de chegada ou volume de dados.

**Connect.** Tempo, no JMeter, para abrir a conexão TCP e, em HTTPS, a negociação TLS.

**Correlação.** Extração de um valor da resposta para reutilizá-lo na requisição seguinte.

**Dashboard.** Relatório HTML gerado pelo JMeter com `-e -o`, com tabelas e gráficos.

**elapsed.** Tempo total da amostra, do envio até o último byte da resposta. É o tempo de resposta do JMeter.

**Gargalo.** Recurso que limita o sistema primeiro, como CPU, pool, disco ou link.

**Jornada.** Sequência de ações de um usuário, do início ao fim do objetivo de negócio.

**Latency.** Tempo, no JMeter, do envio até o primeiro byte da resposta. Inclui o Connect.

**Listener.** Elemento que mostra ou grava resultado. No CLI, o resultado oficial é o `.jtl`.

**Modelo aberto.** Carga definida por taxa de chegada. Novos pedidos entram mesmo se o servidor estiver lento.

**Modelo fechado.** Carga definida por quantidade fixa de threads. A thread espera a resposta antes de seguir. É o Thread Group clássico.

**p95.** Percentil 95. 95% das amostras levaram até esse tempo. Os 5% restantes levaram mais.

**Pacing.** Intervalo entre o início de uma iteração e o início da próxima.

**Percentil.** Valor abaixo do qual cai aquela porcentagem das amostras ordenadas.

**Platô.** Trecho do teste com carga estável. O SLA se mede aqui.

**Ramp-down.** Saída gradual das threads no fim do teste.

**Ramp-up.** Tempo para todas as threads entrarem.

**Sampler.** Elemento que envia a requisição. Neste laboratório, o HTTP Request.

**Saturação.** Ponto em que o recurso chegou ao máximo e as requisições passam a esperar em fila.

**SLA.** Acordo de nível de serviço com o cliente.

**SLI.** Indicador medido para verificar o SLO, como o p95 de uma transação.

**SLO.** Meta interna de nível de serviço, em geral com folga em relação ao SLA.

**Smoke.** Teste curto, com carga mínima, para validar script, massa e ambiente.

**Think time.** Pausa entre ações, para representar o tempo humano.

**Thread.** No JMeter, um usuário virtual.

**Throughput.** Amostras ou transações concluídas por unidade de tempo.

**Timeout.** Limite de espera. Estourado, a amostra falha sem código HTTP útil.

**Transaction Controller.** Controlador que agrupa os passos da jornada e pode gerar uma amostra pai com o tempo total.

**Usuário simultâneo.** Thread ativa ao mesmo tempo que outras.

**Warmup.** Aquecimento antes da medição, para cache, JIT e ramp-up não misturarem o platô.

**CLI.** Modo não gráfico do JMeter, acionado com `-n`. É o modo da carga oficial.

**CSRF.** Token de formulário que muda a cada abertura da página. O plano extrai o valor da resposta anterior e o reenvia.

**CSV.** Arquivo de massa, em geral em `data/`, lido pelo CSV Data Set Config.

**Follow Redirects.** Opção do HTTP Request que segue o `302` e grava o código final.

**GUI.** Interface gráfica do JMeter. Serve para montar e depurar.

**JMX.** Arquivo do plano de teste.

**JTL.** Arquivo de resultado, amostra por amostra. Neste laboratório, `resultado.jtl`.

**Non HTTP response code.** Marca do JMeter quando a resposta nem chega, como timeout ou conexão recusada.

**Once Only Controller.** Controlador que executa o login só na primeira volta da thread.

**Recursos embutidos.** CSS, JavaScript, imagem e fonte que o navegador baixa depois do HTML.
