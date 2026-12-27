# Recursos estáticos e arquivos embutidos

Uma página web não é só o HTML. O navegador também baixa CSS, JavaScript, imagens, fontes e ícones. No JMeter, esses arquivos se chamam recursos embutidos (*embedded resources*).

Este capítulo mostra quando baixá-los, como configurar o sampler da home e como impedir que a gravação encha o plano com arquivos estáticos e chamadas de terceiros.

## Objetivos

Ao final deste capítulo, você será capaz de decidir se o teste baixa recurso estático, configurar a home com download paralelo e cache, e filtrar a gravação para o plano não duplicar esses arquivos.

Voltar ao [índice](README.md).

Os exemplos de `examples/` e `tests/` medem a jornada de negócio: HTML e API. Eles não baixam CSS nem imagem. Use este capítulo quando o objetivo for parecer um navegador, ou quando a gravação trouxer arquivo demais.

## 1. Decidir se o teste baixa recurso estático

| Objetivo | O que fazer |
| --- | --- |
| Medir login, busca, checkout ou API | Deixe os recursos embutidos desligados. É o padrão deste template. |
| Medir o carregamento da página como o usuário vê | Ligue a recuperação de recursos embutidos no sampler da página. |
| Site compartilhado de estudo | Pratique com 1 usuário. Cada página passa a gerar várias requisições. |

Não grave cada CSS e cada imagem como sampler e, ao mesmo tempo, peça para o JMeter baixar os recursos embutidos. O plano baixaria o mesmo arquivo duas vezes, e a segunda leva sairia em sequência, diferente do navegador.

## 2. Configurar a home ou o index

Pegue o sampler que abre a página, por exemplo `GET /` ou `GET /index.html`.

1. Abra o sampler.
2. Vá na aba **Advanced** (*Avançado*).
3. No quadro **Embedded Resources from HTML Files**, marque **Retrieve All Embedded Resources**. No JMeter em português: **Recuperar todos recursos embutidos a partir de arquivos HTML**.
4. Marque **Parallel downloads**. Esse é o download paralelo. O rótulo aparece em inglês mesmo no JMeter em português.
5. No campo **Number**, ao lado, use `6`. Esse valor aproxima o limite clássico de conexões paralelas do navegador para o mesmo host.
6. Em **URLs must match**, limite o download ao sistema sob teste. Exemplo para o BlazeDemo:

```text
https?://([\w-]+\.)?blazedemo\.com/.*
```

7. Em **URLs must not match**, exclua o que não pertence ao cenário, se ainda passar pelo filtro de domínio.

O JMeter lê o HTML, encontra CSS, JS, imagens, frames e fontes, e baixa esses arquivos. Também lê o CSS e busca recursos citados nele, como `url(...)`.

Faça isso nos samplers que devolvem HTML de página. Um `POST` de API que devolve JSON não precisa dessa opção.

No JMeter 5.6.3 deste laboratório, configure a opção no próprio sampler da página. Depois rode com 1 usuário e confirme, no **View Results Tree**, que os arquivos filhos aparecem abaixo da home.

## 3. Cache, cookie e transação

Sem cache, o JMeter baixa CSS e imagem de novo a cada página. O navegador não faz isso.

1. Mantenha o **HTTP Cache Manager**. Os planos deste template já o incluem.
2. Marque **Use Cache Control/Expires header when processing GET requests**.
3. Escolha o tipo de usuário:
   - usuário novo: marque **Clear cache each iteration**;
   - usuário que volta: deixe o cache entre iterações.
4. Mantenha o **HTTP Cookie Manager** quando a página tiver sessão.
5. Agrupe a página e os recursos no **Transaction Controller** se o SLA for o tempo da tela inteira, não só o HTML.

Uma assertion de texto deve olhar o HTML da página. O corpo de um CSS ou de uma imagem não contém a frase de negócio.

## 4. Filtrar a gravação no HTTP(S) Test Script Recorder

O navegador baixa dezenas de arquivos a cada clique. Se a gravação guardar todos, o plano fica grande e a reprodução fica sequencial.

Antes de clicar em **Start**:

