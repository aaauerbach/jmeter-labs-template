# Sessão de login e componentes HTTP

Depois do login, o usuário continua autenticado nas páginas seguintes. No JMeter, isso não acontece sozinho. A thread precisa guardar cookie, token ou cabeçalho e reenviar essa prova na próxima requisição.

## Objetivos

Ao final deste capítulo, você será capaz de escolher o componente certo para cookie, token ou caixa de senha do servidor, correlacionar campo oculto e CSRF, e recusar um plano que tente resolver captcha ou MFA no script.

Na GUI em português, a lista de configuração HTTP mostra estes componentes:

| No menu | Nome em inglês | Papel na sessão |
| --- | --- | --- |
| Gerenciador de Cabeçalhos HTTP | HTTP Header Manager | Envia cabeçalhos como `Content-Type` e `Authorization`. |
| Padrões de Requisição HTTP | HTTP Request Defaults | Define host, porta, protocolo e implementação para os samplers. |
| Gerenciador de Autorização HTTP | HTTP Authorization Manager | Responde ao login do servidor, aquele que o navegador abre em caixa de diálogo. |
| Gerenciador do Cookie HTTP | HTTP Cookie Manager | Guarda e reenvia cookies, como o navegador. |
| Gerenciador de Cache HTTP | HTTP Cache Manager | Imita o cache do navegador. Não guarda a sessão de login. |
| DNS Cache Manager | DNS Cache Manager | Guarda a resolução de nome. Não guarda a sessão de login. |

Voltar ao [índice](README.md).

Coloque esses elementos no Test Plan ou no Thread Group. Cada thread virtual precisa da própria sessão. Um Cookie Manager no plano faz cada thread guardar cookies separados.

## 1. Separar os três jeitos de manter login

| Como o sistema autentica | O que o plano precisa |
| --- | --- |
| Formulário HTML e cookie de sessão | Cookie Manager. Exemplo: JPetStore. |
| API que devolve token | Extrator + Header Manager com `Authorization`. Exemplos: QuickPizza, DemoBlaze, Gatling. |
| API que devolve token em cookie | Login, extrator e Cookie Manager ou cabeçalho `Cookie`. Exemplo: Restful Booker. |
| Caixa de usuário e senha do servidor | Authorization Manager. |

O Cookie Manager não substitui a correlação. Se o login devolve um token no JSON, alguém precisa extrair esse valor e colocá-lo no cabeçalho da próxima chamada.

## 2. Padrões de Requisição HTTP

Use este componente para não repetir host, porta e protocolo em cada sampler.

- Protocol: `https`
- Server Name: `${__P(host,blazedemo.com)}`
- Port: `443`
- Implementation: `HttpClient4`

Os planos deste template já usam `HttpClient4`. O DNS Cache Manager só funciona com essa implementação.

O sampler herda o padrão. Nele, deixe o path, por exemplo `/account/signon`.

## 3. Gerenciador do Cookie HTTP

O Cookie Manager recebe o cookie da resposta de login e reenvia nas requisições seguintes do mesmo site. Cada thread tem o próprio armazenamento. Por isso dois usuários virtuais não misturam sessão.

1. Add → Config Element → HTTP Cookie Manager.
2. Deixe a política padrão.
3. Escolha o tipo de volta:
   - o mesmo usuário continua logado: deixe **Clear cookies each iteration?** desmarcado;
   - cada volta representa um usuário novo: marque essa opção e faça o login de novo.
4. Não cadastre cookie de sessão na mão, salvo quando o valor for fixo de laboratório. Cookie manual vale para todas as threads.

No JPetStore, o login usa `ACID` / `ACID`. O Once Only Controller faz o login uma vez. As voltas seguintes reaproveitam o cookie. O plano está em `tests/load/load_jpetstore_jornada.jmx`.

Se a página seguinte voltar para o formulário de login, o Cookie Manager está ausente, o login falhou, ou o campo oculto não foi correlacionado. No JPetStore, o POST precisa de `_sourcePage` e `__fp` do formulário `/account/signon`.

## 4. Gerenciador de Cabeçalhos HTTP

O Header Manager acrescenta ou troca cabeçalhos. Um Header Manager no Thread Group vale para os samplers filhos. Um Header Manager dentro de um sampler ajusta só aquela chamada. Se o mesmo nome aparecer duas vezes, o mais próximo do sampler prevalece.

Use-o quando a API pedir token no cabeçalho:

