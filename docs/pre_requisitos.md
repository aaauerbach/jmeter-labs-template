# Pré-requisitos

Este template foi validado com **Apache JMeter 5.6.3** e **Java 8**. O JMeter 5.6.3 também funciona com Java 8, 11 ou 17.

## 1. Java

No CMD:

```cmd
java -version
```

O resultado precisa mostrar uma versão instalada. Se o comando falhar, instale o Java e reabra o terminal.

## 2. JMeter

Este material assume o JMeter extraído em:

```
C:\jmeter
```

O executável fica em:

```
C:\jmeter\bin\jmeter.bat
```

Confirme a versão:

```cmd
"C:\jmeter\bin\jmeter.bat" -v
```

O resultado esperado neste laboratório é `5.6.3`.

Se o JMeter estiver em outra pasta, troque `C:\jmeter` pelos comandos deste repositório.

## 3. Abrir a interface gráfica

Use a GUI para montar e depurar o plano:

```cmd
"C:\jmeter\bin\jmeter.bat"
```

Para carga, use o modo CLI (`-n`). O passo a passo está em [executar_jmeter_cmd.md](executar_jmeter_cmd.md).

## 4. Plugins usados neste template

Os exemplos atuais usam Thread Group nativo. Os plugins abaixo já fazem parte do laboratório e estão documentados em [jmeter_plugins.md](jmeter_plugins.md):

- Plugins Manager 2.0
- Custom Thread Groups 3.1.1, que inclui o Ultimate Thread Group

## 5. Checklist antes do primeiro exemplo

- [ ] `java -version` funciona
- [ ] `"C:\jmeter\bin\jmeter.bat" -v` mostra 5.6.3
- [ ] Você está na pasta do repositório
- [ ] Leu [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md)

Próximo passo: [trilha_aprendizado.md](trilha_aprendizado.md) ou [como_rodar_exemplos.md](como_rodar_exemplos.md).
