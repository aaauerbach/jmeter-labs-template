# Códigos de status HTTP

Todo sampler HTTP grava um código de resposta. Este capítulo mostra só os códigos que aparecem em teste de performance e o que cada um pede para investigar. A lista oficial completa está na RFC 9110. Aqui entra o que o aluno precisa para ler o `.jtl` e decidir o próximo passo.

## Objetivos

Ao final deste capítulo, você será capaz de separar sucesso HTTP de sucesso da jornada, investigar `4xx`, `5xx` e erro sem código, e configurar a assertion do código esperado.

Voltar ao [índice](README.md).

## 1. Como o JMeter decide sucesso

O HTTP Request marca a amostra como sucesso quando o código fica entre `200` e `399`. De `400` em diante, a amostra falha.

Isso não prova que a jornada funcionou. Um login recusado pode voltar `200` com o formulário de novo. Por isso os planos deste repositório validam o código **e** o corpo.

Quando **Follow Redirects** está ligado, o JMeter segue o `302` e grava o código final. O redirecionamento aparece como subamostra no View Results Tree.

Se a página baixa recursos embutidos, um CSS ou imagem com erro também falha a amostra da página.

## 2. Famílias

| Família | Leitura no teste |
| --- | --- |
| `2xx` | O servidor aceitou. Confira o corpo. |
| `3xx` | Redirecionamento ou cache. |
| `4xx` | O pedido está errado: script, massa, sessão ou limite. |
| `5xx` | O servidor falhou. Sob carga, é sinal de gargalo. |

Regra prática: `4xx` costuma ser problema do script ou da massa. `5xx` costuma ser problema do sistema testado.

## 3. Códigos mais comuns

| Código | Nome | O que investigar |
| --- | --- | --- |
| `200` | OK | Valide o corpo. Sozinho não prova sucesso. |
| `201` | Created | Comum em `POST` que cria registro. Ajuste a assertion. |
| `204` | No Content | Resposta sem corpo. Não use assertion de texto. |
| `301` / `302` | Redirect | Normal depois de login e formulário. Mantenha Follow Redirects ligado. |
| `304` | Not Modified | Cache do navegador. Aparece com o HTTP Cache Manager. |
| `400` | Bad Request | Corpo, parâmetro ou JSON montado errado. |
| `401` | Unauthorized | Token ausente, vencido ou não extraído. |
| `403` | Forbidden | Usuário sem permissão, CSRF inválido ou bloqueio do servidor. |
| `404` | Not Found | URL errada ou id da correlação vazio. |
| `409` | Conflict | Dois usuários usando o mesmo registro. Revise a massa. |
| `429` | Too Many Requests | Limite de tentativas. Reduza a taxa, não é lentidão. |
| `500` | Internal Server Error | Erro na aplicação. Leia o log do servidor. |
| `502` | Bad Gateway | Proxy ou balanceador não recebeu resposta válida do serviço. |
| `503` | Service Unavailable | Serviço fora ou sem capacidade. Comum no limite da carga. |
| `504` | Gateway Timeout | O serviço atrás do proxy demorou demais. |

Exemplos deste repositório:

- DemoBlaze devolve `200` com `errorMessage` no corpo. Veja [troubleshooting.md](troubleshooting.md).
- Restful Booker devolve `418` sem o header `Accept: application/json`. É um código fora do padrão, típico de API de estudo.
- A loja Gatling devolve `400` quando o carrinho vai sem `sessionId`.
- QuickPizza devolve `401` quando o token não segue no header.

## 4. Erro sem código HTTP

Quando a resposta nem chega, o `.jtl` grava `Non HTTP response code` seguido da exceção Java.

| Mensagem | O que significa |
| --- | --- |
| `java.net.SocketTimeoutException` | O servidor não respondeu dentro do timeout. |
| `org.apache.http.conn.HttpHostConnectException` | Conexão recusada. Serviço fora ou porta errada. |
| `java.net.UnknownHostException` | Host digitado errado ou DNS fora. |
| `javax.net.ssl.SSLHandshakeException` | Problema de certificado ou protocolo HTTPS. |
| `org.apache.http.NoHttpResponseException` | O servidor fechou a conexão sem responder. |

Sob carga, timeout e conexão recusada costumam aparecer antes do `5xx`. Configure **Connect** e **Response** timeout em **HTTP Request Defaults → Advanced**. Sem timeout, uma amostra presa segura a thread.

Se o erro surge com poucas threads, olhe primeiro a máquina do JMeter e a rede.

## 5. Validar o código certo

Use **Response Assertion**:

- **Field to Test:** Response Code
- **Pattern Matching Rules:** Equals
- **Patterns to Test:** o código esperado, como `200` ou `201`

Em teste negativo, quando o esperado é `401` ou `404`, marque **Ignore Status**. Sem isso, o JMeter já marca a amostra como falha antes da assertion.

Depois da assertion de código, acrescente a assertion de texto. O método está em [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).

## 6. Ler no resultado

- No `.jtl`, a coluna `responseCode` mostra o código e `failureMessage` mostra a assertion que falhou.
- No dashboard, abra **Errors** e **Top 5 Errors by sampler**. Eles agrupam os erros por código e por transação.
- Compare quando o erro começou com o gráfico de usuários ativos. `5xx` que cresce junto com as threads indica limite de capacidade.

A ordem completa de leitura está em [analisar_resultados.md](analisar_resultados.md).

## Checklist

- [ ] Assertion de código e de corpo em cada sampler importante
- [ ] Código esperado correto: `200`, `201` ou `204`
- [ ] Follow Redirects ligado onde o login redireciona
- [ ] Timeout configurado no HTTP Request Defaults
- [ ] Erros separados em `4xx`, `5xx` e `Non HTTP response code` no relatório

## Para revisar

1. Por que um login com HTTP 200 ainda pode ter falhado?
2. A amostra mostra `token_NAO_ENCONTRADO` e a chamada seguinte volta 401. O 401 é falha do servidor ou da correlação?
3. O que configurar para uma amostra presa não segurar a thread?

## Síntese

- O JMeter marca sucesso de 200 a 399. A jornada ainda precisa da assertion de corpo.
- `4xx` costuma ser script, massa ou sessão. `5xx` costuma ser o sistema sob carga.
- Timeout e conexão recusada aparecem como `Non HTTP response code`.
- Sem timeout, a thread fica presa.

## Referências

- Fielding, R.; Nottingham, M.; Reschke, J. (eds.). *HTTP Semantics*. RFC 9110, IETF, junho de 2022. Seção 15, Status Codes. [https://www.rfc-editor.org/info/rfc9110/](https://www.rfc-editor.org/info/rfc9110/)
- IANA. *Hypertext Transfer Protocol (HTTP) Status Code Registry*. [https://www.iana.org/assignments/http-status-codes](https://www.iana.org/assignments/http-status-codes)
- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference: HTTP Request, Response Assertion*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)