| Plano | Cabeçalho |
| --- | --- |
| QuickPizza | `Authorization: Token ${token}` |
| Gatling e-commerce | `Authorization: ${accessToken}` |
| DemoBlaze | o carrinho reutiliza o token extraído do login |
| Restful Booker | `Accept: application/json` e `Cookie: token=${token}` |

Também use `Content-Type: application/json` quando o corpo for JSON.

O passo a passo da extração está em [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).

## 5. Gerenciador de Autorização HTTP

Use o Authorization Manager quando o servidor pedir usuário e senha antes de entregar a página, com aquela caixa de diálogo do navegador. Isso é diferente do formulário HTML de login.

1. Add → Config Element → HTTP Authorization Manager.
2. Preencha **Base URL** com o endereço protegido.
3. Preencha usuário e senha. Pode usar variável de CSV, como `${username}` e `${password}`.
4. Escolha o mecanismo, em geral **BASIC** ou **DIGEST**.
5. Coloque a URL mais específica primeiro. O JMeter usa a primeira que casar.

A senha fica gravada no `.jmx`. Não versione senha real.

Os sites de estudo deste template usam formulário ou token. Eles não pedem essa caixa de diálogo.

## 6. Cache HTTP e DNS Cache Manager

O **Gerenciador de Cache HTTP** evita baixar de novo CSS e imagem. Ele não prova que o login continua válido. O método está em [recursos_estaticos.md](recursos_estaticos.md).

O **DNS Cache Manager** resolve o nome do host. Ele ajuda quando o ambiente tem vários servidores atrás de balanceador. Coloque-o no Test Plan ou no Thread Group, nunca dentro de um sampler. Ele não envia cookie nem token.

Neste laboratório, com um host público e carga baixa, o DNS Cache Manager pode ficar de fora. Entre no plano quando o sistema da equipe tiver vários IPs para o mesmo nome.

## 7. Once Only Controller

Login costuma acontecer uma vez por usuário virtual.

1. Add → Logic Controller → Once Only Controller.
2. Coloque dentro dele o GET do formulário, os extratores e o POST de login.
3. Deixe as páginas seguintes fora desse controlador.

Assim a primeira volta autentica. As voltas seguintes reaproveitam cookie ou token.

## 8. Dificuldades comuns no login

O JMeter fala HTTP. Ele não vê a tela, não lê imagem e não executa o JavaScript do navegador. Por isso o login gravado costuma falhar mesmo quando usuário e senha estão certos.

### Captcha

Captcha existe para separar pessoa de robô. O JMeter não resolve esse desafio.

No teste de performance, combine com a equipe um caminho autorizado no ambiente de teste:

1. Desligar o captcha só nesse ambiente, por flag ou configuração.
2. Ou aceitar um valor fixo de laboratório, também só nesse ambiente.
3. Registrar no relatório que o captcha de produção ficou fora da medição.

Não deixe essa exceção ligada em produção. Não grave código de captcha capturado no navegador para reutilizar em todas as threads. O desafio muda a cada tentativa.

Os sites de estudo deste template não pedem captcha.

### Campo oculto e CSRF

Muitos formulários mandam um valor que muda a cada abertura da página: `_csrf`, `csrfmiddlewaretoken`, `_sourcePage`, `__fp`, `execution`.

1. Faça o `GET` da página de login.
2. Extraia o campo daquela resposta, com CSS Selector Extractor, Boundary Extractor ou Regular Expression Extractor.
3. Envie `${nome_do_campo}` no `POST` da mesma thread.
4. Coloque um valor padrão fácil de achar, como `TOKEN_NAO_ENCONTRADO`.

Não copie o valor gravado no navegador. Na próxima execução ele já estará velho.

No JPetStore, a página `/account` tem dois formulários com `_sourcePage` e `__fp`. O extrator precisa ler o formulário `action="/account/signon"`. O detalhe está em [troubleshooting.md](troubleshooting.md).

Se o token vier em cookie, o Cookie Manager guarda o cookie. O formulário ainda pode exigir o mesmo valor em um campo ou cabeçalho. Extraia e reenvie.

### Login com HTTP 200 e sessão inválida

Alguns sistemas devolvem 200 e mostram de novo o formulário. O DemoBlaze faz isso quando o login falha.

Valide um sinal de sessão aberta: texto `Sign Out`, nome do usuário, ou token no corpo. Coloque também uma assertion negativa se a página ainda contiver a mensagem de erro.

### Um usuário para muitas threads

