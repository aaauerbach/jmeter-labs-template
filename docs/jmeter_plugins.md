# Plugins do JMeter

O JMeter nativo resolve o laboratório deste livro. Plugin entra quando o perfil de carga, o relatório ou a integração pedem um elemento que a instalação padrão não traz. Este capítulo registra os plugins do laboratório, o jeito de instalá-los e o limite de cada um.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- dizer quando o Thread Group nativo basta e quando o Ultimate Thread Group ajuda;
- instalar o Plugins Manager e o pacote Custom Thread Groups;
- confirmar a instalação no CMD e na GUI;
- evitar plugin em plano que ainda não passou no smoke nativo.

## 1. Quando usar plugin

| Necessidade | Sem plugin | Com plugin |
| --- | --- | --- |
| Smoke, load curto, spike com dois grupos | Thread Group nativo | Não precisa |
| Breakpoint em degraus | Vários Thread Groups com atraso de início | Ultimate Thread Group desenha os degraus numa tela |
| Spike com subida, patamar e descida | Dois ou três Thread Groups | Ultimate Thread Group |
| Taxa de chegada mais precisa | Constant Throughput Timer | Precise Throughput Timer, no pacote de timers |
| Relatório nativo | Dashboard `-e -o` | Plugin de relatório só depois que a equipe já lê o nativo |

> **No trabalho.** Plugin não corrige script ruim. Primeiro o smoke nativo passa. Depois o perfil de carga pede o elemento extra.

## 2. Plugins deste repositório

| Plugin | Finalidade | Versão | Arquivo local | Referência | Observações |
| --- | --- | --- | --- | --- | --- |
| Plugins Manager | Instalar, atualizar e remover plugins pela GUI | 2.0 | `jmeter-plugins-manager-2.0.jar` | [Plugins Manager](https://jmeter-plugins.org/wiki/PluginsManager/) | Instale este primeiro |
| Custom Thread Groups | Pacote que inclui o Ultimate Thread Group | 3.1.1 | `jmeter-plugins-casutg-3.1.1.jar` | [Custom Thread Groups](https://jmeter-plugins.org/wiki/UltimateThreadGroup/) | O Ultimate Thread Group **não** vem no JMeter nativo |

O Ultimate Thread Group permite desenhar faixas de carga com atraso, subida, patamar e descida. Cada linha da tabela é um degrau. O gráfico ao lado mostra o perfil antes de executar.

## 3. Como instalar

1. Baixe o JAR do [Plugins Manager](https://jmeter-plugins.org/install/Install/).
2. Copie `jmeter-plugins-manager-2.0.jar` para `C:\jmeter\lib\ext\`.
3. Reinicie o JMeter. Plugin só entra na inicialização.
4. Abra **Options → Plugins Manager**.
5. Na aba **Available Plugins**, marque **Custom Thread Groups** e clique em **Apply Changes and Restart JMeter**.
6. Confirme que o arquivo `jmeter-plugins-casutg-3.1.1.jar` apareceu em `C:\jmeter\lib\ext\`.

Se a GUI não mostrar o menu **Plugins Manager**, o JAR não está em `lib\ext`, ou o JMeter foi aberto antes da cópia.

## 4. Como confirmar a instalação

No CMD:

```cmd
dir C:\jmeter\lib\ext\jmeter-plugins-*.jar
```

Na GUI, crie um Thread Group e verifique se **Ultimate Thread Group** aparece em **Add → Threads (Users)**.

## 5. Como ler o Ultimate Thread Group

Cada linha da tabela tem cinco números:

| Campo | Significado |
| --- | --- |
| Start Threads Count | Quantas threads essa linha inicia |
| Initial Delay | Espera antes dessa linha começar |
| Startup Time | Tempo para essas threads entrarem |
| Hold Load For | Tempo com essas threads ativas |
| Shutdown Time | Tempo para essas threads saírem |

Um spike didático pode ser: 1 thread de base o tempo todo, e 4 threads que entram depois de 15 s, ficam 10 s e saem. No laboratório, o mesmo desenho já existe com dois Thread Groups nativos em `examples/spike/spike_quickpizza.jmx`. Use o plugin quando o perfil tiver muitos degraus.

## 6. Relação com os exemplos

| Recurso | Onde aparece |
| --- | --- |
| Thread Group nativo | Todos os planos em `examples/` |
| Dois Thread Groups no mesmo plano | `examples/spike/spike_quickpizza.jmx` |
| Thread Groups em sequência | `examples/breakpoint/breakpoint_restful_booker.jmx` |
| Ultimate Thread Group | Disponível após instalar o plugin |
| Cenários completos | `tests/` usa Thread Group nativo, Once Only e Transaction Controller |

## 7. Cuidados

- A versão do plugin precisa ser compatível com o JMeter 5.6.3.
- Plano com plugin não abre direito em máquina sem o JAR. Documente o plugin no plano de teste.
- Não versione o JAR dentro deste repositório. O plugin fica na instalação do JMeter.
- Em CLI, o JMeter também precisa achar o plugin em `lib\ext`. A GUI não é obrigatória para executar.

## Síntese

- O laboratório começa no JMeter nativo.
- Plugins Manager instala os demais plugins.
- Ultimate Thread Group desenha perfil com vários degraus.
- Plugin sem smoke nativo só esconde o problema do script.

## Para revisar

1. Por que o Plugins Manager precisa ser instalado antes dos outros?
2. Qual plano deste repositório já faz spike sem plugin?
3. Onde o JAR precisa estar para o CLI encontrar o plugin?

## Referências

- JMeter Plugins. *Plugins Manager*. [https://jmeter-plugins.org/wiki/PluginsManager/](https://jmeter-plugins.org/wiki/PluginsManager/)
- JMeter Plugins. *Ultimate Thread Group*. [https://jmeter-plugins.org/wiki/UltimateThreadGroup/](https://jmeter-plugins.org/wiki/UltimateThreadGroup/)
- JMeter Plugins. *Install*. [https://jmeter-plugins.org/install/Install/](https://jmeter-plugins.org/install/Install/)
- Apache Software Foundation. *Apache JMeter User's Manual*. [https://jmeter.apache.org/usermanual/](https://jmeter.apache.org/usermanual/)
