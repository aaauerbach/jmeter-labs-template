# Gabarito 12 — Prova de autonomia

Não existe um único `.jmx` certo. A prova passa se o método aparece.

## Conferência mínima

- Host: `petstore.octoperf.com`
- CSV com `categoryId`, por exemplo `FISH`, `DOGS`, `CATS`
- Jornada: `/catalog`, `/catalog/viewCategory?categoryId=${categoryId}`, e um produto da categoria
- Assertion de HTTP 200
- Smoke com 1 usuário passou
- Load didático com 2 usuários rodou
- Relatório tem comando, SLA e métricas

O exemplo curto de referência, para comparar só no final, é `examples/load/load_jpetstore.jmx`.