Se todas as threads usam a mesma conta, o servidor pode travar a sessão, misturar carrinho ou bloquear o usuário depois de algumas falhas.

Guarde contas de laboratório em CSV, uma por thread quando o fluxo exigir. Não recicle a mesma conta em login que bloqueia depois de poucas tentativas.

Separe no resultado os códigos `401`, `403` e `429`. `429` costuma ser limite de tentativas, não lentidão do servidor.

### Login em toda volta

Usuário real entra uma vez e depois navega. Se o plano fizer login em cada iteração, o teste mede o autenticador, não a jornada.

Use Once Only Controller quando a sessão durar a thread. Faça login em toda volta só quando o objetivo for medir a capacidade de autenticação. Escreva essa escolha no plano de teste.

Se a sessão expirar no meio do teste longo, o plano precisa entrar de novo. Trate isso como cenário próprio, não como erro aleatório.

### Redirecionamento, Referer e Origin

O login pode responder `302` e só então abrir a área logada. Deixe **Follow Redirects** ligado, ou grave e correlacione o destino.

Algumas aplicações conferem `Referer` ou `Origin`. Se o login falhar com cookie e token corretos, compare esses cabeçalhos com o que o navegador enviou.

### MFA, OTP e SSO

Código por aplicativo, SMS, push, chave física e login corporativo com várias páginas também travam um plano HTTP simples.

Combine com a equipe uma política de teste: conta de laboratório, ambiente isolado, ou sessão já autenticada quando o objetivo for só a aplicação. Não trate o contorno desses controles como parte do script.

SSO costuma trazer `SAMLRequest`, `SAMLResponse`, `RelayState` e token CSRF. Cada valor dinâmico precisa ser extraído da resposta anterior. Não reutilize uma asserção gravada.

### O que não versionar

Não grave no `.jmx` senha real, cookie de sessão, token de produção nem valor fixo de captcha. Use CSV de laboratório e `${__P(...)}` quando o valor mudar por ambiente.

## 9. Conferir com 1 usuário

1. Rode o login na GUI.
2. No **View Results Tree**, abra a resposta do login e confirme cookie ou token.
3. Abra a requisição seguinte e confirme que o cookie ou o cabeçalho `Authorization` foi enviado.
4. Confirme uma página que só existe depois do login, como `Sign Out` no JPetStore.
5. Se o formulário tiver captcha, campo oculto ou MFA, confirme o combinado com a equipe antes de subir a carga.
6. Só então aumente a carga, e somente em ambiente autorizado.

Se o login passar e a próxima chamada voltar 401, veja [troubleshooting.md](troubleshooting.md).

## Checklist

- [ ] HTTP Request Defaults com host parametrizado
- [ ] Cookie Manager presente quando houver sessão por cookie
- [ ] Header Manager com o token, quando a API pedir `Authorization`
- [ ] Authorization Manager só se o servidor abrir a caixa de usuário e senha
- [ ] Login em Once Only Controller, quando a sessão durar a thread inteira
- [ ] Correlação de token, cookie ou campo oculto
- [ ] Captcha, MFA e bloqueio de conta combinados com a equipe no ambiente de teste
- [ ] Contas de laboratório suficientes para as threads
- [ ] Assertion de sessão aberta, não só HTTP 200
- [ ] Cache Manager separado da prova de login
- [ ] Smoke com 1 usuário antes da carga

## Para revisar

1. Qual componente guarda o cookie, e qual envia o token no cabeçalho?
2. Por que o valor de `_csrf` gravado no navegador não serve na próxima execução?
3. O login devolve 200 e a página ainda mostra o formulário. O que a assertion precisa olhar?

## Síntese

- Cookie, token e caixa de senha do servidor pedem componentes diferentes.
- Campo oculto e CSRF se extraem da resposta anterior. Valor gravado envelhece.
- Captcha e MFA se combinam com a equipe no ambiente de teste.
- HTTP 200 no login não prova sessão aberta.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference: HTTP Cookie Manager, HTTP Header Manager, HTTP Authorization Manager*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)
- Fielding, R.; Nottingham, M.; Reschke, J. (eds.). *HTTP Semantics*. RFC 9110, IETF, 2022.
- Barth, A. *HTTP State Management Mechanism*. RFC 6265, IETF, 2011. [https://www.rfc-editor.org/info/rfc6265/](https://www.rfc-editor.org/info/rfc6265/)
- OWASP. *Cross-Site Request Forgery Prevention Cheat Sheet*. [https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
