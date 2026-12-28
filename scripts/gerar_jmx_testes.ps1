# Gera o esqueleto, a gravacao limpa e os cenarios completos de tests/.
# Uso interno de manutencao do template.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path

function Esc([string]$s) {
  if ($null -eq $s) { return '' }
  return ($s -replace '&','&amp;' -replace '<','&lt;' -replace '>','&gt;' -replace '"','&quot;')
}

function HttpSampler {
  param(
    [string]$Name,
    [string]$Path,
    [string]$Method = 'GET',
    [string]$Body = $null,
    [hashtable[]]$FormArgs = @()
  )
  $postRaw = if ($Body) { 'true' } else { 'false' }
  $argXml = ''
  if ($Body) {
    $argXml = @"
            <elementProp name="" elementType="HTTPArgument">
              <boolProp name="HTTPArgument.always_encode">false</boolProp>
              <stringProp name="Argument.value">$(Esc $Body)</stringProp>
              <stringProp name="Argument.metadata">=</stringProp>
            </elementProp>
"@
  } elseif ($FormArgs.Count -gt 0) {
    foreach ($a in $FormArgs) {
      $enc = if ($a.Encode) { 'true' } else { 'false' }
      $argXml += @"
            <elementProp name="$(Esc $a.Name)" elementType="HTTPArgument">
              <boolProp name="HTTPArgument.always_encode">$enc</boolProp>
              <stringProp name="Argument.name">$(Esc $a.Name)</stringProp>
              <stringProp name="Argument.value">$(Esc $a.Value)</stringProp>
              <stringProp name="Argument.metadata">=</stringProp>
              <boolProp name="HTTPArgument.use_equals">true</boolProp>
            </elementProp>

"@
    }
  }
  @"
        <HTTPSamplerProxy guiclass="HttpTestSampleGui" testclass="HTTPSamplerProxy" testname="$(Esc $Name)" enabled="true">
          <stringProp name="HTTPSampler.path">$(Esc $Path)</stringProp>
          <boolProp name="HTTPSampler.follow_redirects">true</boolProp>
          <stringProp name="HTTPSampler.method">$Method</stringProp>
          <boolProp name="HTTPSampler.use_keepalive">true</boolProp>
          <boolProp name="HTTPSampler.postBodyRaw">$postRaw</boolProp>
          <elementProp name="HTTPsampler.Arguments" elementType="Arguments" guiclass="HTTPArgumentsPanel" testclass="Arguments" testname="User Defined Variables">
            <collectionProp name="Arguments.arguments">
$argXml
            </collectionProp>
          </elementProp>
        </HTTPSamplerProxy>
"@
}

function ResponseAssertion200 {
@'
        <ResponseAssertion guiclass="AssertionGui" testclass="ResponseAssertion" testname="Assercao codigo 200" enabled="true">
          <collectionProp name="Asserion.test_strings">
            <stringProp name="49586">200</stringProp>
          </collectionProp>
          <stringProp name="Assertion.custom_message">Esperado HTTP 200</stringProp>
          <stringProp name="Assertion.test_field">Assertion.response_code</stringProp>
          <boolProp name="Assertion.assume_success">false</boolProp>
          <intProp name="Assertion.test_type">8</intProp>
        </ResponseAssertion>
        <hashTree/>
'@
}

function ResponseAssertionCode([string]$Code) {
@"
        <ResponseAssertion guiclass="AssertionGui" testclass="ResponseAssertion" testname="Assercao codigo $Code" enabled="true">
          <collectionProp name="Asserion.test_strings">
            <stringProp name="0">$Code</stringProp>
          </collectionProp>
          <stringProp name="Assertion.custom_message">Esperado HTTP $Code</stringProp>
          <stringProp name="Assertion.test_field">Assertion.response_code</stringProp>
          <boolProp name="Assertion.assume_success">false</boolProp>
          <intProp name="Assertion.test_type">8</intProp>
        </ResponseAssertion>
        <hashTree/>
"@
}

function TextAssertion([string]$Name, [string]$Text) {
@"
        <ResponseAssertion guiclass="AssertionGui" testclass="ResponseAssertion" testname="$(Esc $Name)" enabled="true">
          <collectionProp name="Asserion.test_strings">
            <stringProp name="0">$(Esc $Text)</stringProp>
          </collectionProp>
          <stringProp name="Assertion.custom_message">Texto esperado nao encontrado: $(Esc $Text)</stringProp>
          <stringProp name="Assertion.test_field">Assertion.response_data</stringProp>
          <boolProp name="Assertion.assume_success">false</boolProp>
          <intProp name="Assertion.test_type">16</intProp>
        </ResponseAssertion>
        <hashTree/>
"@
}

function DurationAssertion([string]$Ms) {
@"
        <DurationAssertion guiclass="DurationAssertionGui" testclass="DurationAssertion" testname="SLA ${Ms} ms" enabled="true">
          <stringProp name="DurationAssertion.duration">$Ms</stringProp>
        </DurationAssertion>
        <hashTree/>
"@
}

