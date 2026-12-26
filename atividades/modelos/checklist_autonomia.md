# Checklist de autonomia

Marque só o que você fez sem copiar um `.jmx` completo.

## Método

- [ ] Escrevi objetivo e SLA antes de abrir o JMeter
- [ ] Preenchi o plano de teste
- [ ] Calculei ou justifiquei a carga
- [ ] Escolhi a estratégia certa

## Script

- [ ] Parti de `tests/_modelo/plano_base.jmx`
- [ ] Parametrizei host, threads e duração
- [ ] Usei CSV com caminho relativo
- [ ] Correlacionei id, token ou campo oculto quando o fluxo exigiu
- [ ] Validei código HTTP e texto de negócio
- [ ] Rodei primeiro com 1 usuário

## Execução

- [ ] Rodei em CLI
- [ ] Mantive carga baixa em site compartilhado
- [ ] Gerei `.jtl` e dashboard
- [ ] Li p95, p99, erro e throughput

## Comunicação

- [ ] Escrevi relatório repetível
- [ ] Disse o que passou e o que falhou
- [ ] Disse o que não medi no servidor
- [ ] Apontei a próxima ação

## Resultado

- Itens marcados:
- Pronto para ciclo acompanhado? sim / ainda não
- Próximo treino:
