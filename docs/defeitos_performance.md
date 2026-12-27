# Defeitos de performance

Os defeitos que um teste de carga costuma revelar. Nem todos são lentidão: a carga também expõe erro funcional, limite de infraestrutura e falha de segurança.

Cada defeito traz a categoria, o sintoma, como aparece no JMeter e o que investigar.

## Objetivos

Ao final deste capítulo, você será capaz de classificar o defeito, ligar o sintoma do JMeter à causa provável e dizer qual evidência do servidor confirma o achado.

Voltar ao [índice](README.md).

## 1. Categorias

| Categoria | O que indica | Quem costuma corrigir |
| --- | --- | --- |
| Performance | O sistema funciona, mas fica lento ou degrada com o tempo | Desenvolvimento e banco de dados |
| Funcional | O sistema responde, mas o resultado está errado | Desenvolvimento |
| Estrutural | A causa está na arquitetura, na rede ou na configuração | Infraestrutura e operação |
| Segurança | O sistema expõe dado ou permite abuso | Segurança e desenvolvimento |

Um defeito pode ter mais de uma categoria. Uma falha de cache, por exemplo, pode deixar o sistema lento, entregar dado velho ou mostrar dado de outro usuário.

Durante a investigação, parta do sintoma. No relatório, classifique pela causa confirmada.

## 2. Visão geral

| Defeito | Categoria | Teste que mais revela | Sinal no JMeter |
| --- | --- | --- | --- |
| Timeout | Performance | Stress, spike | `SocketTimeoutException`, `504` |
| Tempo de resposta alto | Performance | Load, stress | p95 acima do SLA |
| Latência alta | Performance e estrutural | Load | `Latency` perto de `elapsed` |
| Memory leak | Performance | Soak | Tempo sobe aos poucos e termina em `5xx` |
| Pool de conexões esgotado | Performance e estrutural | Stress, breakpoint | Tempo sobe em degrau a partir de certo número de usuários |
| Consulta lenta no banco | Performance | Load, teste de volume | Uma transação lenta até com 1 usuário |
| Contenção e deadlock | Performance e funcional | Stress com escrita | Throughput para de subir e erros intermitentes |
| Pausa de garbage collection | Performance | Load, soak | Picos em todas as transações no mesmo instante |
| Corrupção de dados | Funcional | Load, stress com escrita | Assertion de corpo falha sem erro HTTP |
| Operação perdida | Funcional | Load com escrita | Tudo verde no JMeter e registro faltando no banco |
| Resposta incompleta | Funcional | Stress, spike | `200` com corpo vazio, truncado ou de erro |
| Falha de caching | Estrutural, funcional e segurança | Load, soak | Tempo não melhora depois do warmup |
| Load balancer | Estrutural e funcional | Load, stress | Erro em proporção fixa ou sessão perdida |
| Largura de banda | Estrutural | Load com recurso estático | KB/s parado no teto e tempo subindo |
| Limite de configuração | Estrutural | Stress, breakpoint | Erros começam sempre no mesmo número de usuários |
| Dependência externa lenta | Estrutural | Load | Só as transações que chamam o terceiro ficam lentas |
| Escalabilidade e autoscaling | Estrutural | Spike, stress | Mais servidores não aumentam o throughput |
| Exposição de dados | Segurança | Qualquer teste com login | Corpo mostra dado de outro usuário |
| Limite de requisições | Segurança e funcional | Spike, stress | `429` cedo demais, ou queda sem nenhum `429` |
| Dado sensível na URL | Segurança | Qualquer teste | Token ou senha visível na URL do `.jtl` |

O JMeter mostra o sintoma. A causa se confirma com log e monitoração do servidor.

## 3. Timeouts

**Categoria:** performance.

**O que é:** a resposta não chegou dentro do tempo limite.

**Como aparece:**

- `Non HTTP response code: java.net.SocketTimeoutException`, quando o JMeter desistiu de esperar
- `504 Gateway Timeout`, quando o proxy ou balanceador desistiu
- tempo de resposta igual ao limite configurado em muitas amostras

**O que fazer:**

1. Configure **Connect** e **Response** timeout em **HTTP Request Defaults → Advanced**. Use o mesmo limite que o usuário real tolera.
2. Compare o horário dos timeouts com o gráfico **Active Threads Over Time**.
3. No servidor, procure pool de conexões esgotado, fila cheia ou consulta lenta no banco.

