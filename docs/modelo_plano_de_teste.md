# Modelo de plano de teste de performance

Copie este modelo antes de criar um `.jmx` novo. Um bom cenário começa no papel, não no JMeter. O plano registra a pergunta, a carga e o critério. O `.jmx` só executa o que o plano já decidiu.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- preencher um plano de teste com objetivo mensurável;
- ligar cada campo do plano a uma decisão no JMeter;
- recusar um objetivo vago, como “ver se o sistema aguenta”.

## 1. Identificação

- Nome do teste:
- Sistema / ambiente:
- Responsável:
- Data:
- Estratégia: smoke / load / stress / spike / soak / breakpoint
- Versão do sistema:

## 2. Objetivo

Escreva uma frase mensurável. Ela precisa ter jornada, carga, duração e critério.

Exemplo: "Validar se a jornada de compra mantém p95 abaixo de 2 s e erro abaixo de 1% com 50 usuários simultâneos por 30 minutos."

Objetivo vago, que este modelo recusa: "Testar a performance do site."

## 3. Escopo

- Jornadas incluídas:
- Jornadas fora de escopo:
- Ambiente autorizado:
- Massa de dados:
- O que o teste não cobre, como captcha, MFA ou serviço de terceiro:

## 4. Carga

| Item | Valor | Como chegou nesse número |
| --- | --- | --- |
| Usuários simultâneos |  |  |
| Ramp-up |  |  |
| Platô |  |  |
| Ramp-down |  |  |
| Think time |  |  |
| Duração total |  |  |
| Modelo | fechado (threads) ou aberto (taxa) |  |

Use [dimensionar_carga.md](dimensionar_carga.md) para preencher esta tabela. Sem dado de tráfego, registre que o teste é baseline, não capacidade.

## 5. Cenário

| Passo | Transação | Dados | Correlação | Assertion |
| --- | --- | --- | --- | --- |
| 1 |  |  |  | HTTP 200 e texto do corpo |
| 2 |  |  |  |  |
| 3 |  |  |  |  |

Cada linha vira um sampler. O nome da transação vira o `label` do relatório.

## 6. Critérios de aceite

- p95:
- p99:
- Taxa de erro máxima:
- Throughput mínimo:
- Critério de parada:

## 7. Execução

- Comando CLI:
- Pasta de resultado:
- Monitoração do servidor:
- Pessoa de plantão, se o ambiente for compartilhado com a operação:

## 8. Resultado

- Passou / falhou / repetir:
- Gargalo observado:
- O que o teste não cobriu:
- Próxima ação:

## 9. Exemplo preenchido, laboratório

- Nome: Smoke da compra BlazeDemo
- Ambiente: `https://blazedemo.com`, site de estudo
- Estratégia: smoke
- Objetivo: validar a compra completa com 1 usuário e 1 volta, com todas as amostras `success=true`
- Carga: 1 thread, ramp-up 1 s, 1 volta
- Critério: assertion de `Thank you for your purchase` e erro zero
- Comando: `scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx`

Esse exemplo não mede capacidade. Ele só prova que o script e o ambiente respondem.

## Síntese

- O plano vem antes do `.jmx`.
- Objetivo mensurável tem jornada, carga, duração e critério.
- Carga sem origem do número não entra no relatório como evidência.
- O resultado registra também o que ficou de fora.

## Para revisar

1. Reescreva o objetivo “ver se o checkout é rápido” como frase mensurável.
2. Qual campo do plano vira `Number of Threads` no JMeter?
3. Por que o smoke do laboratório não serve como prova de capacidade?

## Referências

- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018. Planejamento e critérios de saída.
- Molyneux, I. *The Art of Application Performance Testing*. 2. ed. O'Reilly, 2014. Modelo de carga e critérios.
- Apache Software Foundation. *Apache JMeter User's Manual*. [https://jmeter.apache.org/usermanual/](https://jmeter.apache.org/usermanual/)
