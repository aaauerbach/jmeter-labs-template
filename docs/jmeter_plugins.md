# Plugins do JMeter

Registro dos plugins usados neste laboratório. Os exemplos em `examples/` funcionam com o JMeter nativo. Os plugins abaixo entram quando o perfil de carga precisar de ramp-up, hold e shutdown mais detalhados.

Voltar ao [índice da documentação](README.md).

## Plugins deste repositório

| Plugin | Finalidade | Versão | Arquivo local | Referência | Observações |
| --- | --- | --- | --- | --- | --- |
| Plugins Manager | Instalar, atualizar e remover plugins pela GUI | 2.0 | `jmeter-plugins-manager-2.0.jar` | [Plugins Manager](https://jmeter-plugins.org/wiki/PluginsManager/) | Instale este primeiro |
| Custom Thread Groups | Pacote que inclui o Ultimate Thread Group | 3.1.1 | `jmeter-plugins-casutg-3.1.1.jar` | [Custom Thread Groups](https://jmeter-plugins.org/wiki/UltimateThreadGroup/) | O Ultimate Thread Group **não** vem no JMeter nativo |

O Ultimate Thread Group permite desenhar faixas de carga com ramp-up, duração, hold e shutdown. Use-o em spike, stress e breakpoint quando o Thread Group padrão ficar limitado.

## Como instalar

1. Baixe o JAR do [Plugins Manager](https://jmeter-plugins.org/install/Install/).
2. Copie `jmeter-plugins-manager-2.0.jar` para `C:\jmeter\lib\ext\`.
3. Reinicie o JMeter.
4. Abra **Options → Plugins Manager**.
5. Na aba **Available Plugins**, marque **Custom Thread Groups** e clique em **Apply Changes and Restart JMeter**.
6. Confirme que o arquivo `jmeter-plugins-casutg-3.1.1.jar` apareceu em `C:\jmeter\lib\ext\`.

## Como confirmar a instalação

No CMD:

```cmd
dir C:\jmeter\lib\ext\jmeter-plugins-*.jar
```

Na GUI, crie um Thread Group e verifique se **Ultimate Thread Group** aparece em **Add → Threads (Users)**.

## Relação com os exemplos

| Recurso | Onde aparece |
| --- | --- |
| Thread Group nativo | Todos os planos em `examples/` |
| Dois Thread Groups no mesmo plano | `examples/spike/spike_quickpizza.jmx` |
| Thread Groups em sequência | `examples/breakpoint/breakpoint_restful_booker.jmx` |
| Ultimate Thread Group | Disponível após instalar o plugin; use quando o Thread Group nativo não desenhar o perfil |
| Cenários completos | `tests/` usa Thread Group nativo, Once Only e Transaction Controller |

## Fontes de referência

- [JMeter Plugins](https://jmeter-plugins.org/)
- [Plugins Manager](https://jmeter-plugins.org/wiki/PluginsManager/)
- [Ultimate Thread Group](https://jmeter-plugins.org/wiki/UltimateThreadGroup/)
