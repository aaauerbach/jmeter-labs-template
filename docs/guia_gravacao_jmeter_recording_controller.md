# Guia: Gravação de requisições no JMeter (HTTP(S) Test Script Recorder)

Passo a passo para gravar fluxos de navegação no **Apache JMeter** usando o **HTTP(S) Test Script Recorder** (Servidor HTTP Proxy), certificado local e **Controlador de Gravação**.

## Objetivos

Ao final deste capítulo, você será capaz de gravar uma jornada pelo proxy do JMeter, importar o certificado só durante o estudo, limpar a gravação e devolver o Windows ao estado anterior.

Voltar ao [índice da documentação](README.md).

> **Nota sobre certificados no Windows:** na importação do certificado raiz gerado pelo JMeter (`ApacheJMeterTemporaryRootCA.crt`), o caminho mais comum para o navegador confiar em conexões HTTPS sem aviso é **Autoridades de Certificação Raiz Confiáveis** (*Trusted Root Certification Authorities*). Se o seu cenário de laboratório exigir colocar em **Pessoal** (*Personal*), mantenha a observação da equipe/ambiente e **remova o certificado após a gravação**.

---

## Pré-requisitos

- Apache JMeter instalado. Veja [pre_requisitos.md](pre_requisitos.md).
- Google Chrome no Windows.
- Permissão para ajustar configurações de proxy/LAN e certificados locais, apenas em ambiente de teste/estudo.

---

## 1. Preparar o Plano de Teste no JMeter

1. Abra o **Test Plan** (Plano de Teste).
2. Crie um **Grupo de Usuários** (*Thread Group*).
3. Dentro do **Grupo de Usuários**, adicione **Adicionar → Controlador Lógico → Controlador de Gravação** (*Recording Controller*).
4. No **Test Plan** (ou na raiz), adicione **Adicionar → Não-Testáveis → Servidor HTTP Proxy** (*HTTP(S) Test Script Recorder*).
5. No **Servidor HTTP Proxy**:
   - Defina a **Porta** (ex.: `8888`).
   - Em **Controlador Alvo** (*Target Controller*), selecione o **Controlador de Gravação** criado no passo 3.
   - Abra a aba **Requests Filtering**.
   - Em **URL Patterns to Exclude**, clique em **Add suggested Excludes**.
   - Acrescente URLs de terceiros, como analytics, tag manager e redes sociais.
   - Se quiser gravar só o sistema sob teste, preencha **URL Patterns to Include** com o domínio.
   - O método completo está em [recursos_estaticos.md](recursos_estaticos.md).

---

## 2. Iniciar o Proxy e gerar o certificado

1. No **Servidor HTTP Proxy**, clique em **Iniciar** (*Start* / botão de play do gravador).
2. O JMeter criará o certificado temporário em `<pasta-do-jmeter>/bin/` (por exemplo, `C:\jmeter\bin\ApacheJMeterTemporaryRootCA.crt`).

---

## 3. Configurar o proxy do sistema (Windows)

1. Abra **Opções da Internet** (*Internet Options*).
2. Vá na aba **Conexões** → **Configurações de LAN**.
3. Em **Servidor proxy**, marque **Usar um servidor proxy para a rede local**.
4. Preencha:
   - **Endereço:** `localhost` *(se o JMeter exigir sem esquema; se o seu ambiente usar `http://localhost`, valide se o campo aceita)*
   - **Porta:** `8888`
5. Clique em **OK**.

---

## 4. Importar o certificado no Windows / Chrome

1. Abra o **Google Chrome** e vá em **Configurações → Privacidade e segurança → Segurança**.
2. Clique em **Gerenciar certificados** → **Gerenciar certificados importados do Windows**.
3. Clique em **Importar...** e localize o certificado em `<pasta-do-jmeter>/bin/`.
4. Avance até a escolha do repositório e selecione **Autoridades de Certificação Raiz Confiáveis**. Esse é o caminho deste laboratório para o Chrome aceitar o HTTPS da gravação.
5. Avance e clique em **Concluir** (confirme o aviso de segurança do Windows, se exibido).

