---
name: jmeter-cenarios
description: Cria cenários de teste de performance com Apache JMeter seguindo o template deste repositório. Use quando o usuário pedir um plano JMeter, um smoke, load, stress, spike, soak, breakpoint, login, CSV, correlação ou um projeto novo a partir da branch projeto-base.
---

# Criar cenário JMeter

Siga `AGENTS.md`. Os detalhes estão em `docs/`.

## Passos

1. Confirme ambiente autorizado, jornada, estratégia, carga, SLA e tipo de login.
2. Se o pedido for um projeto novo, parta da branch `projeto-base`.
3. Preencha o plano com `docs/modelo_plano_de_teste.md`.
4. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
5. Ajuste host, CSV, samplers, correlação, assertions e think time.
6. Se houver login, aplique `docs/sessao_login.md`.
7. Se o objetivo for a página completa, aplique `docs/recursos_estaticos.md`.
8. Rode `scripts\executar.cmd tests\<estrategia> <plano>.jmx` com 1 usuário.
9. Leia o resultado com `docs/analisar_resultados.md`.

## Não fazer

- Montar o `.jmx` do zero.
- Inventar carga alta em site compartilhado.
- Tratar HTTP 200 como prova de login.
- Contornar captcha ou MFA de produção.
- Versionar `.jtl`, `.log`, HTML ou segredo.
