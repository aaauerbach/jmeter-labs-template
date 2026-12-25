# Guia: Gravação de requisições no JMeter (HTTP(S) Test Script Recorder)

Passo a passo para gravar fluxos de navegação no **Apache JMeter** usando o **HTTP(S) Test Script Recorder** (Servidor HTTP Proxy), certificado local e **Controlador de Gravação**.

> **Nota sobre certificados no Windows:** na importação do certificado raiz gerado pelo JMeter (`ApacheJMeterTemporaryRootCA.crt`), o caminho mais comum para o navegador confiar em conexões HTTPS sem aviso é **Autoridades de Certificação Raiz Confiáveis** (*Trusted Root Certification Authorities*). Se o seu cenário de laboratório exigir colocar em **Pessoal** (*Personal*), mantenha a observação da equipe/ambiente e **remova o certificado após a gravação**.

---

## Pré-requisitos

- Apache JMeter instalado.
- Google Chrome no Windows.
- Permissão para ajustar configurações de proxy/LAN e certificados locais (apenas em ambiente de teste/estudo).

---

## 1. Preparar o Plano de Teste no JMeter

1. Abra o **Test Plan** (Plano de Teste).
2. Crie um **Grupo de Usuários** (*Thread Group*).
3. Dentro do **Grupo de Usuários**, adicione **Adicionar → Controlador Lógico → Controlador de Gravação** (*Recording Controller*).
4. No **Test Plan** (ou na raiz), adicione **Adicionar → Não-Testáveis → Servidor HTTP Proxy** (*HTTP(S) Test Script Recorder*).
5. No **Servidor HTTP Proxy**:
   - Defina a **Porta** (ex.: `8888`).
   - Em **Controlador Alvo** (*Target Controller*), selecione o **Controlador de Gravação** criado no passo 3.
   - Opcional: configure filtros de inclusão/exclusão para evitar gravar arquivos estáticos desnecessários (`.png`, `.css`, `.woff2`, telemetria etc.).

---

## 2. Iniciar o Proxy e gerar o certificado

1. No **Servidor HTTP Proxy**, clique em **Iniciar** (*Start* / botão de play do gravador).
2. O JMeter criará o certificado temporário em `<pasta-do-jmeter>/bin/` (por exemplo, `ApacheJMeterTemporaryRootCA.crt`).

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
4. Avance até a escolha do repositório:
   - **Padrão recomendado para HTTPS sem bloqueio:** *Autoridades de Certificação Raiz Confiáveis*.
   - **Conforme seu fluxo atual:** *Colocar todos os certificados no repositório a seguir* → **Pessoal**.
5. Avance e clique em **Concluir** (confirme o aviso de segurança do Windows, se exibido).

---

## 5. Gravar a navegação e limpar depois

1. Com o gravador ativo no JMeter, navegue no Chrome pelo fluxo desejado.
2. Verifique as requisições aparecendo dentro do **Controlador de Gravação**.
3. Ao terminar, clique em **Parar** (*Stop*) no **Servidor HTTP Proxy**.
4. **Desfaça as alterações de ambiente (obrigatório):**
   - Desmarque o proxy em **Opções da Internet → Conexões → Configurações de LAN** (para não quebrar a navegação normal).
   - Remova o certificado temporário do JMeter após concluir os estudos.

---

## Dicas rápidas de manutenção

- **Correlação e limpeza:** revise as amostras gravadas para remover chamadas de analytics/ads, parametrizar tokens/cookies dinâmicos e adicionar *Timers* antes de rodar carga.
- **Repositório:** não versione certificados gerados nem arquivos `.jtl`/`.log` de gravação.
