# Apresentação

## Sobre este livro

Este livro reúne, em ordem de estudo, o método de teste de performance com Apache JMeter usado no laboratório `jmeter-labs-template`. O texto parte dos guias de `docs/` e foi organizado como material de curso: cada capítulo abre com objetivos, desenvolve o conceito com exemplo do laboratório e fecha com síntese e referências.

Os arquivos de `docs/` continuam sendo a fonte. Quando um guia muda, o livro é gerado de novo com `scripts\gerar_livro.cmd`.

O objetivo é que o aluno consiga trabalhar com o método sem depender de outro material para o essencial: instalar o laboratório, montar o plano, executar, ler o resultado e relatar. As referências no fim de cada capítulo e no fim do livro apontam a norma, o manual oficial ou o artigo que sustenta o conceito, para quem quiser aprofundar.

## Para quem é

Para quem está começando em teste de performance e para a equipe que vai usar o template em projetos reais. Não é preciso saber programar. É preciso ter o Java e o JMeter instalados, como mostra o capítulo de pré-requisitos. Quem já testa software de forma funcional encontra, no capítulo de fundamentos, a diferença de pergunta, de evidência e de critério de aceite.

## Como estudar

Leia as partes na ordem. Cada capítulo ensina um passo do ciclo de trabalho abaixo, e o mesmo ciclo se repete em todo teste.

1. **Primeiros passos:** entender o que o teste mede, preparar o laboratório e rodar o primeiro smoke.
2. **Planejar o teste:** escolher a estratégia e justificar a carga antes de abrir o JMeter.
3. **Construir o script:** massa, correlação, sessão, gravação e jornada completa.
4. **Ler o resultado:** dashboard, indicadores, códigos HTTP e defeitos.
5. **Operação e próximos passos:** hábitos de equipe, solução de problemas e automação.

No fim de cada etapa, faça a atividade correspondente no Apêndice A. A leitura ensina o método. A atividade mostra se ele foi aprendido.

As caixas de objetivos, exemplo, atenção e síntese se repetem de propósito. Elas marcam o que estudar, o que praticar e o que levar para o trabalho.

## Convenções

- Comandos aparecem em bloco de código e rodam no CMD do Windows, a partir da raiz do repositório.
- O JMeter do laboratório fica em `C:\jmeter`.
- `${variavel}` é uma variável do JMeter. `${__P(threads,1)}` lê uma propriedade passada com `-Jthreads=...`.
- Nomes de botões e campos do JMeter aparecem em **negrito** e em inglês, o idioma padrão do JMeter. Se o seu JMeter estiver em português, o capítulo de sessão de login traz a correspondência dos componentes HTTP.
- Quando um capítulo cita outro, a referência aparece entre parênteses, por exemplo (cap. 12).
- Figuras numeradas, como Figura 4.2, trazem legenda com o que observar.
- Caixas de checklist são para marcar a lápis.
- Telas do JMeter neste livro são representações fiéis dos rótulos da versão 5.6.3. As capturas do dashboard vêm de um smoke real com 1 usuário.

## Uso responsável

Os sites usados nos exemplos são públicos e compartilhados com outros alunos. Mantenha a carga baixa que vem nos planos. Teste de estresse, pico, longa duração e ponto de ruptura de verdade só em ambiente próprio ou autorizado.

## Material de apoio

- Repositório: `https://github.com/aaauerbach/jmeter-labs-template`
- Branch `main`: este material, os exemplos e as atividades
- Branch `projeto-base`: só as pastas de trabalho, para começar o projeto da equipe
- Gabaritos das atividades: pasta `atividades/gabarito/` do repositório. Abra só depois de tentar.
- Glossário e referências: no fim deste livro