function UniformTimer([string]$MinMs, [string]$RangeMs) {
@"
        <UniformRandomTimer guiclass="UniformRandomTimerGui" testclass="UniformRandomTimer" testname="Think time" enabled="true">
          <stringProp name="ConstantTimer.delay">$MinMs</stringProp>
          <stringProp name="RandomTimer.range">$RangeMs</stringProp>
        </UniformRandomTimer>
        <hashTree/>
"@
}

function JsonExtractor([string]$Name, [string]$Var, [string]$PathExpr) {
@"
        <JSONPostProcessor guiclass="JSONPostProcessorGui" testclass="JSONPostProcessor" testname="$(Esc $Name)" enabled="true">
          <stringProp name="JSONPostProcessor.referenceNames">$Var</stringProp>
          <stringProp name="JSONPostProcessor.jsonPathExprs">$PathExpr</stringProp>
          <stringProp name="JSONPostProcessor.match_numbers">1</stringProp>
          <stringProp name="JSONPostProcessor.defaultValues">${Var}_NAO_ENCONTRADO</stringProp>
        </JSONPostProcessor>
        <hashTree/>
"@
}

function RegexExtractor([string]$Name, [string]$Var, [string]$Regex) {
@"
        <RegexExtractor guiclass="RegexExtractorGui" testclass="RegexExtractor" testname="$(Esc $Name)" enabled="true">
          <stringProp name="RegexExtractor.useHeaders">false</stringProp>
          <stringProp name="RegexExtractor.refname">$Var</stringProp>
          <stringProp name="RegexExtractor.regex">$(Esc $Regex)</stringProp>
          <stringProp name="RegexExtractor.template">`$1`$</stringProp>
          <stringProp name="RegexExtractor.default">${Var}_NAO_ENCONTRADO</stringProp>
          <stringProp name="RegexExtractor.match_number">1</stringProp>
        </RegexExtractor>
        <hashTree/>
"@
}

function HeaderManager([string]$Name, [hashtable[]]$Headers) {
  $items = ''
  foreach ($h in $Headers) {
    $items += @"
            <elementProp name="" elementType="Header">
              <stringProp name="Header.name">$(Esc $h.Name)</stringProp>
              <stringProp name="Header.value">$(Esc $h.Value)</stringProp>
            </elementProp>

"@
  }
@"
        <HeaderManager guiclass="HeaderPanel" testclass="HeaderManager" testname="$(Esc $Name)" enabled="true">
          <collectionProp name="HeaderManager.headers">
$items
          </collectionProp>
        </HeaderManager>
        <hashTree/>
"@
}

function CsvDataSet([string]$File, [string]$Vars) {
@"
        <CSVDataSet guiclass="TestBeanGUI" testclass="CSVDataSet" testname="Massa CSV" enabled="true">
          <stringProp name="delimiter">,</stringProp>
          <stringProp name="fileEncoding">UTF-8</stringProp>
          <stringProp name="filename">$File</stringProp>
          <boolProp name="ignoreFirstLine">true</boolProp>
          <boolProp name="quotedData">false</boolProp>
          <boolProp name="recycle">true</boolProp>
          <stringProp name="shareMode">shareMode.all</stringProp>
          <boolProp name="stopThread">false</boolProp>
          <stringProp name="variableNames">$Vars</stringProp>
        </CSVDataSet>
        <hashTree/>
"@
}

function TransactionOpen([string]$Name) {
@"
        <TransactionController guiclass="TransactionControllerGui" testclass="TransactionController" testname="$(Esc $Name)" enabled="true">
          <boolProp name="TransactionController.includeTimers">false</boolProp>
          <boolProp name="TransactionController.parent">true</boolProp>
        </TransactionController>
        <hashTree>
"@
}

function TransactionClose {
@'
        </hashTree>
'@
}

function OnceOnlyOpen([string]$Name) {
@"
        <OnceOnlyController guiclass="OnceOnlyControllerGui" testclass="OnceOnlyController" testname="$(Esc $Name)" enabled="true"/>
        <hashTree>
"@
}

function OnceOnlyClose {
@'
        </hashTree>
'@
}

function ThreadGroupXml {
  param(
    [string]$Name,
    [string]$Threads,
    [string]$Ramp,
    [string]$Loops = '1',
    [string]$Duration = '',
    [string]$Delay = '0',
    [bool]$UseScheduler = $false,
    [bool]$RunForever = $false
  )
  $sched = if ($UseScheduler) { 'true' } else { 'false' }
  $foreverFlag = if ($RunForever) { 'true' } else { 'false' }
  $loopVal = if ($RunForever) { '-1' } else { $Loops }
  $durXml = ''
  if ($UseScheduler) {
    $durXml = @"
          <stringProp name="ThreadGroup.duration">$Duration</stringProp>
          <stringProp name="ThreadGroup.delay">$Delay</stringProp>
"@
  }
@"
      <ThreadGroup guiclass="ThreadGroupGui" testclass="ThreadGroup" testname="$(Esc $Name)" enabled="true">
        <stringProp name="ThreadGroup.num_threads">$Threads</stringProp>
        <stringProp name="ThreadGroup.ramp_time">$Ramp</stringProp>
        <boolProp name="ThreadGroup.scheduler">$sched</boolProp>
$durXml
        <boolProp name="ThreadGroup.same_user_on_next_iteration">true</boolProp>
        <stringProp name="ThreadGroup.on_sample_error">continue</stringProp>
        <elementProp name="ThreadGroup.main_controller" elementType="LoopController" guiclass="LoopControlPanel" testclass="LoopController" testname="Controlador de Iteracao">
          <stringProp name="LoopController.loops">$loopVal</stringProp>
          <boolProp name="LoopController.continue_forever">$foreverFlag</boolProp>
        </elementProp>
      </ThreadGroup>
"@
}

function PlanOpen([string]$Name, [string]$Comments, [bool]$Serialize) {
  $ser = if ($Serialize) { 'true' } else { 'false' }
@"
<?xml version="1.0" encoding="UTF-8"?>
<jmeterTestPlan version="1.2" properties="5.0" jmeter="5.6.3">
  <hashTree>
    <TestPlan guiclass="TestPlanGui" testclass="TestPlan" testname="$(Esc $Name)" enabled="true">
      <stringProp name="TestPlan.comments">$(Esc $Comments)</stringProp>
      <boolProp name="TestPlan.functional_mode">false</boolProp>
      <boolProp name="TestPlan.tearDown_on_shutdown">true</boolProp>
      <boolProp name="TestPlan.serialize_threadgroups">$ser</boolProp>
      <elementProp name="TestPlan.user_defined_variables" elementType="Arguments" guiclass="ArgumentsPanel" testclass="Arguments" testname="Variaveis definidas pelo usuario">
        <collectionProp name="Arguments.arguments"/>
      </elementProp>
    </TestPlan>
    <hashTree>
"@
}

function PlanClose {
@'
    </hashTree>
  </hashTree>
</jmeterTestPlan>
'@
}

function CommonConfig([string]$HostName, [string]$Protocol = 'https', [string]$Port = '443', [hashtable[]]$Headers = @()) {
  $headerBlock = ''
  if ($Headers.Count -gt 0) {
    $headerBlock = HeaderManager 'Cabecalhos HTTP' $Headers
  }
@"
      <ConfigTestElement guiclass="HttpDefaultsGui" testclass="ConfigTestElement" testname="Padroes de requisicao HTTP" enabled="true">
        <stringProp name="HTTPSampler.domain">$HostName</stringProp>
        <stringProp name="HTTPSampler.port">$Port</stringProp>
        <stringProp name="HTTPSampler.protocol">$Protocol</stringProp>
        <stringProp name="HTTPSampler.contentEncoding">UTF-8</stringProp>
        <elementProp name="HTTPsampler.Arguments" elementType="Arguments" guiclass="HTTPArgumentsPanel" testclass="Arguments" testname="User Defined Variables">
          <collectionProp name="Arguments.arguments"/>
        </elementProp>
        <stringProp name="HTTPSampler.implementation">HttpClient4</stringProp>
      </ConfigTestElement>
      <hashTree/>
      <CookieManager guiclass="CookiePanel" testclass="CookieManager" testname="Gerenciador de cookies" enabled="true">
        <collectionProp name="CookieManager.cookies"/>
        <boolProp name="CookieManager.clearEachIteration">false</boolProp>
        <boolProp name="CookieManager.controlledByThreadGroup">false</boolProp>
      </CookieManager>
      <hashTree/>
      <CacheManager guiclass="CacheManagerGui" testclass="CacheManager" testname="Gerenciador de cache" enabled="true">
        <boolProp name="clearEachIteration">false</boolProp>
        <boolProp name="useExpires">true</boolProp>
        <boolProp name="CacheManager.controlledByThread">false</boolProp>
      </CacheManager>
      <hashTree/>
$headerBlock
"@
}

function SamplerBlock {
  param(
    [string]$Name,
    [string]$Path,
    [string]$Method = 'GET',
    [string]$Body = $null,
    [hashtable[]]$FormArgs = @(),
    [string[]]$Extra = @(),
    [string]$SlaMs = '5000'
  )
  $xml = (HttpSampler -Name $Name -Path $Path -Method $Method -Body $Body -FormArgs $FormArgs) + "`n        <hashTree>`n"
  $xml += (ResponseAssertion200) + "`n"
  $xml += (DurationAssertion $SlaMs) + "`n"
  foreach ($e in $Extra) { $xml += $e + "`n" }
  $xml += "        </hashTree>`n"
  return $xml
}

