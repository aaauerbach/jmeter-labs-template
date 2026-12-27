# Dimensionar a carga

Um teste bom começa com números justificados. Copiar `threads=50` de outro projeto produz carga, não evidência.

## Objetivos

Ao final deste capítulo, você será capaz de calcular usuários simultâneos a partir do tráfego, escolher ramp-up, duração e think time, e distinguir modelo fechado de modelo aberto.

Voltar ao [índice](README.md).

## 1. Colete o tráfego real

Peça ao time de produto ou operação:

| Dado | Exemplo |
| --- | --- |
| Visitas no dia de pico | 24 000 |
| Hora de pico | 18h às 19h |
| Percentual do dia nessa hora | 15% |
| Jornada principal | login → busca → detalhe → carrinho |
| Tempo médio da jornada | 3 minutos |
| Think time médio | 10 segundos |

Sem esses dados, rode primeiro um smoke e um baseline. Não invente o pico.

## 2. Calcule usuários simultâneos

A fórmula abaixo é a lei de Little aplicada a sessões: o número de usuários simultâneos é a taxa de chegada multiplicada pelo tempo que cada um permanece no sistema. Ela vale para o modelo fechado, o mesmo usado pelo Thread Group clássico:

```
usuarios = (chegadas_na_hora_de_pico * duracao_da_jornada_em_segundos) / 3600
```

Exemplo:

- 24 000 visitas/dia
- 15% na hora de pico = 3 600 visitas/hora
- jornada de 180 segundos

```
usuarios = (3600 * 180) / 3600 = 180
```

O Thread Group precisa de cerca de 180 usuários simultâneos para representar essa hora, se cada usuário fizer a jornada em 3 minutos.

## 3. Ramp-up

O ramp-up evita que todos os usuários batam no sistema no mesmo segundo.

Regra inicial:

- ramp-up = 10% a 20% da duração do platô
- ou 1 usuário a cada 1–2 segundos, se o login for pesado

Exemplo: 180 usuários, platô de 30 minutos, ramp-up de 180 a 360 segundos.

## 4. Duração

| Estratégia | Duração típica em ambiente próprio |
| --- | --- |
| Smoke | 2 a 5 minutos |
| Load | 15 a 60 minutos, com platô estável |
| Stress | 30 a 120 minutos, ou até o critério de parada |
| Spike | burst curto + janela de recuperação |
| Soak | horas |
| Breakpoint | degraus até degradar |

Descarte o ramp-up na leitura do SLA. Meça o platô.

## 5. Think time

Think time é a pausa humana entre ações.

- Navegação: 10 a 30 segundos, como no material de aula
- API entre sistemas: pausa menor, às vezes zero
- Laboratório deste repositório: 0,3 a 1,5 segundo, só para a aula terminar

Se você tirar o think time, o mesmo número de threads gera muito mais RPS. Isso deixa de ser o usuário real.

## 6. Throughput e Little's Law

```
usuarios ≈ throughput_desejado * tempo_medio_de_resposta_em_segundos
```

Se o sistema responde em 0,5 s e você precisa de 40 req/s:

```
usuarios ≈ 40 * 0,5 = 20
```

Some o think time quando a jornada tiver pausa:

```
usuarios ≈ throughput * (tempo_de_resposta + think_time)
```

## 7. Modelo aberto

Thread Group clássico é modelo fechado: o usuário espera a resposta antes da próxima ação.

Quando o objetivo for taxa de chegada, use:

- Constant Throughput Timer
- Precise Throughput Timer, com plugin
- Ultimate Thread Group, para desenhar o perfil

O Constant Throughput Timer atrasa a thread para não passar da taxa pedida. Ele não cria chegada nova quando o servidor já está lento. Por isso o modelo continua fechado por baixo. Documente se o teste mede usuários simultâneos ou requisições por segundo. Os dois números não se substituem.

## 8. O que este template usa

Os planos de `examples/` e `tests/` usam carga baixa de propósito:

| Plano | Carga padrão | Motivo |
| --- | --- | --- |
| Smoke | 1 usuário, 1 volta | validar script |
| Load | 2 usuários, 40 s | estudar platô curto |
| Stress | 3 usuários, 45 s | estudar jornada sob um pouco mais de pressão |
| Spike | 1 base + pico de 4 | estudar atraso do segundo grupo |
| Soak | 1 usuário, 60 s | estudar repetição |
| Breakpoint | degraus 1, 2 e 3 | estudar serialização |

Esses números servem para aprender. No sistema da equipe, recalcule com as fórmulas acima.

## 9. Critério de parada

Defina antes de executar:

- p95 acima do SLA por 5 minutos
- erro acima de 1%
- CPU do alvo acima de 85%
- fila ou pool esgotado

Pare o teste quando o critério aparecer. Continuar depois da ruptura só gera ruído.

## 10. Exercício

Uma loja teve 12 000 sessões no dia de pico. 20% ocorreram entre 20h e 21h. A jornada dura 4 minutos.

1. Calcule as sessões na hora de pico.
2. Calcule os usuários simultâneos.
3. Escolha ramp-up para um platô de 30 minutos.
4. Diga qual think time você usaria em laboratório e em teste real.

Resposta esperada: 2 400 sessões/hora; 160 usuários; ramp-up de 3 a 6 minutos; think time curto no laboratório e 10 a 30 segundos no teste real.

## Para revisar

1. Sem dado de tráfego, qual é o primeiro teste aceitável?
2. Por que o Constant Throughput Timer não transforma o Thread Group em modelo aberto?
3. Onde se mede o SLA: no ramp-up ou no platô?

## Síntese

- Sem dado de tráfego, o primeiro teste é smoke e baseline.
- Usuários simultâneos = chegadas na hora de pico × duração da jornada / 3600.
- O SLA se mede no platô.
- Think time muda o throughput do mesmo número de threads.

## Referências

- Little, J. D. C. A proof for the queuing formula: L = λW. *Operations Research*, v. 9, n. 3, 1961.
- Molyneux, I. *The Art of Application Performance Testing*. 2. ed. O'Reilly, 2014.
- Apache Software Foundation. *Apache JMeter User's Manual — Best Practices*. [https://jmeter.apache.org/usermanual/best-practices.html](https://jmeter.apache.org/usermanual/best-practices.html)
- Gatling. *Workload models*. [https://docs.gatling.io/testing-concepts/workload-models/](https://docs.gatling.io/testing-concepts/workload-models/)
- Meier, J. D. et al. *Performance Testing Guidance for Web Applications*. Microsoft Patterns and Practices, 2007.
