# Troubleshooting

Problemas comuns ao usar este template. Voltar ao [índice da documentação](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de partir do sintoma, achar a causa mais comum e repetir o smoke com 1 usuário antes de voltar à carga.

Para entender um código HTTP ou um `Non HTTP response code`, veja [status_http.md](status_http.md).

## CSV não encontrado

**Sintoma:** o JMeter não lê a massa, ou a requisição sai com `${fromPort}` / `${categoryId}` literal.

**Causa mais comum:** o CMD não está na pasta do `.jmx`.

**O que fazer:**

1. Entre na pasta do plano, por exemplo `cd examples\smoke`.
2. Confirme que o arquivo existe em `data/`.
3. No CSV Data Set Config, o filename deve ser relativo, por exemplo `../../data/blazedemo_rotas.csv` ou `../../data/blazedemo_passageiros.csv`.
4. **Ignore first line** precisa estar `True`.
5. **Variable Names** precisa repetir o cabeçalho, por exemplo `fromPort,toPort`.

## HTTP 401

**Sintoma:** login até funciona, mas a próxima chamada volta 401.

**Causa mais comum:** o token não foi extraído ou o header `Authorization` não foi enviado.

**O que fazer:**

1. No spike da QuickPizza, o login precisa gravar a variável `token`.
2. O Header Manager da pizza precisa enviar `Token ${token}`.
3. Se o `.jtl` mostrar `token_NAO_ENCONTRADO`, o JSON Extractor não achou `$.token`.
4. Rode de novo o sampler de login na GUI com **View Results Tree** só durante a depuração.
5. Confira Cookie Manager, Header Manager e a diferença entre token e caixa de senha do servidor em [sessao_login.md](sessao_login.md).

## HTTP 404 ou 418 no Restful Booker

**Sintoma:** `GET /booking/${bookingId}` falha.

**O que fazer:**

1. A API exige o header `Accept: application/json`. Sem ele, `GET /booking/1` pode voltar 418.
2. Confirme que `bookingId` foi extraído da lista com `$[0].bookingid`.
3. A base de demonstração se reinicia periodicamente. Rode o plano de novo.

## Certificado da gravação

**Sintoma:** o navegador bloqueia HTTPS durante a gravação.

**O que fazer:**

1. Inicie o HTTP(S) Test Script Recorder para gerar `ApacheJMeterTemporaryRootCA.crt` em `C:\jmeter\bin\`.
2. Importe o certificado em **Autoridades de Certificação Raiz Confiáveis**.
3. Depois do estudo, remova o certificado.
4. O passo a passo está em [guia_gravacao_jmeter_recording_controller.md](guia_gravacao_jmeter_recording_controller.md).

## Proxy ficou ligado

**Sintoma:** o Chrome ou o Windows param de abrir sites depois da aula.

**O que fazer:**

1. Abra **Opções da Internet → Conexões → Configurações de LAN**.
2. Desmarque **Usar um servidor proxy para a rede local**.
3. Pare o Script Recorder no JMeter.

## Dashboard HTML não gera

**Sintoma:** o JMeter recusa `-o relatorio-html`.

**O que fazer:**

1. A pasta precisa estar vazia ou não existir.
2. Reexecute com `-f`, ou apague `relatorio-html` antes.
3. `-e` só funciona junto com `-o`.

## `jmeter` não é reconhecido

**Sintoma:** o CMD diz que `jmeter` não é um comando interno.

**O que fazer:** use o caminho completo:

```cmd
"C:\jmeter\bin\jmeter.bat" -n -t smoke_blazedemo.jmx -l resultado.jtl
```

## O teste não para

**Sintoma:** a execução CLI continua além do esperado.

**O que fazer:**

1. Smoke usa loops finitos. Os outros exemplos usam scheduler e duração.
2. Para encerrar, rode `C:\jmeter\bin\shutdown.cmd` ou `stoptest.cmd`.
3. Confira se `-Jduration=...` foi passado corretamente.

## Login pede captcha, MFA ou volta ao formulário

**Sintoma:** o `POST` de login responde, mas a área logada não abre. A página pode pedir captcha, código ou mostrar de novo usuário e senha.

**O que fazer:**

1. Confirme cookie, token e campo oculto em [sessao_login.md](sessao_login.md).
2. Captcha e MFA não são resolvidos pelo JMeter. Combine com a equipe o ambiente de teste.
3. Não reutilize valor de captcha gravado no navegador.
4. Valide um texto de sessão aberta, não só HTTP 200.
5. Se aparecer `429`, reduza a taxa de login e confira bloqueio de conta.

## Login do JPetStore volta para a tela de senha

**Sintoma:** `POST Login` não mostra `Sign Out`.

**O que fazer:**

1. O formulário exige `_sourcePage` e `__fp`.
2. A página `/account` tem dois formulários com esses campos: a busca e o login. O extrator precisa ler o formulário `action="/account/signon"`.
3. Confirme os Regex Extractors no `GET Formulario login`.
4. Se o `.jtl` mostrar `sourcePage_NAO_ENCONTRADO`, o HTML do login mudou.

## Compra do BlazeDemo não confirma

**Sintoma:** `POST Confirmar compra` não encontra `Thank you for your purchase`.

**O que fazer:**

1. A busca precisa extrair `flight`, `price` e `airline`.
2. No HTML atual, o campo vem como `value="43" name="flight"`.
3. Se aparecer `flight_NAO_ENCONTRADO`, o HTML da lista de voos mudou.
4. O Template do Regex Extractor precisa ser `$1$`.
5. Rode o smoke com 1 usuário na GUI e abra a resposta de `POST Buscar voos`.

## DemoBlaze devolve 200 e mesmo assim falha

**Sintoma:** o sampler está verde no código HTTP, mas a assertion de texto falha.

**O que fazer:**

1. Essa API usa HTTP 200 com `errorMessage` no corpo.
2. O login precisa conter `Auth_token`.
3. O carrinho usa o token extraído, não o nome do usuário.
4. `POST /deletecart` hoje responde `"Item deleted."`. O texto antigo `Delete complete` não aparece mais.

## Carrinho da loja Gatling volta 400

**Sintoma:** `POST /cart` responde `sessionId and cart are required`.

**O que fazer:**

1. Extraia `sessionId` de `GET /session`.
2. Envie o corpo `{"sessionId":"...","cart":[{"id":1,"quantity":1}]}`.
3. O checkout usa o mesmo corpo do carrinho.

## A home não baixa CSS nem imagem

**Sintoma:** o sampler da página responde, mas o View Results Tree não mostra os arquivos estáticos.

**O que fazer:**

1. No sampler da home, aba **Advanced**, marque **Retrieve All Embedded Resources**.
2. Marque **Parallel downloads. Number:** e use `6`.
3. Confira se **URLs must match** não está restrito demais.
4. Rode de novo com 1 usuário. O método está em [recursos_estaticos.md](recursos_estaticos.md).

## A gravação trouxe analytics, CSS e imagem

**Sintoma:** o Controlador de Gravação enche de arquivos estáticos e chamadas de terceiros.

**O que fazer:**

1. Pare o proxy.
2. Em **Requests Filtering**, clique em **Add suggested Excludes**.
3. Acrescente padrões de analytics, tag manager e redes sociais.
4. Se o arquivo tiver query depois da extensão, termine o padrão com `.*`.
5. Clique em **Restart** e grave de novo.
6. Se a página precisar desses arquivos na carga, baixe-os pelo sampler da home, não como sampler gravado um a um.

## Ainda falhou

1. Abra `jmeter.log` na pasta do cenário.
2. Procure `ERROR` e o caminho do CSV.
3. Rode o mesmo plano na GUI com 1 usuário para ver a resposta.
4. Volte ao CLI depois que o fluxo unitário passar.

## Síntese

- CSV literal quase sempre é pasta errada no CMD.
- 401 depois do login quase sempre é token não extraído ou header ausente.
- HTTP 200 com assertion falha pede leitura do corpo.
- Proxy e certificado de gravação precisam ser desfeitos.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Getting Started*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)