Sem timeout configurado, uma requisição presa segura a thread e o teste para de gerar carga. Os códigos estão em [status_http.md](status_http.md).

## 4. Tempo de resposta alto

**Categoria:** performance.

**O que é:** o sistema responde, mas acima do SLA.

**Como aparece:** p95 e p99 acima do combinado, ou subindo junto com as threads.

**O que fazer:**

1. Separe `Connect`, `Latency` e `elapsed`, como em [indicadores_performance.md](indicadores_performance.md).
2. Ache a transação que puxa o resultado na tabela **Statistics**.
3. Veja se o tempo sobe junto com a carga. Se sobe, há saturação. Se já é alto com 1 usuário, o problema é de código ou de consulta, não de carga.

## 5. Latência alta

**Categoria:** performance e estrutural.

**O que é:** demora até o primeiro byte da resposta.

**Como aparece:** `Latency` ocupa quase todo o `elapsed`.

**O que fazer:**

1. `Connect` alto aponta rede, TLS ou servidor sem aceitar conexão.
2. `Connect` baixo e `Latency` alto apontam processamento no servidor.
3. Rode o gerador perto do alvo. Distância geográfica soma latência que não é do sistema.

## 6. Memory leak

**Categoria:** performance.

**O que é:** a aplicação guarda memória e não libera. Cada hora consome um pouco mais.

**Como aparece:** num soak, o tempo de resposta sobe devagar, sem a carga mudar. No fim surgem `500`, `503` ou queda do serviço.

**O que fazer:**

1. Rode soak com carga moderada e constante por horas, em ambiente autorizado.
2. Monitore memória e garbage collector no servidor. Memória que não volta ao patamar depois de cada coleta é o sinal.
3. Compare o primeiro e o último trecho do platô.

O gerador também pode vazar memória. Não deixe **View Results Tree** ligado em teste longo.

## 7. Pool de conexões esgotado

**Categoria:** performance e estrutural.

**O que é:** acabam as conexões com o banco ou as threads de atendimento do servidor. As requisições seguintes esperam na fila.

**Como aparece:**

- o tempo sobe em degrau a partir de um número de usuários
- a CPU do servidor continua baixa
- timeouts ou `500`, com mensagem de conexão indisponível no log do servidor

**O que fazer:**

1. Monitore conexões ativas contra o máximo do pool.
2. Suba a carga em degraus, como no breakpoint, para achar o número em que o degrau aparece.
3. Ajuste o tamanho do pool ou reduza o tempo que cada requisição segura a conexão.

## 8. Consulta lenta no banco

**Categoria:** performance.

**O que é:** uma consulta sem índice ou mal escrita, que piora conforme a base cresce.

**Como aparece:** uma transação específica tem `Latency` alta mesmo com 1 usuário. Em base grande, piora.

**O que fazer:**

1. Peça o log de consultas lentas do banco no horário do teste.
2. Rode a mesma jornada com uma base do tamanho de produção. É o teste de volume descrito em [indicadores_performance.md](indicadores_performance.md).
3. Compare o tempo da transação antes e depois da correção.

## 9. Contenção e deadlock

**Categoria:** performance e funcional.

**O que é:** várias threads disputam o mesmo registro ou trava. Elas esperam umas pelas outras, ou o banco cancela uma delas.

**Como aparece:**

- throughput para de subir com CPU baixa
- erros intermitentes só em operações de escrita
- deadlock registrado no log do banco

**O que fazer:**

1. Use massa única por thread. Assim você separa a contenção causada pela massa da contenção do sistema.
2. Peça ao time a lista de travas no banco durante o teste.
3. Repita com mais usuários e veja se o erro cresce junto.

## 10. Pausa de garbage collection

**Categoria:** performance.

**O que é:** em Java ou .NET, a aplicação para por alguns instantes para limpar a memória.

**Como aparece:** picos de tempo em todas as transações no mesmo segundo, repetidos em intervalos.

**O que fazer:**

1. Peça o log de garbage collection do servidor.
2. Compare o horário das pausas com os picos do gráfico **Response Times Over Time**.
3. Pausas cada vez maiores num soak podem indicar memory leak.

## 11. Corrupção de dados

**Categoria:** funcional.

**O que é:** sob concorrência, o sistema grava valor errado. Exemplos: pedido duplicado, estoque negativo, total que não bate.

**Como aparece:** o HTTP volta `200`, mas o corpo traz outro valor. Às vezes surge `409 Conflict`.

**O que fazer:**

