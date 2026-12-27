# Cenário completo

Um cenário completo reproduz a jornada do usuário, com dados, correlação, validação e critério de aceite. Os arquivos de `examples/` ensinam cada peça. Os arquivos de `tests/` juntam as peças.

## Objetivos

Ao final deste capítulo, você será capaz de reconhecer as peças de uma jornada ponta a ponta e de transformar o cenário de estudo no sistema da equipe.

Voltar ao [índice](README.md).

## O que um cenário completo contém

1. Objetivo mensurável
2. Jornada com começo, meio e fim
3. Massa CSV
4. Correlação de ids, tokens ou campos ocultos
5. Think time
6. Assertion de código, texto e tempo
7. Transaction Controller com o tempo da jornada
8. Carga e duração compatíveis com o ambiente
9. Leitura de p95, p99 e taxa de erro

Use [modelo_plano_de_teste.md](modelo_plano_de_teste.md) antes de gravar o JMX.

## Diferença entre `examples/` e `tests/`

| Pasta | Papel | Tamanho da jornada |
| --- | --- | --- |
| `examples/` | Aula curta de cada estratégia | 2 a 4 passos |
| `tests/` | Cenário completo de referência | jornada ponta a ponta |
| `tests/_modelo/` | Esqueleto para o próximo sistema | 1 sampler de partida |

Estude o exemplo. Depois abra o cenário completo da mesma estratégia.

## Jornadas deste template

### Smoke — compra no BlazeDemo

Arquivo: `tests/smoke/smoke_blazedemo_compra.jmx`

1. Abre a home
2. Busca voos com CSV de rotas e passageiros
3. Extrai `flight`, `price` e `airline`
4. Escolhe o voo
5. Envia dados do passageiro
6. Confirma `Thank you for your purchase`

Este é o melhor primeiro cenário completo: HTML, CSV, regex e assertion de negócio.

### Load — loja JPetStore

Arquivo: `tests/load/load_jpetstore_jornada.jmx`

1. Abre o formulário e correlaciona `_sourcePage` e `__fp` do login, não da busca
2. Faz login com `ACID` / `ACID`
3. Navega categoria, produto e item
4. Adiciona ao carrinho
5. Abre o checkout

O login fica em Once Only Controller. As voltas seguintes reaproveitam o cookie.

### Stress — API DemoBlaze

Arquivo: `tests/stress/stress_demoblaze_carrinho.jmx`

1. Cadastra e autentica
2. Extrai o token `Auth_token`
3. Lista produtos e abre o detalhe
4. Adiciona ao carrinho, consulta e limpa

A API devolve HTTP 200 mesmo em erro de negócio. Por isso o plano valida o corpo.

### Spike — QuickPizza

Arquivo: `tests/spike/spike_quickpizza_pedido.jmx`

1. Grupo base faz login, lê tools e toppings e pede pizza
2. Depois de 15 segundos, o grupo de pico entra
3. O token vai no header `Authorization: Token ${token}`

### Soak — loja Gatling

Arquivo: `tests/soak/soak_gatling_jornada.jmx`

1. Abre sessão e extrai `sessionId`
2. Lista o catálogo e extrai o id do produto
3. Faz login `admin` / `gatling`
4. Adiciona ao carrinho e faz checkout com `sessionId` e o item

A duração padrão é curta. Soak de verdade dura horas em ambiente próprio.

### Breakpoint — Restful Booker

Arquivo: `tests/breakpoint/breakpoint_restful_booker_jornada.jmx`

1. Autentica e extrai o token
2. Lista e abre uma reserva
3. Cria e atualiza uma reserva
4. Repete em três degraus serializados

O header `Accept: application/json` é obrigatório.

## Como transformar isso no sistema da equipe

1. Preencha o plano de teste.
2. Copie `tests/_modelo/plano_base.jmx`. Se o repositório do projeto ainda não existir, comece pela branch `projeto-base`.
3. Grave ou escreva a jornada.
4. Troque o host com `-Jhost=seu-ambiente`.
5. Rode smoke com 1 usuário.
6. Só então aplique a carga calculada.

## SLA didático destes planos

Os cenários usam Duration Assertion larga, em geral 5 segundos, porque o alvo é um site público na internet. No sistema da equipe, troque pelo SLA real, por exemplo 800 ms no login e 2 s no checkout.

## Exercício

Abra o smoke completo na GUI e responda:

1. Qual sampler extrai o número do voo?
2. Qual CSV alimenta o cartão fictício?
3. Qual assertion prova que a compra terminou?
4. Qual Transaction Controller mede a jornada inteira?

## Síntese

- Cenário completo tem objetivo, jornada, massa, correlação, assertion e critério.
- `examples/` ensina a peça. `tests/` junta a jornada.
- SLA de 5 segundos do laboratório não é o SLA do sistema da equipe.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Building a Test Plan*. [https://jmeter.apache.org/usermanual/build-web-test-plan.html](https://jmeter.apache.org/usermanual/build-web-test-plan.html)
- Molyneux, I. *The Art of Application Performance Testing*. 2. ed. O'Reilly, 2014.
