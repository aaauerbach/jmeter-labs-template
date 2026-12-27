# Uso ético dos sites compartilhados

Os planos em `examples/` e `tests/` apontam para sites públicos criados para estudo. Esses ambientes são compartilhados com outras turmas e com outras pessoas. A carga padrão é baixa de propósito.

Este capítulo define o que o aluno pode fazer nesses sites, o que fica reservado a ambiente próprio e por que senha de laboratório não se mistura com senha pessoal.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- explicar por que a carga dos exemplos é baixa;
- distinguir site de estudo de ambiente autorizado da equipe;
- usar as contas públicas sem gravar senha pessoal;
- recusar um pedido de carga alta contra site compartilhado.

## 1. Por que a carga é baixa

Um teste de performance gera tráfego de verdade. No site de estudo, esse tráfego compete com o de outras pessoas. Carga alta pode deixar o site lento, derrubar o serviço e ser tratada como abuso, mesmo quando a intenção era só aprender.

Por isso este template separa dois usos:

| Uso | Onde | Carga |
| --- | --- | --- |
| Aprender script, CSV, correlação, assertion e leitura de resultado | Sites de `examples/` e `tests/` | Valores padrão do plano |
| Medir capacidade, ruptura, pico real ou soak de horas | Ambiente próprio ou autorizado | Carga calculada no plano de teste |

> **Atenção.** Aumentar threads “só para ver o gráfico subir” em site público não é exercício. É carga sem autorização.

## 2. Regra deste template

- Use os exemplos para aprender o método.
- Mantenha os valores padrão de threads, ramp-up e duração.
- Aumente a carga somente contra um ambiente seu, local ou autorizado.
- Teste de stress, spike, soak longo e breakpoint de verdade deve rodar em sistema próprio.
- Não tente contornar captcha, MFA ou bloqueio de produção. O combinado com a equipe está em [sessao_login.md](sessao_login.md).

## 3. Sites usados nos exemplos

| Site | Uso permitido neste template | Observação |
| --- | --- | --- |
| [https://blazedemo.com](https://blazedemo.com) | Smoke didático | Site de exemplo da BlazeMeter para JMeter |
| [https://petstore.octoperf.com](https://petstore.octoperf.com) | Navegação leve de catálogo | JPetStore de demonstração |
| [https://api.demoblaze.com](https://api.demoblaze.com) | Consultas leves de API | Backend do DemoBlaze |
| [https://quickpizza.grafana.com](https://quickpizza.grafana.com) | Login e pedido de pizza com poucos usuários | Ambiente de demonstração da Grafana |
| [https://api-ecomm.gatling.io](https://api-ecomm.gatling.io) | Leitura contínua curta | API de demonstração do Gatling |
| [https://restful-booker.herokuapp.com](https://restful-booker.herokuapp.com) | Consultas em degraus baixos | API playground para estudo |

Os cenários completos de `tests/` alongam a jornada e mantêm poucos usuários. Compra, carrinho e checkout de estudo ainda precisam de carga baixa.

Esses sites podem mudar sem aviso. Se um smoke que ontem passou hoje falha com 404 ou com HTML diferente, o primeiro suspeito é a mudança do site, não a carga. O tratamento está em [troubleshooting.md](troubleshooting.md).

## 4. O que fazer em um teste real

1. Confirme por escrito que o ambiente pode receber a carga.
2. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
3. Troque o host `${__P(host,...)}` pelo ambiente autorizado.
4. Ajuste threads, duração e think time ao plano de teste.
5. Combine janela, critério de parada e pessoa de plantão.
6. Monitore o servidor alvo, não só o JMeter.
7. Não teste produção sem janela e autorização.

> **No trabalho.** O pedido “roda um stress em produção agora” precisa de ambiente, janela e dono do sistema. Sem isso, o teste não começa.

## 5. Credenciais de estudo

Alguns planos usam usuários públicos de demonstração:

| Site | Usuário | Senha |
| --- | --- | --- |
| QuickPizza | `default` | `1234` |
| JPetStore | `ACID` | `ACID` |
| Gatling ecomm | `admin` | `gatling` |
| Restful Booker | `admin` | `password123` |
| DemoBlaze | contas de laboratório em `data/demoblaze_usuarios.csv` | `labs123` |

Essas contas existem para o laboratório. Não reutilize senha pessoal nos planos. Não grave senha real, token de produção nem cookie de sessão no `.jmx` ou no CSV versionado.

## 6. Dados e evidência

O `.jtl` e o dashboard podem guardar URL, corpo e cabeçalho. Se a jornada enviar dado pessoal, o resultado também é dado pessoal. Neste laboratório a massa é fictícia. No sistema da equipe, anonimize a massa e guarde o resultado fora do Git.

## Síntese

- Site de estudo serve para aprender o método, com a carga padrão.
- Carga alta, soak longo e breakpoint de verdade pedem ambiente autorizado.
- Conta de demonstração não é conta pessoal.
- Resultado de teste pode conter dado sensível e fica fora do Git.

## Para revisar

1. Por que o load de estudo usa 2 usuários e 40 segundos?
2. O que precisa estar combinado antes de um stress no sistema da equipe?
3. Por que a senha `ACID` pode aparecer neste livro e uma senha pessoal não pode?

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Best Practices*. [https://jmeter.apache.org/usermanual/best-practices.html](https://jmeter.apache.org/usermanual/best-practices.html)
- BlazeMeter. *BlazeDemo*, site de exemplo para JMeter. [https://blazedemo.com](https://blazedemo.com)
- OWASP. *Web Security Testing Guide — Testing for Weak Lock Out Mechanism* e limites de tentativa. [https://owasp.org/www-project-web-security-testing-guide/](https://owasp.org/www-project-web-security-testing-guide/)