function WriteJmx([string]$Path, [string]$Content) {
  $dir = Split-Path $Path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [System.IO.File]::WriteAllText($Path, $Content, [System.Text.UTF8Encoding]::new($false))
  Write-Host "Wrote $Path"
}

# ---------- MODELO ----------
$modelo = PlanOpen 'Modelo base de plano' 'Esqueleto para criar um teste novo. Troque o host, a massa e os samplers. Rode primeiro com 1 usuario.' $false
$modelo += CommonConfig '${__P(host,example.com)}'
$modelo += ThreadGroupXml -Name 'Grupo principal' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,1)}' -Loops '${__P(loops,1)}'
$modelo += "      <hashTree>`n"
$modelo += (CsvDataSet '../../data/exemplo.csv' 'campo1,campo2') + "`n"
$modelo += (TransactionOpen 'Jornada exemplo') + "`n"
$modelo += (SamplerBlock -Name 'GET Home' -Path '/' -SlaMs '3000' -Extra @((TextAssertion 'Pagina respondeu' 'Example'))) + "`n"
$modelo += (TransactionClose) + "`n"
$modelo += (UniformTimer '300' '200') + "`n"
$modelo += "      </hashTree>`n"
$modelo += PlanClose
WriteJmx "$root\tests\_modelo\plano_base.jmx" $modelo

# ---------- GRAVACAO LIMPA ----------
$grav = PlanOpen 'Gravacao limpa - BlazeDemo' 'Exemplo do que sobra depois de gravar o BlazeDemo e limpar o plano: nomes claros, CSV, assertions e think time. Use como referencia ao limpar a sua gravacao.' $false
$grav += CommonConfig '${__P(host,blazedemo.com)}'
$grav += ThreadGroupXml -Name 'Gravacao limpa 1 usuario' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,1)}' -Loops '${__P(loops,1)}'
$grav += "      <hashTree>`n"
$grav += (CsvDataSet '../../data/blazedemo_rotas.csv' 'fromPort,toPort') + "`n"
$grav += (SamplerBlock -Name 'GET Home gravada' -Path '/' -SlaMs '4000' -Extra @((TextAssertion 'Home BlazeDemo' 'BlazeDemo'))) + "`n"
$grav += (UniformTimer '400' '200') + "`n"
$grav += (SamplerBlock -Name 'POST Busca gravada' -Path '/reserve.php' -Method 'POST' -FormArgs @(
  @{ Name='fromPort'; Value='${fromPort}'; Encode=$true },
  @{ Name='toPort'; Value='${toPort}'; Encode=$true }
) -SlaMs '4000' -Extra @((TextAssertion 'Lista de voos' 'Flights'))) + "`n"
$grav += "      </hashTree>`n"
$grav += PlanClose
WriteJmx "$root\examples\gravacao\gravacao_limpa_blazedemo.jmx" $grav

# ---------- SMOKE COMPLETO: compra BlazeDemo ----------
$smoke = PlanOpen 'Smoke completo - compra BlazeDemo' 'Smoke da jornada completa de compra no BlazeDemo: busca, escolha do voo, dados do passageiro e confirmacao. Carga minima. Site compartilhado.' $false
$smoke += CommonConfig '${__P(host,blazedemo.com)}'
$smoke += ThreadGroupXml -Name 'Smoke compra 1 usuario' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,1)}' -Loops '${__P(loops,1)}'
$smoke += "      <hashTree>`n"
$smoke += (CsvDataSet '../../data/blazedemo_passageiros.csv' 'fromPort,toPort,inputName,address,city,state,zipCode,cardType,creditCardNumber,creditCardMonth,creditCardYear,nameOnCard') + "`n"
$smoke += (TransactionOpen 'Compra completa') + "`n"
$smoke += (SamplerBlock -Name 'GET Home' -Path '/' -SlaMs '4000' -Extra @((TextAssertion 'Home visivel' 'Welcome to the Simple Travel Agency'))) + "`n"
$smoke += (UniformTimer '300' '200') + "`n"
$smoke += (SamplerBlock -Name 'POST Buscar voos' -Path '/reserve.php' -Method 'POST' -FormArgs @(
  @{ Name='fromPort'; Value='${fromPort}'; Encode=$true },
  @{ Name='toPort'; Value='${toPort}'; Encode=$true }
) -SlaMs '4000' -Extra @(
  (TextAssertion 'Voos encontrados' 'Flights from'),
  (RegexExtractor 'Extrai flight' 'flight' 'value="([^"]+)" name="flight"'),
  (RegexExtractor 'Extrai price' 'price' 'value="([^"]+)" name="price"'),
  (RegexExtractor 'Extrai airline' 'airline' 'value="([^"]+)" name="airline"')
)) + "`n"
$smoke += (UniformTimer '300' '200') + "`n"
$smoke += (SamplerBlock -Name 'POST Escolher voo' -Path '/purchase.php' -Method 'POST' -FormArgs @(
  @{ Name='fromPort'; Value='${fromPort}'; Encode=$true },
  @{ Name='toPort'; Value='${toPort}'; Encode=$true },
  @{ Name='airline'; Value='${airline}'; Encode=$true },
  @{ Name='flight'; Value='${flight}'; Encode=$true },
  @{ Name='price'; Value='${price}'; Encode=$true }
) -SlaMs '4000' -Extra @((TextAssertion 'Formulario de compra' 'Please submit the form below'))) + "`n"
$smoke += (UniformTimer '300' '200') + "`n"
$smoke += (SamplerBlock -Name 'POST Confirmar compra' -Path '/confirmation.php' -Method 'POST' -FormArgs @(
  @{ Name='inputName'; Value='${inputName}'; Encode=$true },
  @{ Name='address'; Value='${address}'; Encode=$true },
  @{ Name='city'; Value='${city}'; Encode=$true },
  @{ Name='state'; Value='${state}'; Encode=$true },
  @{ Name='zipCode'; Value='${zipCode}'; Encode=$true },
  @{ Name='cardType'; Value='${cardType}'; Encode=$true },
  @{ Name='creditCardNumber'; Value='${creditCardNumber}'; Encode=$true },
  @{ Name='creditCardMonth'; Value='${creditCardMonth}'; Encode=$true },
  @{ Name='creditCardYear'; Value='${creditCardYear}'; Encode=$true },
  @{ Name='nameOnCard'; Value='${nameOnCard}'; Encode=$true }
) -SlaMs '5000' -Extra @((TextAssertion 'Compra confirmada' 'Thank you for your purchase'))) + "`n"
$smoke += (TransactionClose) + "`n"
$smoke += "      </hashTree>`n"
$smoke += PlanClose
WriteJmx "$root\tests\smoke\smoke_blazedemo_compra.jmx" $smoke

