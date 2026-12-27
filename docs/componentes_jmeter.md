# Componentes do plano de teste

Um plano do JMeter é uma árvore. Cada elemento tem um papel, um lugar e uma ordem de execução. Este capítulo explica essa árvore para que o aluno leia um `.jmx` sem depender do exemplo aberto ao lado.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- reconhecer os tipos de elemento de um plano;
- dizer em que nível cada elemento deve ficar;
- explicar a ordem em que o JMeter executa a árvore;
- montar o conjunto mínimo de um teste HTTP com sessão.

## 1. A árvore

Ao abrir o JMeter, a raiz é o **Test Plan**. Abaixo dele entram grupos de threads. Dentro de cada grupo entram samplers, e dentro de cada sampler entram assertions, extratores e timers.

```
Test Plan
  HTTP Request Defaults
  HTTP Cookie Manager
  HTTP Cache Manager
  Thread Group
    CSV Data Set Config
    Transaction Controller
      HTTP Request
        Response Assertion
        Regular Expression Extractor
      Uniform Random Timer
```

A Figura 8.1 mostra essa árvore no smoke completo do BlazeDemo. O capítulo [Montar um plano na GUI](montar_plano_na_gui.md) ensina a chegar nela.

> **Definição.** Sampler é o elemento que envia a requisição. Os demais elementos preparam o pedido, leem a resposta, pausam a thread ou agrupam passos.

## 2. Tipos de elemento

| Tipo | Menu na GUI | Papel |
| --- | --- | --- |
| Test Plan | já existe | Raiz. Guarda comentário, variáveis do plano e a opção de executar grupos em paralelo. |
| Thread Group | Threads (Users) | Cria os usuários virtuais. Define quantidade, ramp-up, voltas e duração. |
| Config Element | Config Element | Define padrão de host, cookie, cache, cabeçalho, CSV e DNS. Não envia requisição. |
| Sampler | Sampler | Envia a chamada. Neste laboratório, o sampler é o HTTP Request. |
| Logic Controller | Logic Controller | Agrupa passos: transação, login uma vez, condição, repetição. |
| Timer | Timer | Pausa a thread. É o think time. |
| Pre Processor | Pre Processors | Age antes do sampler. Pouco usado neste laboratório. |
| Post Processor | Post Processors | Lê a resposta e grava variável. É a correlação. |
| Assertion | Assertions | Decide se a amostra passou. Código, texto, duração, JSON. |
| Listener | Listener | Mostra resultado. Na GUI serve para depurar. No CLI o resultado oficial é o `.jtl`. |

## 3. Onde colocar cada elemento

O JMeter aplica um elemento aos samplers que estão no mesmo nível ou abaixo dele.

| Elemento | Lugar recomendado | Motivo |
| --- | --- | --- |
| HTTP Request Defaults | Test Plan ou Thread Group | Todos os samplers herdam host, porta e protocolo. |
| HTTP Cookie Manager | Test Plan ou Thread Group | Cada thread guarda a própria sessão. |
| HTTP Cache Manager | Test Plan ou Thread Group | O cache vale para a thread, como no navegador. |
| HTTP Header Manager | Thread Group, ou dentro de um sampler | No grupo, vale para todos. No sampler, ajusta só aquela chamada. |
| CSV Data Set Config | Thread Group | A massa alimenta a jornada daquele grupo. |
| Timer | Depois do sampler, no mesmo nível | A pausa acontece após a ação, como o usuário faria. |
| Assertion e extrator | Dentro do sampler | Validam e leem só aquela resposta. |
| Transaction Controller | Thread Group | Agrupa os passos da jornada. |
| Once Only Controller | Thread Group | O login da primeira volta fica dentro dele. |
| View Results Tree | Thread Group, só na depuração | Ligado no CLI, consome memória e distorce o tempo. |

Um Header Manager dentro do sampler prevalece sobre o Header Manager do grupo, quando os dois definem o mesmo cabeçalho.

## 4. Ordem de execução

Dentro de uma thread, o JMeter percorre a árvore de cima para baixo. Em cada sampler, a ordem é:

1. Configurações aplicáveis: defaults, cookie, cache, cabeçalho, CSV.
2. Pré-processadores.
3. Timer, se estiver antes do sampler no mesmo nível. Na prática deste laboratório, o timer fica depois, para pausar após a ação.
4. Sampler: envia o pedido e espera a resposta.
5. Pós-processadores: extratores.
6. Assertions.
7. Listeners.

Por isso o extrator precisa estar no sampler que **recebe** o valor, e a variável só existe a partir daí. O sampler seguinte já pode usar `${token}`.