1. No **Servidor HTTP Proxy**, abra a aba **Requests Filtering**.
2. Em **URL Patterns to Exclude**, clique em **Add suggested Excludes**.
3. O JMeter 5.6.3 sugere este padrão:

```text
(?i).*\.(bmp|css|js|gif|ico|jpe?g|png|swf|woff|woff2)
```

4. Se o site coloca parâmetro depois da extensão, como `style.css?v=12`, acrescente `.*` no fim do padrão.
5. Acrescente exclusões de terceiros. Exemplos comuns:

```text
.*google-analytics\.com.*
.*googletagmanager\.com.*
.*doubleclick\.net.*
.*facebook\.net.*
.*hotjar\.com.*
```

6. Se quiser gravar só o sistema sob teste, use **URL Patterns to Include**. Exemplo:

```text
.*blazedemo\.com.*
```

O padrão precisa casar a URL inteira que o JMeter compara: host, porta, caminho e query. `\.css` sozinho não basta. Prefira `.*\.css(\?.*)?`.

Se alterar o filtro com o proxy já ligado, clique em **Restart**.

O passo a passo da gravação continua em [guia_gravacao_jmeter_recording_controller.md](guia_gravacao_jmeter_recording_controller.md).

## 5. Gravar só o clique e deixar o JMeter buscar o resto

No **HTTP(S) Test Script Recorder**, o campo **Grouping** pode ficar em **Store 1st sampler of each group only**.

Nesse modo, o JMeter guarda o primeiro pedido de cada clique, liga **Follow Redirects** e liga **Retrieve All Embedded Resources**. A reprodução passa a buscar CSS e imagem em paralelo, como o navegador.

Depois da gravação, revise o sampler da página e aplique **Parallel downloads** `6` e o filtro de domínio da seção 2.

## 6. O que limpar depois de gravar

Mesmo com filtro, revise o **Controlador de Gravação**:

- apague analytics, ads, pixel e fonte que o filtro não pegou;
- apague sampler de CSS, JS ou imagem se a página já estiver com **Retrieve All Embedded Resources**;
- mantenha o sampler da home, do login e das ações de negócio;
- troque nome genérico por nome de transação;
- correlacione token, id e campo oculto.

A atividade correspondente é [07_gravacao_e_limpeza.md](../atividades/07_gravacao_e_limpeza.md).

## 7. Conferir com 1 usuário

1. Rode só a home na GUI.
2. Abra **View Results Tree**.
3. Confirme a página e, abaixo dela, os recursos do próprio domínio.
4. Confirme que analytics e CDN de terceiro não entraram, se essa foi a decisão do plano.
5. Rode a segunda volta e veja o efeito do cache.
6. Só então aumente a carga, e somente em ambiente autorizado.

Se a home voltar sozinha, sem CSS nem imagem, veja [troubleshooting.md](troubleshooting.md).

## Checklist

- [ ] O objetivo diz se o teste mede jornada ou carregamento de página
- [ ] A home ou o index baixa recursos embutidos só quando isso faz parte do objetivo
- [ ] Download paralelo com tamanho `6`
- [ ] Domínio limitado ao sistema sob teste
- [ ] Cache Manager presente
- [ ] Gravação com **Add suggested Excludes** e exclusão de terceiros
- [ ] Nenhum arquivo estático gravado e baixado de novo na reprodução
- [ ] Smoke com 1 usuário antes da carga

## Síntese

- Jornada de negócio mede HTML e API. Carregamento de página baixa recurso embutido.
- Download paralelo `6` aproxima o navegador.
- Cache evita baixar de novo o que o usuário já teria.
- Não grave cada CSS e, ao mesmo tempo, peça recurso embutido.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — HTTP Request, Embedded Resources*. [https://jmeter.apache.org/usermanual/component_reference.html#HTTP_Request](https://jmeter.apache.org/usermanual/component_reference.html#HTTP_Request)
- Apache Software Foundation. *Apache JMeter User's Manual — HTTP Cache Manager*. [https://jmeter.apache.org/usermanual/component_reference.html#HTTP_Cache_Manager](https://jmeter.apache.org/usermanual/component_reference.html#HTTP_Cache_Manager)