# ---------- LOAD COMPLETO: JPetStore ----------
$load = PlanOpen 'Carga completa - jornada JPetStore' 'Carga media com login correlacionado, catalogo, carrinho e checkout no JPetStore. Carga baixa porque o ambiente e compartilhado. Em sistema proprio, aumente duracao e think time.' $false
$load += CommonConfig '${__P(host,petstore.octoperf.com)}'
$load += ThreadGroupXml -Name 'Carga jornada loja' -Threads '${__P(threads,2)}' -Ramp '${__P(rampup,10)}' -Duration '${__P(duration,40)}' -UseScheduler $true -RunForever $true
$load += "      <hashTree>`n"
$load += (CsvDataSet '../../data/jpetstore_jornada.csv' 'categoryId,productId,itemId') + "`n"
$load += (CsvDataSet '../../data/jpetstore_usuarios.csv' 'username,password') + "`n"
$load += (OnceOnlyOpen 'Login uma vez por usuario') + "`n"
$load += (SamplerBlock -Name 'GET Formulario login' -Path '/account' -SlaMs '5000' -Extra @(
  (RegexExtractor 'Extrai sourcePage' 'sourcePage' '(?s)action="/account/signon".*?name="_sourcePage" value="([^"]+)"'),
  (RegexExtractor 'Extrai fp' 'fpToken' '(?s)action="/account/signon".*?name="__fp" value="([^"]+)"')
)) + "`n"
$load += (SamplerBlock -Name 'POST Login' -Path '/account/signon' -Method 'POST' -FormArgs @(
  @{ Name='username'; Value='${username}'; Encode=$true },
  @{ Name='password'; Value='${password}'; Encode=$true },
  @{ Name='signon'; Value='Login'; Encode=$true },
  @{ Name='_sourcePage'; Value='${sourcePage}'; Encode=$true },
  @{ Name='__fp'; Value='${fpToken}'; Encode=$true }
) -SlaMs '5000' -Extra @((TextAssertion 'Login ok' 'Sign Out'))) + "`n"
$load += (OnceOnlyClose) + "`n"
$load += (TransactionOpen 'Navegar e comprar') + "`n"
$load += (SamplerBlock -Name 'GET Catalogo' -Path '/catalog' -SlaMs '5000') + "`n"
$load += (UniformTimer '400' '300') + "`n"
$load += (SamplerBlock -Name 'GET Categoria' -Path '/catalog/viewCategory?categoryId=${categoryId}' -SlaMs '5000') + "`n"
$load += (UniformTimer '400' '300') + "`n"
$load += (SamplerBlock -Name 'GET Produto' -Path '/catalog/viewProduct?productId=${productId}' -SlaMs '5000') + "`n"
$load += (UniformTimer '400' '300') + "`n"
$load += (SamplerBlock -Name 'GET Item' -Path '/catalog/viewItem?itemId=${itemId}' -SlaMs '5000') + "`n"
$load += (UniformTimer '400' '300') + "`n"
$load += (SamplerBlock -Name 'GET Adicionar carrinho' -Path '/cart/addItem?workingItemId=${itemId}' -SlaMs '5000' -Extra @((TextAssertion 'Carrinho visivel' 'Shopping Cart'))) + "`n"
$load += (UniformTimer '400' '300') + "`n"
$load += (SamplerBlock -Name 'GET Checkout' -Path '/cart/checkout' -SlaMs '5000') + "`n"
$load += (TransactionClose) + "`n"
$load += "      </hashTree>`n"
$load += PlanClose
WriteJmx "$root\tests\load\load_jpetstore_jornada.jmx" $load