1. Use massa única por thread. Dois usuários no mesmo registro escondem ou provocam o defeito.
2. Depois de gravar, leia de volta e confira o valor com assertion de corpo.
3. Ao final, confira no banco a quantidade de registros criados contra a quantidade de amostras com sucesso.

A correlação e as assertions estão em [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).

## 12. Operação perdida

**Categoria:** funcional.

**O que é:** o sistema responde sucesso, mas não grava. Também acontece quando uma fila descarta mensagens sob carga.

**Como aparece:** todas as amostras ficam verdes no JMeter, mas faltam registros no banco.

**O que fazer:**

1. Extraia o id criado e consulte o registro numa requisição seguinte.
2. Ao final, compare a quantidade de amostras de criação com sucesso com a quantidade de registros no banco.
3. Peça ao time o tamanho das filas e as mensagens descartadas.

## 13. Resposta incompleta

**Categoria:** funcional.

**O que é:** sob carga, o sistema devolve corpo vazio, JSON cortado ou uma página de "tente mais tarde" com código `200`.

**Como aparece:**

- assertion de texto falha com HTTP `200`
- a coluna `bytes` do `.jtl` fica muito menor que o normal para aquela transação

**O que fazer:**

1. Valide no corpo um texto que só existe na resposta certa.
2. Em API, use **JSON Assertion** no campo principal.
3. Compare o tamanho da resposta com o do smoke.

## 14. Falha de caching

**Categoria:** estrutural, funcional e segurança.

**O que é:** o cache não funciona, guarda dado errado ou expira todo de uma vez.

**Como aparece:**

- o tempo continua alto depois do aquecimento, porque tudo vai ao banco
- CSS, JS e imagem são baixados de novo em toda volta, sem `304`
- picos de tempo em intervalo regular, quando o cache expira e muitas threads recarregam ao mesmo tempo
- dado desatualizado na resposta, que é a parte funcional
- dado de outro usuário na resposta, que é a parte de segurança

**O que fazer:**

1. Use o **HTTP Cache Manager** quando o teste representa navegador. Veja [recursos_estaticos.md](recursos_estaticos.md).
2. Compare o primeiro minuto com o platô. Cache funcionando deixa o platô mais rápido.
3. Peça ao time a taxa de acerto do cache do servidor.

## 15. Load balancer

**Categoria:** estrutural e funcional.

**O que é:** o balanceador distribui as requisições entre servidores. Ele pode distribuir mal, perder a sessão ou mandar tráfego para um nó com defeito.

**Como aparece:**

- erro em proporção fixa, como 1 em cada 3 requisições, quando um de três nós falha
- usuário perde o login no meio da jornada e volta `401` ou a tela de login
- um servidor com CPU alta e os outros parados

**O que fazer:**

1. Confira se a sessão é presa ao nó (sticky session) ou compartilhada.
2. Use **DNS Cache Manager** quando o balanceamento é por DNS. Sem ele, a JVM pode guardar o IP resolvido e concentrar as threads num mesmo servidor. Veja [sessao_login.md](sessao_login.md).
3. Monitore cada nó separadamente.

## 16. Largura de banda

**Categoria:** estrutural.

**O que é:** o link de rede, do gerador ou do servidor, chegou ao limite.

**Como aparece:** o gráfico **Bytes Throughput Over Time** fica parado num teto, enquanto o tempo de download (`elapsed` menos `Latency`) sobe.

**O que fazer:**

1. Converta KB/s em Mbps e compare com o link, como em [indicadores_performance.md](indicadores_performance.md).
2. Se o teto é do gerador, distribua a carga ou rode mais perto do alvo.
3. Se é do servidor, verifique compressão, tamanho de imagens e uso de CDN.

## 17. Limite de configuração

**Categoria:** estrutural.

**O que é:** algum limite configurado no servidor é menor que a carga. Exemplos: máximo de conexões do servidor web, threads de atendimento, arquivos abertos ou disco cheio de log.

**Como aparece:**

- os erros começam sempre no mesmo número de usuários, rodada após rodada
- `Non HTTP response code: org.apache.http.conn.HttpHostConnectException` ou `503`
- CPU e memória do servidor ainda com folga

**O que fazer:**

1. Anote o número exato de usuários em que o erro começa.
2. Compare com a configuração do servidor web, do servidor de aplicação e do sistema operacional.
3. Confira o espaço em disco depois de testes longos.

## 18. Dependência externa lenta

