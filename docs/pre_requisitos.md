# Pré-requisitos

Este capítulo deixa o laboratório pronto. Sem Java e sem JMeter, nenhum comando dos capítulos seguintes funciona. O template foi validado com **Apache JMeter 5.6.3** e **Java 8**. O JMeter 5.6.3 também funciona com Java 11 ou 17. Para a turma, a recomendação é Java 17. O Java 8 permanece aceito porque é o mínimo oficial dessa versão do JMeter.

Voltar ao [índice](README.md).

## Objetivos

Ao final deste capítulo, você será capaz de:

- confirmar se o Java está instalado e visível no CMD;
- instalar o Java e o JMeter no Windows, se ainda não estiverem;
- conferir a versão do JMeter deste laboratório;
- abrir a interface gráfica e saber quando não usá-la para carga.

## 1. O que precisa estar na máquina

| Item | Para que serve | Onde este laboratório espera |
| --- | --- | --- |
| Java | O JMeter é um programa Java. Sem Java, o `jmeter.bat` não inicia. | Comando `java` disponível no CMD |
| Apache JMeter 5.6.3 | Motor do teste, GUI e CLI | `C:\jmeter` |
| Prompt de Comando | Executar o teste oficial | CMD do Windows |
| Navegador | Abrir o dashboard HTML | Chrome ou Edge |
| Este repositório | Planos, massa e scripts | Pasta de trabalho da equipe |

O JMeter não precisa de instalação com assistente. O pacote oficial é um arquivo compactado. Extrair para `C:\jmeter` basta.

## 2. Java

### 2.1 Conferir

No CMD:

```cmd
java -version
```

O resultado precisa mostrar uma versão instalada, por exemplo `1.8.0` ou `17`. A primeira linha basta para o laboratório.

Se o CMD responder que `java` não é reconhecido, o Java não está instalado ou não está no `PATH` do Windows.

### 2.2 Instalar, se faltar

1. Baixe um JDK 8, 11 ou 17 de uma distribuição reconhecida. O laboratório aceita Eclipse Temurin, em [https://adoptium.net](https://adoptium.net), ou o JDK da Oracle.
2. Execute o instalador e aceite a opção de configurar o `PATH`, quando ela aparecer.
3. Feche o CMD e abra outro. O `PATH` só vale para janelas novas.
4. Rode `java -version` de novo.

> **Atenção.** Não misture várias versões sem necessidade. Se `java -version` mostrar uma versão e o JMeter reclamar de outra, o `PATH` está apontando para a instalação errada.

### 2.3 JAVA_HOME

Alguns ambientes pedem a variável `JAVA_HOME`, com o caminho da pasta do Java, por exemplo `C:\Program Files\Eclipse Adoptium\jdk-17`. O JMeter 5.6.3 costuma iniciar só com o `java` no `PATH`. Se o `jmeter.bat` disser que não achou o Java, defina `JAVA_HOME` e reabra o CMD.

## 3. JMeter

### 3.1 Conferir a instalação deste laboratório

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

Se o JMeter estiver em outra pasta, troque `C:\jmeter` pelos comandos deste repositório. O script `scripts\executar.cmd` aceita a variável `JMETER_HOME_OVERRIDE` para esse caso.

### 3.2 Instalar, se faltar

1. Baixe o pacote binário `apache-jmeter-5.6.3.zip` em [https://jmeter.apache.org/download_jmeter.cgi](https://jmeter.apache.org/download_jmeter.cgi). Use o arquivo **Binaries**, não o de código-fonte.
2. Extraia o conteúdo. A pasta extraída costuma se chamar `apache-jmeter-5.6.3`.
3. Renomeie ou mova essa pasta para `C:\jmeter`.
4. Confirme que existe `C:\jmeter\bin\jmeter.bat`.
5. Rode `"C:\jmeter\bin\jmeter.bat" -v`.

Não coloque o JMeter dentro de `Arquivos de Programas` se o Windows bloquear a escrita em `lib\ext`. Os plugins deste laboratório são copiados para essa pasta.

### 3.3 Pastas que o aluno precisa reconhecer

| Pasta | Conteúdo |
| --- | --- |
| `C:\jmeter\bin` | `jmeter.bat`, `shutdown.cmd`, `stoptest.cmd`, `jmeter.properties` |
| `C:\jmeter\lib\ext` | Plugins, como o Plugins Manager |
| `C:\jmeter\lib` | Bibliotecas do próprio JMeter |

## 4. Abrir a interface gráfica

Use a GUI para montar e depurar o plano:

```cmd
"C:\jmeter\bin\jmeter.bat"
```

A janela abre com um Test Plan vazio. Feche depois de conferir.

Para carga, use o modo CLI (`-n`). A GUI desenha a árvore e os listeners, e isso consome memória e altera o tempo medido. O passo a passo do CLI está em [executar_jmeter_cmd.md](executar_jmeter_cmd.md).

## 5. Plugins usados neste template

Os exemplos atuais usam Thread Group nativo. Os plugins abaixo já fazem parte do laboratório e estão documentados em [jmeter_plugins.md](jmeter_plugins.md):

- Plugins Manager 2.0
- Custom Thread Groups 3.1.1, que inclui o Ultimate Thread Group

## 6. Conferir o repositório

No CMD, entre na pasta do repositório e liste o conteúdo:

```cmd
cd CAMINHO\DO\REPOSITORIO
dir
```

Troque `CAMINHO\DO\REPOSITORIO` pela pasta em que você clonou ou copiou este material.

A pasta certa mostra `docs`, `examples`, `tests`, `data` e `scripts`. Se o `dir` não mostrar essas pastas, o CMD está em outro lugar. Os comandos dos capítulos seguintes partem da raiz do repositório, salvo quando o texto pede para entrar na pasta do `.jmx`.

## 7. Checklist antes do primeiro exemplo

- [ ] `java -version` funciona
- [ ] `"C:\jmeter\bin\jmeter.bat" -v` mostra 5.6.3
- [ ] A GUI abre e fecha
- [ ] O CMD está na pasta do repositório
- [ ] Leu [uso_etico_sites_compartilhados.md](uso_etico_sites_compartilhados.md)

## Síntese

- O JMeter depende do Java. Os dois precisam responder no CMD.
- Este laboratório usa JMeter 5.6.3 em `C:\jmeter`.
- GUI monta e depura. CLI mede a carga.
- Plugin entra depois do JMeter nativo, e só quando o perfil de carga pedir.

## Para revisar

1. O que fazer se `java -version` falhar depois da instalação?
2. Por que o pacote **Source** do site do JMeter não serve para este laboratório?
3. Qual comando abre a GUI, e qual modo gera a carga oficial?

## Referências

- Apache Software Foundation. *Apache JMeter — Download*. [https://jmeter.apache.org/download_jmeter.cgi](https://jmeter.apache.org/download_jmeter.cgi)
- Apache Software Foundation. *Apache JMeter User's Manual — Getting Started*. [https://jmeter.apache.org/usermanual/get-started.html](https://jmeter.apache.org/usermanual/get-started.html)
- Eclipse Foundation. *Eclipse Temurin*. [https://adoptium.net](https://adoptium.net)
- Oracle. *Java SE documentation*. [https://docs.oracle.com/en/java/](https://docs.oracle.com/en/java/)

Próximo passo: [estrutura_repositorio.md](estrutura_repositorio.md) ou [como_rodar_exemplos.md](como_rodar_exemplos.md).
