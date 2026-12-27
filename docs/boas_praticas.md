# Boas práticas

Lista de hábitos que separam um laboratório de um teste que a equipe consegue repetir.

## Objetivos

Ao final deste capítulo, você será capaz de revisar um plano antes da carga e de reconhecer os hábitos que tornam o resultado repetível.

Voltar ao [índice](README.md).

## Antes do teste

- Escreva o objetivo e o SLA.
- Confirme autorização do ambiente.
- Prepare massa fictícia e isolada.
- Rode smoke com 1 usuário.
- Combine critério de parada.

## Script

- Nomeie transações pelo negócio: `POST Login`, não `HTTP Request`.
- Parametrize host, threads, ramp-up e duração com `${__P(...)}`.
- Guarde CSV em `data/`.
- Correlacione todo id, token e campo oculto.
- Valide código e corpo.
- Use Cookie Manager em jornada com sessão.
- Envie token no Header Manager quando a API pedir `Authorization`.
- Use Authorization Manager só quando o servidor abrir a caixa de usuário e senha.
- Coloque login em Once Only Controller quando a sessão durar a thread inteira.
- A lista desses componentes está em [sessao_login.md](sessao_login.md).
- Agrupe a jornada em Transaction Controller.
- Decida se o teste baixa recurso estático. Jornada de negócio mede HTML e API. Carregamento de página usa recursos embutidos, download paralelo e cache. Veja [recursos_estaticos.md](recursos_estaticos.md).
- Na gravação, use **Add suggested Excludes** e exclua URL de terceiros antes de navegar.

## Carga

- Modele think time.
- Faça ramp-up.
- Meça o platô, não só o pico instantâneo.
- Separe warmup e medição quando o teste for oficial.
- Não use a GUI para gerar carga.
- Não deixe View Results Tree ligado no CLI.

## Ambiente

- O gerador de carga não pode ser o gargalo.
- Monitore o servidor alvo: CPU, memória, pool, fila, banco.
- Evite testar produção sem janela e autorização.
- Em site compartilhado, mantenha a carga padrão deste template.

## Dados e segurança

- Não versione senha real.
- Não grave token de produção no JMX.
- Limpe massa criada em ambiente compartilhado quando o fluxo permitir, como o `deletecart` do DemoBlaze.
- Trate cartão dos exemplos como dado fictício de laboratório.

## Resultado

- Guarde `.jtl` fora do Git.
- Publique o dashboard HTML como evidência.
- Compare com baseline.
- Relate p95, p99, erro e throughput por transação.
- Diga o que o teste não cobriu.

## Organização do repositório

- `examples/` para aula curta
- `tests/` para cenário completo e projetos novos
- `data/` para massa
- `config/` para propriedades
- `docs/` para o método
- `results/` e `reports/` para artefatos locais

## O que evitar

- Aumentar threads para “ver o que acontece” sem hipótese
- Copiar a duração de 40 segundos do laboratório para um load real
- Declarar sucesso só com média
- Misturar smoke, carga e breakpoint no mesmo relatório sem separar os grupos
- Reciclar usuário único em fluxo que trava conta ou estoque

## Síntese

- Objetivo, autorização e smoke vêm antes da carga.
- Nome de transação, propriedade e assertion fazem o relatório ser lido.
- GUI não gera carga oficial.
- Relatório diz o que passou, o que falhou e o que ficou de fora.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — Best Practices*. [https://jmeter.apache.org/usermanual/best-practices.html](https://jmeter.apache.org/usermanual/best-practices.html)
- ISTQB. *Certified Tester Foundation Level Specialist Syllabus — Performance Testing*, versão 2018.
