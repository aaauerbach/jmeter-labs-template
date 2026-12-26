# Atividade 07 — Gravação e limpeza

## Objetivo

Separar o que a gravação traz do que um plano de performance deve guardar.

## Antes de começar

Leia [docs/guia_gravacao_jmeter_recording_controller.md](../docs/guia_gravacao_jmeter_recording_controller.md) e [docs/recursos_estaticos.md](../docs/recursos_estaticos.md).

## Tarefa

1. Abra `examples/gravacao/gravacao_limpa_blazedemo.jmx`.
2. Liste o que esse plano limpo já tem: nomes, CSV, assertion, think time.
3. Liste o que uma gravação bruta costuma trazer a mais: CSS, imagens, nomes genéricos, headers demais.
4. Se puder gravar no laboratório, grave a home e a busca do BlazeDemo. Depois limpe até ficar parecido com o exemplo.
5. Se não puder gravar, faça a limpeza no papel: pegue uma lista bruta inventada e marque o que sai e o que fica.
6. Explique a diferença entre gravar cada CSS e imagem e deixar o sampler da home baixar os recursos embutidos com download paralelo `6`.
7. Diga quais filtros você colocaria no HTTP(S) Test Script Recorder antes de gravar: **Add suggested Excludes** e URL de terceiros.

Lista bruta para o exercício no papel:

- `GET /`
- `GET /bootstrap.min.css`
- `GET /favicon.ico`
- `POST /reserve.php`
- `GET /google-analytics`
- `HTTP Request`

## Entrega

Salve `atividades/entregas/07_gravacao.md`.

## Critério de aceite

- A lista do que sai e do que fica está explícita.
- Os samplers que ficam têm nome de transação.
- O texto lembra de remover o proxy e o certificado depois da gravação.
- A entrega explica quando a home baixa recurso embutido e quais filtros entram na gravação.
