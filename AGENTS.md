# Instruções para agentes de IA

Este repositório é o template de testes de performance com Apache JMeter. Qualquer agente que abrir o projeto deve seguir este arquivo antes de criar ou alterar um cenário.

Os guias em `docs/` são a fonte do método. Não invente outra estrutura de pastas, outro formato de plano ou outro jeito de executar.

## 1. Estudar antes de criar

Leia, nesta ordem:

1. `README.md`
2. `docs/estrutura_repositorio.md`
3. `docs/pre_requisitos.md`
4. `docs/uso_etico_sites_compartilhados.md`
5. `docs/modelo_plano_de_teste.md`
6. `docs/dimensionar_carga.md`
7. `tests/_modelo/plano_base.jmx`
8. Um cenário completo da mesma estratégia em `tests/`
9. `docs/sessao_login.md`, se houver login
10. `docs/massa_csv_correlacao_assertions.md`
11. `docs/recursos_estaticos.md`, se a página baixar CSS, JS ou imagem
12. `docs/analisar_resultados.md`

`examples/` é aula curta. `tests/` é referência de jornada completa. `atividades/` mostra o critério de aceite. Não copie entrega de aluno.

## 2. Projeto novo

A branch padrão de um projeto novo é `projeto-base`.

```cmd
git fetch origin
git checkout projeto-base
```

Essa branch contém só as pastas de trabalho: `config/`, `data/`, `docs/`, `tests/`, `fragments/`, `scripts/`, `results/` e `reports/`.

A `main` guarda o material didático. `atividades/` e `examples/` ficam na `main`. Não leve essas pastas para o repositório da equipe, salvo pedido explícito.

Se o usuário pedir para começar um projeto novo, parta de `projeto-base`. Se pedir para estudar ou criar cenário dentro deste template, permaneça na branch atual e siga o método da `main`.

## 3. Criar o cenário pedido

Antes do `.jmx`, reúna o que o usuário precisa informar:

- sistema e ambiente autorizado
- jornada
- estratégia: smoke, load, stress, spike, soak ou breakpoint
- carga e SLA
- login: cookie, token, captcha ou MFA
- se o teste mede a página completa ou só a API

Se faltar ambiente, jornada ou autorização, pergunte. Não invente carga alta.

Depois:

1. Preencha o plano com `docs/modelo_plano_de_teste.md`.
2. Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`.
3. Troque host, massa e samplers. Não monte o plano do zero.
4. Guarde CSV em `data/` e leia com `../../data/arquivo.csv`.
5. Parametrize com `${__P(...)}`.
6. Nomeie sampler pela ação de negócio.
7. Correlacione token, cookie, id e campo oculto.
8. Valide código e corpo. HTTP 200 sozinho não prova sucesso.
9. Rode primeiro com 1 usuário.

Comando, na raiz, no Windows:

```cmd
scripts\executar.cmd tests\smoke nome_do_plano.jmx
```

O JMeter deste laboratório fica em `C:\jmeter`. A carga oficial roda em CLI, não na GUI.

## 4. Login, sessão e página

- Cookie de sessão: HTTP Cookie Manager.
- Token de API: extrator e HTTP Header Manager.
- Caixa de usuário e senha do servidor: HTTP Authorization Manager.
- Campo oculto ou CSRF: extrair da resposta anterior. Não reutilizar valor gravado.
- Captcha e MFA: o JMeter não resolve. Combine ambiente de teste autorizado com a equipe. Não contorne proteção de produção.
- Página completa: recursos embutidos, download paralelo `6` e Cache Manager. Veja `docs/recursos_estaticos.md`.
- Jornada de negócio: meça HTML e API. Os exemplos deste template seguem esse padrão.

## 5. Carga e ética

- Site compartilhado de estudo: mantenha a carga baixa do template.
- Stress, spike, soak longo e breakpoint de verdade: só em ambiente próprio ou autorizado.
- Não aumente threads sem hipótese e sem SLA.

## 6. O que não versionar

Não versione `.jtl`, `.log`, dashboard HTML, certificado de gravação, senha real, token de produção nem cookie de sessão.

Resultado local fica em `results/` e `reports/`.

## 7. Entrega

Ao terminar um cenário, diga:

- arquivo `.jmx` criado
- CSV e propriedades usados
- comando de smoke
- resultado do smoke, se a execução foi possível
- o que ficou de fora, como captcha ou ambiente sem autorização
