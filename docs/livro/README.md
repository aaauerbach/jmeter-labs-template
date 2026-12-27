# Livro didático em PDF

[livro_testes_performance_jmeter.pdf](livro_testes_performance_jmeter.pdf) reúne todos os guias de `docs/` e as atividades em um único livro para imprimir e estudar.

Voltar ao [índice](../README.md).

## O que o livro contém

- Capa, folha de rosto, créditos, sumário com página e apresentação
- Cinco partes, na ordem de estudo: primeiros passos, planejar o teste, construir o script, ler o resultado e operação
- Os guias de `docs/` como capítulos, com objetivos, síntese e referências
- Figuras numeradas por capítulo, com legenda do que observar
- Glossário e referências no fim do livro
- Apêndice A com as 12 atividades, uma por página
- Apêndice B com os modelos de entrega, com linhas para preencher

Os gabaritos ficam fora do livro. Eles continuam em `atividades/gabarito/`.

Quando um capítulo cita outro, o PDF mostra o título e o número do capítulo, por exemplo (cap. 12). O PDF também tem marcadores para navegar na tela.

## Fonte de cada parte

| Parte do livro | Onde editar |
| --- | --- |
| Texto dos capítulos | `docs/*.md` |
| Atividades e modelos | `atividades/` |
| Apresentação | `docs/livro/apresentacao.md` |
| Ordem dos capítulos e posição das figuras | `scripts/livro/estrutura.mjs` |
| Desenho das figuras | `scripts/livro/figuras.mjs` |
| Visual de impressão | `scripts/livro/estilo.css` |
| Capturas do dashboard | `docs/livro/imagens/` |

Os guias de `docs/` continuam sendo a fonte. Não edite o PDF à mão.

## Gerar de novo

Depois de alterar um guia, na raiz do repositório:

```cmd
scripts\gerar_livro.cmd
```

Precisa de Node.js 20 ou mais novo e do Chrome ou Edge. Na primeira vez, o script instala as dependências em `scripts\livro\node_modules`.

## Atualizar as capturas do dashboard

As capturas vêm de um smoke real com 1 usuário:

```cmd
scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
cd scripts\livro
node capturar_dashboard.mjs
cd ..\..
scripts\gerar_livro.cmd
```

Sem argumento, `capturar_dashboard.mjs` usa o relatório mais recente de `reports/`.

Os valores da tabela de `.jtl` e da linha do tempo da requisição ficam em `scripts/livro/estrutura.mjs` e `scripts/livro/figuras.mjs`. Atualize-os se trocar as capturas.

## Imprimir

- Papel A4, retrato, escala 100%
- Frente e verso funciona. Cada capítulo começa em página nova
- O Apêndice A pode ser impresso separado para entregar as atividades
