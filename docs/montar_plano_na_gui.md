# Montar um plano na GUI

Este capítulo ensina a construir um plano do zero. Os arquivos em `examples/` e `tests/` já vêm prontos; aqui você aprende a chegar neles com as próprias mãos.

## Objetivos

Ao final deste capítulo, você será capaz de montar um plano HTTP com Thread Group, defaults, CSV, sampler, assertion, think time e Transaction Controller, e de salvar esse plano para o smoke com 1 usuário.

Voltar ao [índice](README.md).

## 1. Abrir o JMeter

```cmd
"C:\jmeter\bin\jmeter.bat"
```

A GUI serve para montar e depurar. A carga de verdade roda em CLI.

## 2. Elementos mínimos

Crie, nesta ordem:

1. **Test Plan** — já existe ao abrir.
2. **Thread Group** — botão direito no Test Plan → Add → Threads (Users) → Thread Group.
3. **HTTP Request Defaults** — Add → Config Element → HTTP Request Defaults.
4. **HTTP Cookie Manager** — Add → Config Element → HTTP Cookie Manager. Ele guarda o cookie do login e reenvia nas páginas seguintes.
5. **HTTP Cache Manager** — Add → Config Element → HTTP Cache Manager. Ele evita baixar de novo CSS e imagem que o navegador já teria em cache.
6. **HTTP Request** — Add → Sampler → HTTP Request.
7. **Response Assertion** — botão direito no sampler → Add → Assertions → Response Assertion.

Salve em `tests/<estrategia>/nome_do_plano.jmx`.

## 3. Thread Group

| Campo | Smoke | Load de estudo | Load real, ambiente próprio |
| --- | --- | --- | --- |
| Number of Threads | 1 | 2 | conforme [dimensionar_carga.md](dimensionar_carga.md) |
| Ramp-up | 1 | 10 | 10% a 20% da duração do platô |
| Loop Count | 1 | Infinite + Scheduler | Infinite + Scheduler |
| Duration | desligado | 40 s | 15 a 60 min |

Marque **Specify Thread lifetime** quando o teste for por tempo.

Use `${__P(threads,1)}` no campo de usuários. Assim o CLI aceita `-Jthreads=1` sem editar o JMX.

## 4. HTTP Request Defaults

Preencha:

- Protocol: `https`
- Server Name: `${__P(host,blazedemo.com)}`
- Port: `443`

Os samplers filhos herdam o host. No sampler, deixe só o path, por exemplo `/reserve.php`.

A lista completa para manter sessão — cabeçalho, padrões, autorização, cookie, cache e DNS — está em [sessao_login.md](sessao_login.md).

## 5. Sampler HTTP

Exemplo de busca no BlazeDemo:

- Method: `POST`
- Path: `/reserve.php`
- Parameters: `fromPort` e `toPort`

Dê nomes de transação, não nomes genéricos. `POST Buscar voos` é melhor do que `HTTP Request`.

Se o objetivo for o carregamento da página, abra o sampler da home, vá em **Advanced**, marque **Retrieve All Embedded Resources**, marque **Parallel downloads. Number:** e use `6`. O método está em [recursos_estaticos.md](recursos_estaticos.md). Os exemplos deste template medem a jornada e deixam essa opção desligada.

## 6. CSV Data Set Config

1. Add → Config Element → CSV Data Set Config.
2. Filename: `../../data/blazedemo_rotas.csv`
3. Variable Names: `fromPort,toPort`
4. Ignore first line: `True`
5. Recycle on EOF: `True`
6. Sharing mode: All threads

No sampler, use `${fromPort}` e `${toPort}`.

Rode o JMeter a partir da pasta do `.jmx`. O caminho `../../data/` depende disso.

## 7. Correlação

Quando a próxima requisição depende da anterior:

1. No sampler da resposta, Add → Post Processors → Regular Expression Extractor ou JSON Extractor.
2. Grave uma variável, por exemplo `flight`.
3. No Regular Expression Extractor, o Template precisa ser `$1$`. Esse é o formato do JMeter para o primeiro grupo capturado.
4. Use `${flight}` no sampler seguinte.

No smoke completo de `tests/smoke/smoke_blazedemo_compra.jmx`, a busca extrai `flight`, `price` e `airline`. A compra reutiliza esses três valores.

No JPetStore, o login extrai `_sourcePage` e `__fp`. Sem esses campos ocultos, o POST volta para a tela de login.

## 8. Assertions

Use pelo menos duas:

- **Response Assertion** no código `200`
- **Response Assertion** com um texto do corpo, por exemplo `Thank you for your purchase`

Acrescente **Duration Assertion** com o SLA da transação, em milissegundos.

HTTP 200 sozinho não prova sucesso. O DemoBlaze devolve 200 mesmo quando o login falha; o plano precisa olhar o corpo.

## 9. Think time

Add → Timer → Uniform Random Timer.

- Constant Delay: pausa mínima
- Random Delay Maximum: variação

Nos laboratórios o think time é curto para a aula terminar. Em navegação real, use 10 a 30 segundos.

## 10. Transaction Controller

Agrupe a jornada:

Add → Logic Controller → Transaction Controller.

Marque **Generate parent sample**. O dashboard passa a mostrar o tempo da jornada inteira, além de cada clique.

## 11. Once Only Controller

Login costuma acontecer uma vez por usuário virtual.

Add → Logic Controller → Once Only Controller.

Coloque o login dentro dele. As iterações seguintes reaproveitam cookie ou token. Veja [sessao_login.md](sessao_login.md).

## 12. Listeners

Na GUI, use **View Results Tree** só para depurar 1 usuário.

Antes do CLI, desabilite listeners pesados. O resultado oficial sai em `.jtl` e no dashboard `-e -o`.

## 13. Checklist antes de salvar

- [ ] Host parametrizado com `${__P(host,...)}`
- [ ] Threads, ramp-up e duração parametrizados
- [ ] CSV com caminho relativo
- [ ] Cookie Manager presente
- [ ] Correlação onde houver id, token ou campo oculto
- [ ] Assertion de código e de texto
- [ ] Nomes de transação claros
- [ ] Comentário no Test Plan com objetivo e limite de carga

## 14. Exercício guiado

1. Abra `tests/_modelo/plano_base.jmx`.
2. Troque o host para `blazedemo.com`.
3. Troque o CSV para `../../data/blazedemo_rotas.csv`.
4. Acrescente o POST de busca.
5. Rode com 1 usuário na GUI.
6. Compare com `examples/smoke/smoke_blazedemo.jmx`.
7. Depois compare com a jornada completa em `tests/smoke/smoke_blazedemo_compra.jmx`.

## Síntese

- A GUI serve para montar e depurar. A carga roda em CLI.
- Host, threads e duração ficam em `${__P(...)}`.
- Correlação e assertion ficam dentro do sampler que elas leem.
- Smoke com 1 usuário vem antes de qualquer carga.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Building a Test Plan*. [https://jmeter.apache.org/usermanual/build-web-test-plan.html](https://jmeter.apache.org/usermanual/build-web-test-plan.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)

Próximo passo: [cenario_completo.md](cenario_completo.md).