# ---------- STRESS COMPLETO: DemoBlaze ----------
$stress = PlanOpen 'Estresse completo - DemoBlaze carrinho' 'Jornada de API: cadastro, login, catalogo, detalhe, carrinho e limpeza. DemoBlaze devolve HTTP 200 mesmo em erro de negocio, por isso o plano valida o corpo. Carga padrao baixa.' $false
$stress += CommonConfig '${__P(host,api.demoblaze.com)}' -Headers @(
  @{ Name='Content-Type'; Value='application/json' },
  @{ Name='Accept'; Value='application/json' }
)
$stress += ThreadGroupXml -Name 'Estresse jornada API' -Threads '${__P(threads,3)}' -Ramp '${__P(rampup,15)}' -Duration '${__P(duration,45)}' -UseScheduler $true -RunForever $true
$stress += "      <hashTree>`n"
$stress += (CsvDataSet '../../data/demoblaze_usuarios.csv' 'username,password') + "`n"
$stress += (OnceOnlyOpen 'Cadastro e login') + "`n"
$stress += (HttpSampler -Name 'POST Signup' -Path '/signup' -Method 'POST' -Body '{"username":"${username}","password":"${password}"}') + "`n        <hashTree>`n"
$stress += (ResponseAssertion200) + "`n"
$stress += "        </hashTree>`n"
$stress += (SamplerBlock -Name 'POST Login' -Path '/login' -Method 'POST' -Body '{"username":"${username}","password":"${password}"}' -SlaMs '5000' -Extra @(
  (TextAssertion 'Token presente' 'Auth_token'),
  (RegexExtractor 'Extrai token' 'authToken' 'Auth_token:\s*([A-Za-z0-9+/=]+)')
)) + "`n"
$stress += (OnceOnlyClose) + "`n"
$stress += (TransactionOpen 'Catalogo e carrinho') + "`n"
$stress += (SamplerBlock -Name 'GET Entradas' -Path '/entries' -SlaMs '5000' -Extra @((JsonExtractor 'Extrai produto' 'produtoId' '$.Items[0].id'))) + "`n"
$stress += (UniformTimer '300' '200') + "`n"
$stress += (SamplerBlock -Name 'POST Por categoria' -Path '/bycat' -Method 'POST' -Body '{"cat":"phone"}' -SlaMs '5000') + "`n"
$stress += (UniformTimer '300' '200') + "`n"
$stress += (SamplerBlock -Name 'POST Detalhe' -Path '/view' -Method 'POST' -Body '{"id":"${produtoId}"}' -SlaMs '5000') + "`n"
$stress += (UniformTimer '300' '200') + "`n"
$stress += (SamplerBlock -Name 'POST Adicionar carrinho' -Path '/addtocart' -Method 'POST' -Body '{"id":"${__UUID}","cookie":"${authToken}","prod_id":${produtoId},"flag":false}' -SlaMs '5000') + "`n"
$stress += (SamplerBlock -Name 'POST Ver carrinho' -Path '/viewcart' -Method 'POST' -Body '{"cookie":"${authToken}","flag":false}' -SlaMs '5000') + "`n"
$stress += (SamplerBlock -Name 'POST Limpar carrinho' -Path '/deletecart' -Method 'POST' -Body '{"cookie":"${authToken}"}' -SlaMs '5000' -Extra @((TextAssertion 'Carrinho limpo' 'Item deleted'))) + "`n"
$stress += (TransactionClose) + "`n"
$stress += "      </hashTree>`n"
$stress += PlanClose
WriteJmx "$root\tests\stress\stress_demoblaze_carrinho.jmx" $stress