## 5. Thread Group

Os campos que o aluno precisa entender:

| Campo | Significado |
| --- | --- |
| Number of Threads | Quantos usuários virtuais o grupo cria. |
| Ramp-up period | Tempo, em segundos, para todas as threads entrarem. |
| Loop Count | Quantas vezes cada thread repete a jornada. `Infinite` combina com o scheduler. |
| Specify Thread lifetime | Liga duração e atraso de início. |
| Duration | Tempo total do grupo, em segundos. |
| Startup delay | Espera antes de o grupo começar. O spike usa isso no segundo grupo. |
| Same user on each iteration | Mantém cookie e cache entre as voltas. |
| Action after Sampler error | `Continue` segue a jornada. `Stop Thread` encerra aquele usuário. |

Neste template, esses valores vêm de propriedade:

```
${__P(threads,1)}
${__P(rampup,1)}
${__P(loops,1)}
${__P(duration,60)}
```

O CLI troca o valor com `-Jthreads=2`, sem editar o `.jmx`.

## 6. HTTP Request

O sampler HTTP tem duas abas que o aluno usa o tempo todo.

**Basic**

- Protocol, Server Name, Port: deixe vazios quando o HTTP Request Defaults já os define.
- Method e Path: a ação de negócio.
- Parameters ou Body Data: o que o formulário ou a API espera.
- Follow Redirects: ligado quando o login responde `302`.

**Advanced**

- Implementation: `HttpClient4`, o padrão deste laboratório.
- Connect e Response timeout: em milissegundos. Sem timeout, uma amostra presa segura a thread.
- Retrieve All Embedded Resources: só quando o objetivo for o carregamento da página. Veja [recursos_estaticos.md](recursos_estaticos.md).

O nome do sampler vira o `label` do `.jtl` e a linha da tabela Statistics. `POST Buscar voos` permite ler o relatório. `HTTP Request` não permite.

## 7. Conjunto mínimo de um teste HTTP

Para uma jornada com sessão, o plano precisa de:

1. Test Plan com comentário de objetivo e limite de carga.
2. HTTP Request Defaults com host parametrizado.
3. HTTP Cookie Manager.
4. HTTP Cache Manager, quando o teste representa navegador.
5. Thread Group com carga parametrizada.
6. CSV, se a massa variar.
7. Samplers nomeados pela ação.
8. Assertion de código e de texto.
9. Extrator, quando a próxima chamada depender da anterior.
10. Timer de think time.

O esqueleto `tests/_modelo/plano_base.jmx` já traz essa base. O passo a passo de montagem está em [montar_plano_na_gui.md](montar_plano_na_gui.md). A sessão de login está em [sessao_login.md](sessao_login.md).

## 8. Variáveis e funções

| Forma | Exemplo | Uso |
| --- | --- | --- |
| Variável | `${fromPort}` | Valor do CSV ou do extrator. |
| Propriedade | `${__P(host,blazedemo.com)}` | Valor passado no CLI com `-Jhost=...`. O segundo argumento é o padrão. |
| Função | `${__threadNum}` | Número da thread, útil para depurar massa. |

Se o `.jtl` mostrar o texto `${fromPort}` no lugar do valor, o CSV não foi lido. A causa mais comum está em [troubleshooting.md](troubleshooting.md).

## Síntese

- O plano é uma árvore. O lugar do elemento define o alcance.
- Sampler envia. Extrator lê. Assertion decide. Timer pausa. Listener só observa.
- Assertion e extrator ficam dentro do sampler que eles leem.
- Nome de transação é parte do relatório, não enfeite.
- Propriedade `${__P(...)}` separa o plano da carga daquela execução.

## Para revisar

1. Por que o Cookie Manager não deve ficar dentro de um único sampler?
2. Em que sampler entra o JSON Extractor do token: no login ou no pedido seguinte?
3. O que acontece se o View Results Tree ficar ligado num teste de 30 minutos?
4. Qual a diferença entre `${host}` e `${__P(host,blazedemo.com)}`?

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Elements of a Test Plan*. [https://jmeter.apache.org/usermanual/test_plan.html](https://jmeter.apache.org/usermanual/test_plan.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Component Reference*. [https://jmeter.apache.org/usermanual/component_reference.html](https://jmeter.apache.org/usermanual/component_reference.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Functions and Variables*. [https://jmeter.apache.org/usermanual/functions.html](https://jmeter.apache.org/usermanual/functions.html)
- Apache Software Foundation. *Apache JMeter User's Manual — Best Practices*. [https://jmeter.apache.org/usermanual/best-practices.html](https://jmeter.apache.org/usermanual/best-practices.html)