**Categoria:** estrutural.

**O que é:** um serviço de terceiro, como pagamento, frete ou e-mail, atrasa a jornada inteira.

**Como aparece:** só as transações que chamam o terceiro ficam lentas ou dão timeout. As demais seguem normais.

**O que fazer:**

1. Liste quais transações dependem de serviço externo.
2. Em ambiente de teste, combine com a equipe um simulador do serviço.
3. Não gere carga em serviço de terceiro sem autorização dele.

## 19. Escalabilidade e autoscaling

**Categoria:** estrutural.

**O que é:** o sistema não ganha capacidade quando recebe mais servidores, ou o autoscaling demora mais que o pico.

**Como aparece:**

- num stress, o throughput fica igual com 1 ou 2 servidores
- num spike, os erros aparecem nos primeiros minutos e somem quando os novos servidores sobem

**O que fazer:**

1. Rode o mesmo teste com 1 e com 2 servidores e compare o throughput.
2. No spike, meça quanto tempo o autoscaling leva para reagir.
3. Procure o recurso compartilhado que não escala junto, como o banco.

## 20. Exposição de dados

**Categoria:** segurança.

**O que é:** sob carga, o sistema mostra dado que não deveria. Exemplos: dado de outro usuário, stack trace ou detalhe interno na página de erro.

**Como aparece:**

- o corpo da resposta traz nome, pedido ou token de outra thread
- a página de erro `500` mostra exceção, SQL ou caminho de servidor

**O que fazer:**

1. Valide no corpo um dado do próprio usuário da thread, vindo do CSV.
2. Acrescente uma Response Assertion com **Not** para textos como `Exception` e `SQLException`.
3. Trate o próprio `.jtl` e o dashboard como dado sensível. Não versione token, cookie nem senha.

Esse defeito costuma vir de cache ou sessão compartilhada entre usuários. Relate como falha de segurança, não só de performance.

## 21. Limite de requisições

**Categoria:** segurança e funcional.

**O que é:** o sistema não limita o volume de requisições, ou limita errado.

**Como aparece:**

- sem limite, poucos clientes derrubam o serviço sem nenhum `429`. É um risco de negação de serviço.
- com limite errado, usuários legítimos recebem `429` com carga normal

**O que fazer:**

1. Combine com a equipe de segurança qual é o limite esperado.
2. Lembre que o JMeter sai de um único IP. Em ambiente de teste, peça a liberação desse IP ou use vários geradores.
3. Relate a falta de limite como risco de segurança.

## 22. Dado sensível na URL

**Categoria:** segurança.

**O que é:** token, senha ou documento pessoal enviados na URL. A URL fica gravada em log de acesso, proxy, `.jtl` e dashboard.

**Como aparece:** a coluna `URL` do `.jtl` ou a tela do View Results Tree mostram o valor sensível.

**O que fazer:**

1. Relate o defeito. Token e senha devem ir em header ou no corpo.
2. Não publique o `.jtl` nem o dashboard desse teste fora da equipe.
3. Não versione resultado. A regra está em [sessao_login.md](sessao_login.md).

## Checklist

- [ ] Categoria do defeito registrada no relatório
- [ ] Timeout configurado no HTTP Request Defaults
- [ ] Assertion de corpo em toda gravação de dado
- [ ] Massa única por thread em fluxo de escrita
- [ ] Registros do banco conferidos contra as amostras com sucesso
- [ ] Monitoração de memória, pool e de cada nó do servidor
- [ ] Soak planejado quando o risco for memory leak
- [ ] Achado de exposição de dados relatado como falha de segurança

## Para revisar

1. O tempo sobe em degrau a partir de 40 usuários e a CPU continua baixa. Qual defeito investigar primeiro?
2. Todas as amostras estão verdes e faltam pedidos no banco. Qual categoria e qual conferência fazer?
3. Por que exposição de dado de outro usuário não se relata só como lentidão?

## Síntese

- Parta do sintoma. Classifique pela causa confirmada.
- JMeter mostra o lado do cliente. Log e monitoração confirmam a causa.
- Nem todo defeito revelado pela carga é lentidão.
- Exposição de dado se relata como falha de segurança.

## Referências

- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018.
- Apache Software Foundation. *Apache JMeter User's Manual — Glossary*. [https://jmeter.apache.org/usermanual/glossary.html](https://jmeter.apache.org/usermanual/glossary.html)
- ISO/IEC 25010:2011. Características de qualidade de produto.
