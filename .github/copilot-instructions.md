# GitHub Copilot

Siga `AGENTS.md` na raiz deste repositório. Esse arquivo é a instrução comum para qualquer agente.

Regras obrigatórias:

- Estude `README.md`, `docs/README.md` e os guias citados em `AGENTS.md` antes de criar um cenário.
- Projeto novo parte da branch `projeto-base`.
- Copie `tests/_modelo/plano_base.jmx` para `tests/<estrategia>/`. Não monte o `.jmx` do zero.
- CSV fica em `data/` e o plano lê `../../data/arquivo.csv`.
- Use `${__P(...)}` para host, threads, ramp-up e duração.
- Login segue `docs/sessao_login.md`. Captcha e MFA exigem ambiente de teste autorizado.
- Rode primeiro com 1 usuário, com `scripts\executar.cmd`.
- Site compartilhado de estudo fica com carga baixa.
- Não versione `.jtl`, `.log`, HTML, senha real nem token de produção.