# ---------- SPIKE COMPLETO: QuickPizza ----------
$spike = PlanOpen 'Pico completo - QuickPizza' 'Pico com login, consulta de ingredientes e pedido de pizza. Um grupo segura a carga base e outro dispara o pico. Nao aumente a carga neste ambiente compartilhado.' $false
$spike += CommonConfig '${__P(host,quickpizza.grafana.com)}' -Headers @(
  @{ Name='Content-Type'; Value='application/json' },
  @{ Name='Accept'; Value='application/json' }
)
$spike += ThreadGroupXml -Name 'Carga base autenticada' -Threads '${__P(baseThreads,1)}' -Ramp '1' -Duration '${__P(duration,40)}' -UseScheduler $true -RunForever $true
$spike += "      <hashTree>`n"
$spike += (CsvDataSet '../../data/quickpizza_usuarios.csv' 'username,password') + "`n"
$spike += (OnceOnlyOpen 'Login base') + "`n"
$spike += (SamplerBlock -Name 'POST Login base' -Path '/api/users/token/login' -Method 'POST' -Body '{"username":"${username}","password":"${password}"}' -SlaMs '5000' -Extra @((JsonExtractor 'Extrai token base' 'token' '$.token'))) + "`n"
$spike += (OnceOnlyClose) + "`n"
$spike += (TransactionOpen 'Pedido base') + "`n"
$spike += (SamplerBlock -Name 'GET Tools base' -Path '/api/tools' -SlaMs '5000' -Extra @((HeaderManager 'Auth token base' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (SamplerBlock -Name 'GET Toppings base' -Path '/api/ingredients/topping' -SlaMs '5000' -Extra @((HeaderManager 'Auth token toppings base' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (SamplerBlock -Name 'POST Pizza base' -Path '/api/pizza' -Method 'POST' -Body '{"maxCaloriesPerSlice":1000,"mustBeVegetarian":false,"excludedIngredients":[],"excludedTools":[],"maxNumberOfToppings":5,"minNumberOfToppings":2}' -SlaMs '5000' -Extra @((HeaderManager 'Auth token pizza base' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (TransactionClose) + "`n"
$spike += (UniformTimer '700' '300') + "`n"
$spike += "      </hashTree>`n"
$spike += ThreadGroupXml -Name 'Pico curto autenticado' -Threads '${__P(spikeThreads,4)}' -Ramp '1' -Duration '${__P(spikeDuration,15)}' -Delay '${__P(spikeDelay,15)}' -UseScheduler $true -RunForever $true
$spike += "      <hashTree>`n"
$spike += (CsvDataSet '../../data/quickpizza_usuarios.csv' 'username,password') + "`n"
$spike += (OnceOnlyOpen 'Login pico') + "`n"
$spike += (SamplerBlock -Name 'POST Login pico' -Path '/api/users/token/login' -Method 'POST' -Body '{"username":"${username}","password":"${password}"}' -SlaMs '5000' -Extra @((JsonExtractor 'Extrai token pico' 'token' '$.token'))) + "`n"
$spike += (OnceOnlyClose) + "`n"
$spike += (TransactionOpen 'Pedido pico') + "`n"
$spike += (SamplerBlock -Name 'GET Tools pico' -Path '/api/tools' -SlaMs '5000' -Extra @((HeaderManager 'Auth token pico' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (SamplerBlock -Name 'GET Toppings pico' -Path '/api/ingredients/topping' -SlaMs '5000' -Extra @((HeaderManager 'Auth token toppings pico' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (SamplerBlock -Name 'POST Pizza pico' -Path '/api/pizza' -Method 'POST' -Body '{"maxCaloriesPerSlice":800,"mustBeVegetarian":true,"excludedIngredients":[],"excludedTools":[],"maxNumberOfToppings":4,"minNumberOfToppings":2}' -SlaMs '5000' -Extra @((HeaderManager 'Auth token pizza pico' @(@{ Name='Authorization'; Value='Token ${token}' })))) + "`n"
$spike += (TransactionClose) + "`n"
$spike += "      </hashTree>`n"
$spike += PlanClose
WriteJmx "$root\tests\spike\spike_quickpizza_pedido.jmx" $spike

# ---------- SOAK COMPLETO: Gatling ecomm ----------
$soak = PlanOpen 'Resistencia completa - loja Gatling' 'Soak da jornada da API de demonstracao do Gatling: sessao, catalogo, login, carrinho e checkout. Duracao padrao curta para estudo. Soak real dura horas em ambiente proprio.' $false
$soak += CommonConfig '${__P(host,api-ecomm.gatling.io)}' -Headers @(
  @{ Name='Accept'; Value='application/json' }
)
$soak += ThreadGroupXml -Name 'Soak jornada loja' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,5)}' -Duration '${__P(duration,60)}' -UseScheduler $true -RunForever $true
$soak += "      <hashTree>`n"
$soak += (CsvDataSet '../../data/gatling_usuarios.csv' 'username,password') + "`n"
$soak += (SamplerBlock -Name 'GET Sessao' -Path '/session' -SlaMs '5000' -Extra @((JsonExtractor 'Extrai sessionId' 'sessionId' '$.sessionId'))) + "`n"
$soak += (UniformTimer '400' '200') + "`n"
$soak += (SamplerBlock -Name 'GET Produtos' -Path '/products' -SlaMs '5000' -Extra @((JsonExtractor 'Extrai id produto' 'produtoId' '$.products[1].id'))) + "`n"
$soak += (UniformTimer '400' '200') + "`n"
$soak += (SamplerBlock -Name 'GET Detalhe produto' -Path '/products/${produtoId}' -SlaMs '5000') + "`n"
$soak += (OnceOnlyOpen 'Login uma vez') + "`n"
$soak += (SamplerBlock -Name 'POST Login' -Path '/login' -Method 'POST' -FormArgs @(
  @{ Name='username'; Value='${username}'; Encode=$true },
  @{ Name='password'; Value='${password}'; Encode=$true }
) -SlaMs '5000' -Extra @((JsonExtractor 'Extrai accessToken' 'accessToken' '$.accessToken'))) + "`n"
$soak += (OnceOnlyClose) + "`n"
$soak += (TransactionOpen 'Carrinho e checkout') + "`n"
$soak += (SamplerBlock -Name 'POST Carrinho' -Path '/cart' -Method 'POST' -Body '{"sessionId":"${sessionId}","cart":[{"id":${produtoId},"quantity":1}]}' -SlaMs '5000' -Extra @(
  (HeaderManager 'Auth carrinho' @(
    @{ Name='Authorization'; Value='${accessToken}' },
    @{ Name='Content-Type'; Value='application/json' }
  ))
)) + "`n"
$soak += (SamplerBlock -Name 'POST Checkout' -Path '/checkout' -Method 'POST' -Body '{"sessionId":"${sessionId}","cart":[{"id":${produtoId},"quantity":1}]}' -SlaMs '5000' -Extra @(
  (HeaderManager 'Auth checkout' @(
    @{ Name='Authorization'; Value='${accessToken}' },
    @{ Name='Content-Type'; Value='application/json' }
  ))
)) + "`n"
$soak += (TransactionClose) + "`n"
$soak += (UniformTimer '800' '400') + "`n"
$soak += "      </hashTree>`n"
$soak += PlanClose
WriteJmx "$root\tests\soak\soak_gatling_jornada.jmx" $soak

# ---------- BREAKPOINT COMPLETO: Restful Booker ----------
$bp = PlanOpen 'Breakpoint completo - Restful Booker' 'Degraus de capacidade com autenticacao, consulta, criacao e atualizacao de reserva. Accept JSON e obrigatorio. Carga baixa neste playground publico.' $true
$bp += CommonConfig '${__P(host,restful-booker.herokuapp.com)}' -Headers @(
  @{ Name='Accept'; Value='application/json' },
  @{ Name='Content-Type'; Value='application/json' }
)
$steps = @(
  @{ Name='Degrau 1'; Threads='${__P(step1,1)}' },
  @{ Name='Degrau 2'; Threads='${__P(step2,2)}' },
  @{ Name='Degrau 3'; Threads='${__P(step3,3)}' }
)
foreach ($s in $steps) {
  $bp += ThreadGroupXml -Name $s.Name -Threads $s.Threads -Ramp '${__P(rampup,5)}' -Duration '${__P(stepDuration,20)}' -UseScheduler $true -RunForever $true
  $bp += "      <hashTree>`n"
  $bp += (OnceOnlyOpen "Auth $($s.Name)") + "`n"
  $bp += (SamplerBlock -Name "POST Auth $($s.Name)" -Path '/auth' -Method 'POST' -Body '{"username":"admin","password":"password123"}' -SlaMs '8000' -Extra @((JsonExtractor 'Extrai token' 'token' '$.token'))) + "`n"
  $bp += (OnceOnlyClose) + "`n"
  $bp += (TransactionOpen "Jornada $($s.Name)") + "`n"
  $bp += (SamplerBlock -Name "GET Lista $($s.Name)" -Path '/booking' -SlaMs '8000' -Extra @((JsonExtractor 'Extrai bookingid' 'bookingId' '$[0].bookingid'))) + "`n"
  $bp += (UniformTimer '300' '200') + "`n"
  $bp += (SamplerBlock -Name "GET Reserva $($s.Name)" -Path '/booking/${bookingId}' -SlaMs '8000') + "`n"
  $bp += (SamplerBlock -Name "POST Criar reserva $($s.Name)" -Path '/booking' -Method 'POST' -Body '{"firstname":"Labs","lastname":"Aluno","totalprice":120,"depositpaid":true,"bookingdates":{"checkin":"2026-12-01","checkout":"2026-12-05"},"additionalneeds":"Breakfast"}' -SlaMs '8000' -Extra @((JsonExtractor 'Extrai nova reserva' 'newBookingId' '$.bookingid'))) + "`n"
  $bp += (HeaderManager "Cookie token $($s.Name)" @(@{ Name='Cookie'; Value='token=${token}' })) + "`n"
  $bp += (SamplerBlock -Name "PUT Atualizar reserva $($s.Name)" -Path '/booking/${newBookingId}' -Method 'PUT' -Body '{"firstname":"Labs","lastname":"Atualizado","totalprice":150,"depositpaid":true,"bookingdates":{"checkin":"2026-12-01","checkout":"2026-12-06"},"additionalneeds":"Lunch"}' -SlaMs '8000') + "`n"
  $bp += (TransactionClose) + "`n"
  $bp += "      </hashTree>`n"
}
$bp += PlanClose
WriteJmx "$root\tests\breakpoint\breakpoint_restful_booker_jornada.jmx" $bp

Write-Host 'JMX tests generation complete'
