# Modelo de plano de teste de performance

Copie este modelo antes de criar um `.jmx` novo. Um bom cenário começa no papel, não no JMeter.

Voltar ao [índice](README.md).

## 1. Identificação

- Nome do teste:
- Sistema / ambiente:
- Responsável:
- Data:
- Estratégia: smoke / load / stress / spike / soak / breakpoint

## 2. Objetivo

Escreva uma frase mensurável. Exemplo: "Validar se a jornada de compra mantém p95 abaixo de 2 s e erro abaixo de 1% com 50 usuários simultâneos por 30 minutos."

## 3. Escopo

- Jornadas incluídas:
- Jornadas fora de escopo:
- Ambiente autorizado:
- Massa de dados:

## 4. Carga

| Item | Valor | Como chegou nesse número |
| --- | --- | --- |
| Usuários simultâneos |  |  |
| Ramp-up |  |  |
| Platô |  |  |
| Ramp-down |  |  |
| Think time |  |  |
| Duração total |  |  |

Use [dimensionar_carga.md](dimensionar_carga.md) para preencher esta tabela.

## 5. Cenário

| Passo | Transação | Dados | Correlação | Assertion |
| --- | --- | --- | --- | --- |
| 1 |  |  |  | HTTP 200 |
| 2 |  |  |  |  |
| 3 |  |  |  |  |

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

## 8. Resultado

- Passou / falhou:
- Gargalo observado:
- Próxima ação:
