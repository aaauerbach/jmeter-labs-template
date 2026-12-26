# Uso ético dos sites compartilhados

Os planos em `examples/` e `tests/` apontam para sites públicos criados para estudo. Esses ambientes são compartilhados. A carga padrão é baixa de propósito.

## Regra deste template

- Use os exemplos para aprender script, CSV, correlação, assertions e leitura de resultado.
- Mantenha os valores padrão de threads, ramp-up e duração.
- Aumente a carga somente contra um ambiente seu, local ou autorizado.
- Teste de stress, spike, soak longo e breakpoint de verdade deve rodar em sistema próprio.

Carga alta contra site público pode degradar o serviço para outras pessoas e ser tratada como abuso.

## Sites usados nos exemplos

| Site | Uso permitido neste template | Observação |
| --- | --- | --- |
| [https://blazedemo.com](https://blazedemo.com) | Smoke didático | Site de exemplo da BlazeMeter para JMeter |
| [https://petstore.octoperf.com](https://petstore.octoperf.com) | Navegação leve de catálogo | JPetStore de demonstração |
| [https://api.demoblaze.com](https://api.demoblaze.com) | Consultas leves de API | Backend do DemoBlaze |
| [https://quickpizza.grafana.com](https://quickpizza.grafana.com) | Login e pedido de pizza com poucos usuários | Ambiente de demonstração da Grafana |
| [https://api-ecomm.gatling.io](https://api-ecomm.gatling.io) | Leitura contínua curta | API de demonstração do Gatling |
| [https://restful-booker.herokuapp.com](https://restful-booker.herokuapp.com) | Consultas em degraus baixos | API playground para estudo |

Os cenários completos de `tests/` alongam a jornada, e mantêm poucos usuários. Compra, carrinho e checkout de estudo ainda precisam de carga baixa.

## O que fazer em um teste real

1. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
2. Troque o host `${__P(host,...)}` pelo ambiente autorizado.
3. Ajuste threads, duração e think time ao plano de teste.
4. Monitore o servidor alvo, não só o JMeter.

## Credenciais de estudo

Alguns planos usam usuários públicos de demonstração:

| Site | Usuário | Senha |
| --- | --- | --- |
| QuickPizza | `default` | `1234` |
| JPetStore | `ACID` | `ACID` |
| Gatling ecomm | `admin` | `gatling` |
| Restful Booker | `admin` | `password123` |
| DemoBlaze | contas de laboratório em `data/demoblaze_usuarios.csv` | `labs123` |

Essas contas existem para o laboratório. Não reutilize senha pessoal nos planos.
