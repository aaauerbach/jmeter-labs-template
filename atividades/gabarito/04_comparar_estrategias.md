# Gabarito 04 — Comparar estratégias

Use depois da tentativa. Os números de amostras variam com a rede e com o think time.

## O que precisa aparecer

- **Smoke:** 1 usuário, 1 volta, poucas amostras, objetivo de validar script e ambiente.
- **Load:** 2 usuários, duração com scheduler, a jornada se repete, objetivo de observar platô curto.
- **Spike:** dois Thread Groups. O segundo entra depois do atraso e aumenta a carga por pouco tempo.

## Respostas esperadas

1. O smoke termina rápido porque tem 1 usuário e 1 volta.
2. O load repete a jornada para observar estabilidade, mesmo em duração curta de laboratório.
3. O spike mantém uma carga base e dispara um grupo extra atrasado.