---

## 5. Gravar a navegação e limpar depois

1. Com o gravador ativo no JMeter, navegue no Chrome pelo fluxo desejado.
2. Verifique as requisições aparecendo dentro do **Controlador de Gravação**.
3. Ao terminar, clique em **Parar** (*Stop*) no **Servidor HTTP Proxy**.
4. **Desfaça as alterações de ambiente (obrigatório):**
   - Desmarque o proxy em **Opções da Internet → Conexões → Configurações de LAN**, para o navegador voltar a abrir sites normalmente.
   - Remova o certificado temporário do JMeter após concluir os estudos.

Se o proxy ficar ligado ou o certificado falhar, siga [troubleshooting.md](troubleshooting.md).

---

## 6. Depois de gravar

A gravação ainda não é um teste de carga. Antes de executar:

1. Apague chamadas de analytics, ads, fontes e arquivos estáticos que o filtro não removeu.
2. Se o objetivo for o carregamento da página, deixe o sampler da home com **Retrieve All Embedded Resources** e download paralelo `6`. Não mantenha, ao mesmo tempo, um sampler gravado para cada CSS ou imagem. Veja [recursos_estaticos.md](recursos_estaticos.md).
3. Troque valores dinâmicos, como token, cookie e id, por variáveis. O método está em [massa_csv_correlacao_assertions.md](massa_csv_correlacao_assertions.md).
4. Adicione **HTTP Request Defaults**, **Cookie Manager**, **Cache Manager** e *timers*. A sessão de login está em [sessao_login.md](sessao_login.md).
5. Inclua assertions de código HTTP e, se houver SLA, de duração.
6. Desative **View Results Tree** antes da carga.
7. Salve o plano em `tests/<estrategia>/` com nome sem espaço e sem acento.
8. Rode primeiro um smoke com 1 usuário. Depois aumente a carga só no ambiente autorizado.

---

## Dicas rápidas de manutenção

- **Filtro na gravação:** use **Add suggested Excludes** e exclua URL de terceiros antes de navegar.
- **Recursos estáticos:** grave o clique da página. Na reprodução, o sampler da home pode baixar CSS, JS e imagem em paralelo. Detalhes em [recursos_estaticos.md](recursos_estaticos.md).
- **Correlação e limpeza:** revise as amostras gravadas para remover chamadas de analytics/ads, parametrizar tokens/cookies dinâmicos e adicionar *Timers* antes de rodar carga.
- **Repositório:** não versione certificados gerados nem arquivos `.jtl`/`.log` de gravação. O `.gitignore` da raiz já cobre esses arquivos.

## Por que o proxy existe

O navegador fala HTTPS direto com o site. O JMeter não vê esse tráfego. O gravador se coloca no meio: o Chrome envia o pedido ao `localhost:8888`, o JMeter registra a chamada e a encaminha ao site. Por isso o proxy do Windows precisa apontar para o JMeter, e o certificado temporário precisa ser confiável. Sem o certificado, o Chrome bloqueia o HTTPS.

> **Atenção.** Proxy e certificado são temporários. Se ficarem ligados, o navegador para de abrir sites ou passa a confiar num certificado de laboratório.

## Síntese

- Gravação captura o tráfego. Ainda não é teste de carga.
- Filtro antes de navegar evita CSS, imagem e analytics no plano.
- Token, cookie e id gravados precisam virar variável.
- Ao terminar, desligue o proxy e remova o certificado.

## Referências

- Apache Software Foundation. *Apache JMeter User's Manual — HTTP(S) Test Script Recorder*. [https://jmeter.apache.org/usermanual/component_reference.html#HTTP(S)_Test_Script_Recorder](https://jmeter.apache.org/usermanual/component_reference.html#HTTP(S)_Test_Script_Recorder)
- Apache Software Foundation. *Apache JMeter User's Manual — Recording Tests*. [https://jmeter.apache.org/usermanual/jmeter_proxy_step_by_step.html](https://jmeter.apache.org/usermanual/jmeter_proxy_step_by_step.html)
