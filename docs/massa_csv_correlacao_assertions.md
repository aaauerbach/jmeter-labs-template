# CSV, correlação, assertions e leitura de resultados

Este capítulo mostra como os exemplos usam massa de dados, extraem valores da resposta e validam o resultado.

## Objetivos

Ao final deste capítulo, você será capaz de ler um CSV no JMeter, correlacionar um valor da resposta e validar código e corpo, e de ler as colunas principais do `.jtl`.

Voltar ao [índice da documentação](README.md).

## 1. CSV Data Set Config

Os exemplos de smoke e load leem arquivos em `data/`:

| Plano | CSV | Variáveis |
| --- | --- | --- |
| `examples/smoke/smoke_blazedemo.jmx` | `data/blazedemo_rotas.csv` | `fromPort`, `toPort` |
| `examples/load/load_jpetstore.jmx` | `data/jpetstore_categorias.csv` | `categoryId` |
| `tests/smoke/smoke_blazedemo_compra.jmx` | `data/blazedemo_passageiros.csv` | rota, passageiro e cartão fictício |
| `tests/load/load_jpetstore_jornada.jmx` | `data/jpetstore_jornada.csv` e `data/jpetstore_usuarios.csv` | jornada e login |
| `tests/stress/stress_demoblaze_carrinho.jmx` | `data/demoblaze_usuarios.csv` | `username`, `password` |
| `tests/soak/soak_gatling_jornada.jmx` | `data/gatling_usuarios.csv` | `username`, `password` |

Configuração usada nos planos:

- **Filename:** `../../data/arquivo.csv`
- **File Encoding:** `UTF-8`
- **Variable Names:** nomes das colunas, separados por vírgula
- **Ignore first line:** `True`, porque a primeira linha é o cabeçalho
- **Recycle on EOF:** `True`
- **Stop thread on EOF:** `False`
- **Sharing mode:** todas as threads

Execute o JMeter a partir da pasta do `.jmx`. Se o CSV não for encontrado, o teste falha ou usa o texto `${fromPort}` sem substituir.

### Como criar um CSV novo

1. Salve o arquivo em `data/`, com cabeçalho na primeira linha.
2. No JMeter, adicione **Config Element → CSV Data Set Config**.
3. Aponte `../../data/seu_arquivo.csv`.
4. Preencha **Variable Names** com os nomes do cabeçalho.
5. Use as variáveis no sampler, por exemplo `${categoryId}`.

Use massa fictícia. Não grave senha real em CSV versionado.

## 2. Correlação

Correlação é capturar um valor da resposta e reutilizar na próxima requisição. O valor muda a cada execução: token, id, campo oculto, número de voo. Gravá-lo fixo no plano faz a segunda execução falhar.

Há três extratores de uso comum:

| Extrator | Quando usar | Exemplo |
| --- | --- | --- |
| JSON Extractor | A resposta é JSON | `$.token` |
| Regular Expression Extractor | HTML ou texto com padrão estável | `value="(.+?)" name="flight"` |
| Boundary Extractor ou CSS Selector Extractor | Campo de formulário HTML | `input[name=_csrf]` |

O valor padrão, como `token_NAO_ENCONTRADO`, precisa ser fácil de achar no `.jtl`. Sem ele, a falha aparece só como 401 ou 404 na chamada seguinte.

Exemplos neste repositório:

| Plano | O que extrai | Onde reutiliza |
| --- | --- | --- |
| `stress_demoblaze.jmx` | `produtoId` com JSON Extractor `$.Items[0].id` | `POST /view` |
| `spike_quickpizza.jmx` | `token` com JSON Extractor `$.token` | Header `Authorization: Token ${token}` |
| `breakpoint_restful_booker.jmx` | `bookingId` com JSON Extractor `$[0].bookingid` | `GET /booking/${bookingId}` |
| `soak_gatling_ecomm.jmx` | `produtoId` com JSON Extractor `$.products[0].id` | Conferência da extração |
| `tests/smoke/smoke_blazedemo_compra.jmx` | `flight`, `price`, `airline` com Regex Extractor `value="(.+?)" name="flight"` | `POST /purchase.php` |
| `tests/load/load_jpetstore_jornada.jmx` | `_sourcePage` e `__fp` do formulário `/account/signon` | `POST /account/signon` |
| `tests/stress/stress_demoblaze_carrinho.jmx` | `authToken` e `produtoId` | carrinho |
| `tests/soak/soak_gatling_jornada.jmx` | `sessionId`, `produtoId` e `accessToken` | carrinho e checkout |

No JMeter: clique com o botão direito no sampler da resposta → **Add → Post Processors → JSON Extractor**.

Campos principais:

- **Names of created variables:** `token`
- **JSON Path expressions:** `$.token`
- **Default Values:** um texto fácil de achar no `.jtl`, como `token_NAO_ENCONTRADO`

No Regular Expression Extractor, preencha **Template** com `$1$`. Se o template ficar `$1`, o JMeter pode enviar o texto literal `$1` na próxima requisição.

Se a próxima requisição falhar com 401 ou 404, a extração provavelmente não encontrou o valor.

Cookie, cabeçalho e token depois do login estão em [sessao_login.md](sessao_login.md).

## 3. Assertions

Os exemplos validam o código HTTP 200 com **Response Assertion**:

- **Field to Test:** Response Code
- **Pattern Matching Rules:** Equals
- **Patterns to Test:** `200`

Uma assertion falha marca a amostra como `success=false` no `.jtl`, mesmo que o servidor tenha respondido.

Em um teste real, acrescente também:

- texto obrigatório no corpo, por exemplo o nome da página
- **Duration Assertion** com o limite de tempo aceito pelo SLA

## 4. Como ler o `.jtl`

O arquivo `resultado.jtl` é um CSV. As colunas mais úteis:

| Coluna | Significado |
| --- | --- |
| `timeStamp` | Início da amostra |
| `elapsed` | Tempo total em milissegundos |
| `label` | Nome do sampler |
| `responseCode` | Código HTTP |
| `success` | `true` ou `false` |
| `failureMessage` | Motivo da assertion, quando houver |
| `Latency` | Tempo até o primeiro byte |
| `Connect` | Tempo de conexão |

No dashboard HTML, gerado com `-e -o relatorio-html`, olhe primeiro:

1. **APDEX** e taxa de erro
2. **Response Times Percentiles**, principalmente `p95` e `p99`
3. **Throughput**
4. Tabela **Statistics**, linha a linha

Um smoke passou quando todas as amostras estão `success=true` e o fluxo completo executou.

## 5. Onde isso aparece no JMX

Abra `examples/smoke/smoke_blazedemo.jmx` na GUI e localize:

1. **CSV Data Set Config** no início do Thread Group
2. `POST Buscar voos` usando `${fromPort}` e `${toPort}`
3. **Assercao codigo 200** dentro de cada sampler

Depois abra `examples/spike/spike_quickpizza.jmx` e localize o **JSON Extractor** do login e o Header `Authorization`.

## Síntese

- CSV fica em `data/` e o plano lê `../../data/arquivo.csv`.
- Correlação extrai o valor da resposta atual. Valor gravado no navegador envelhece.
- HTTP 200 sem assertion de corpo não prova sucesso.
- No `.jtl`, `success=false` pede a leitura de `responseCode` e `failureMessage`.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference: CSV Data Set Config, JSON Extractor, Regular Expression Extractor, Response Assertion*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Regular Expressions*. [https://jmeter.apache.org/usermanual/regular_expressions.html](https://jmeter.apache.org/usermanual/regular_expressions.html)
