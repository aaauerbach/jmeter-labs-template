# Gera os planos JMX didaticos em examples/. Uso interno do template.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path

function Esc([string]$s) {
  if ($null -eq $s) { return '' }
  return ($s -replace '&','&amp;' -replace '<','&lt;' -replace '>','&gt;' -replace '"','&quot;')
}

function SaveConfig {
@'
          <objProp>
            <name>saveConfig</name>
            <value class="SampleSaveConfiguration">
              <time>true</time>
              <latency>true</latency>
              <timestamp>true</timestamp>
              <success>true</success>
              <label>true</label>
              <code>true</code>
              <message>true</message>
              <threadName>true</threadName>
              <dataType>true</dataType>
              <encoding>false</encoding>
              <assertions>true</assertions>
              <subresults>true</subresults>
              <responseData>false</responseData>
              <samplerData>false</samplerData>
              <xml>false</xml>
              <fieldNames>true</fieldNames>
              <responseHeaders>false</responseHeaders>
              <requestHeaders>false</requestHeaders>
              <responseDataOnError>false</responseDataOnError>
              <saveAssertionResultsFailureMessage>true</saveAssertionResultsFailureMessage>
              <assertionsResultsToSave>0</assertionsResultsToSave>
              <bytes>true</bytes>
              <sentBytes>true</sentBytes>
              <url>true</url>
              <threadCounts>true</threadCounts>
              <idleTime>true</idleTime>
              <connectTime>true</connectTime>
            </value>
          </objProp>
'@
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
          <stringProp name="RegexExtractor.template">`$1`</stringProp>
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

function WriteJmx([string]$Path, [string]$Content) {
  $dir = Split-Path $Path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [System.IO.File]::WriteAllText($Path, $Content, [System.Text.UTF8Encoding]::new($false))
  Write-Host "Wrote $Path"
}

# ---------- SMOKE: BlazeDemo ----------
$smoke = PlanOpen 'Smoke - BlazeDemo' 'Smoke test didatico contra BlazeDemo, site de exemplo da BlazeMeter para JMeter. Carga minima para validar script, rede e assercoes. Nao aumente a carga neste site compartilhado.' $false
$smoke += CommonConfig '${__P(host,blazedemo.com)}'
$smoke += ThreadGroupXml -Name 'Smoke 1 usuario' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,1)}' -Loops '${__P(loops,1)}'
$smoke += "      <hashTree>`n"
$smoke += (CsvDataSet '../../data/blazedemo_rotas.csv' 'fromPort,toPort') + "`n"
$smoke += (HttpSampler -Name 'GET Home BlazeDemo' -Path '/') + "`n        <hashTree>`n"
$smoke += (ResponseAssertion200) + "`n"
$smoke += "        </hashTree>`n"
$smoke += (UniformTimer '300' '200') + "`n"
$smoke += (HttpSampler -Name 'POST Buscar voos' -Path '/reserve.php' -Method 'POST' -FormArgs @(
  @{ Name='fromPort'; Value='${fromPort}'; Encode=$true },
  @{ Name='toPort'; Value='${toPort}'; Encode=$true }
)) + "`n        <hashTree>`n"
$smoke += (ResponseAssertion200) + "`n"
$smoke += "        </hashTree>`n"
$smoke += "      </hashTree>`n"
$smoke += PlanClose
WriteJmx "$root\examples\smoke\smoke_blazedemo.jmx" $smoke

# ---------- LOAD: JPetStore ----------
$load = PlanOpen 'Carga media - JPetStore' 'Teste de carga media didatico no JPetStore (OctoPerf). Simula navegacao de catalogo com think time. Mantenha poucos usuarios: o ambiente e compartilhado.' $false
$load += CommonConfig '${__P(host,petstore.octoperf.com)}'
$load += ThreadGroupXml -Name 'Carga media catalogo' -Threads '${__P(threads,2)}' -Ramp '${__P(rampup,10)}' -Duration '${__P(duration,40)}' -UseScheduler $true -RunForever $true
$load += "      <hashTree>`n"
$load += (CsvDataSet '../../data/jpetstore_categorias.csv' 'categoryId') + "`n"
$load += (HttpSampler -Name 'GET Home JPetStore' -Path '/') + "`n        <hashTree>`n"
$load += (ResponseAssertion200) + "`n"
$load += "        </hashTree>`n"
$load += (UniformTimer '800' '700') + "`n"
$load += (HttpSampler -Name 'GET Catalogo' -Path '/catalog') + "`n        <hashTree>`n"
$load += (ResponseAssertion200) + "`n"
$load += "        </hashTree>`n"
$load += (UniformTimer '800' '700') + "`n"
$load += (HttpSampler -Name 'GET Categoria' -Path '/catalog/viewCategory?categoryId=${categoryId}') + "`n        <hashTree>`n"
$load += (ResponseAssertion200) + "`n"
$load += "        </hashTree>`n"
$load += "      </hashTree>`n"
$load += PlanClose
WriteJmx "$root\examples\load\load_jpetstore.jmx" $load

# ---------- STRESS: DemoBlaze ----------
$stress = PlanOpen 'Estresse - DemoBlaze' 'Teste de estresse didatico na API publica do DemoBlaze. A carga padrao e baixa de proposito. Use valores maiores somente em ambiente proprio.' $false
$stress += CommonConfig '${__P(host,api.demoblaze.com)}' -Headers @(
  @{ Name='Content-Type'; Value='application/json' },
  @{ Name='Accept'; Value='application/json' }
)
$stress += ThreadGroupXml -Name 'Estresse API catalogo' -Threads '${__P(threads,3)}' -Ramp '${__P(rampup,15)}' -Duration '${__P(duration,45)}' -UseScheduler $true -RunForever $true
$stress += "      <hashTree>`n"
$stress += (HttpSampler -Name 'GET Entradas catalogo' -Path '/entries') + "`n        <hashTree>`n"
$stress += (ResponseAssertion200) + "`n"
$stress += (JsonExtractor 'Extrai primeiro id' 'produtoId' '$.Items[0].id') + "`n"
$stress += "        </hashTree>`n"
$stress += (UniformTimer '400' '300') + "`n"
$stress += (HttpSampler -Name 'POST Produto por categoria' -Path '/bycat' -Method 'POST' -Body '{"cat":"phone"}') + "`n        <hashTree>`n"
$stress += (ResponseAssertion200) + "`n"
$stress += "        </hashTree>`n"
$stress += (UniformTimer '400' '300') + "`n"
$stress += (HttpSampler -Name 'POST Detalhe do produto' -Path '/view' -Method 'POST' -Body '{"id":"${produtoId}"}') + "`n        <hashTree>`n"
$stress += (ResponseAssertion200) + "`n"
$stress += "        </hashTree>`n"
$stress += "      </hashTree>`n"
$stress += PlanClose
WriteJmx "$root\examples\stress\stress_demoblaze.jmx" $stress

# ---------- SPIKE: QuickPizza ----------
$spike = PlanOpen 'Pico - QuickPizza' 'Spike test didatico na QuickPizza da Grafana. Um grupo mantem carga baixa e outro dispara um pico curto. Ambiente compartilhado: nao aumente o pico.' $false
$spike += CommonConfig '${__P(host,quickpizza.grafana.com)}' -Headers @(
  @{ Name='Content-Type'; Value='application/json' },
  @{ Name='Accept'; Value='application/json' }
)
# baseline
$spike += ThreadGroupXml -Name 'Carga base' -Threads '${__P(baseThreads,1)}' -Ramp '1' -Duration '${__P(duration,40)}' -UseScheduler $true -RunForever $true
$spike += "      <hashTree>`n"
$spike += (HttpSampler -Name 'POST Login base' -Path '/api/users/token/login' -Method 'POST' -Body '{"username":"default","password":"1234"}') + "`n        <hashTree>`n"
$spike += (ResponseAssertion200) + "`n"
$spike += (JsonExtractor 'Extrai token base' 'token' '$.token') + "`n"
$spike += "        </hashTree>`n"
$spike += (HeaderManager 'Auth token base' @(@{ Name='Authorization'; Value='Token ${token}' })) + "`n"
$spike += (HttpSampler -Name 'POST Pizza base' -Path '/api/pizza' -Method 'POST' -Body '{"maxCaloriesPerSlice":1000,"mustBeVegetarian":false,"excludedIngredients":[],"excludedTools":[],"maxNumberOfToppings":5,"minNumberOfToppings":2}') + "`n        <hashTree>`n"
$spike += (ResponseAssertion200) + "`n"
$spike += "        </hashTree>`n"
$spike += (UniformTimer '700' '300') + "`n"
$spike += "      </hashTree>`n"
# spike group
$spike += ThreadGroupXml -Name 'Pico curto' -Threads '${__P(spikeThreads,4)}' -Ramp '1' -Duration '${__P(spikeDuration,15)}' -Delay '${__P(spikeDelay,15)}' -UseScheduler $true -RunForever $true
$spike += "      <hashTree>`n"
$spike += (HttpSampler -Name 'POST Login pico' -Path '/api/users/token/login' -Method 'POST' -Body '{"username":"default","password":"1234"}') + "`n        <hashTree>`n"
$spike += (ResponseAssertion200) + "`n"
$spike += (JsonExtractor 'Extrai token pico' 'token' '$.token') + "`n"
$spike += "        </hashTree>`n"
$spike += (HeaderManager 'Auth token pico' @(@{ Name='Authorization'; Value='Token ${token}' })) + "`n"
$spike += (HttpSampler -Name 'POST Pizza pico' -Path '/api/pizza' -Method 'POST' -Body '{"maxCaloriesPerSlice":800,"mustBeVegetarian":true,"excludedIngredients":[],"excludedTools":[],"maxNumberOfToppings":4,"minNumberOfToppings":2}') + "`n        <hashTree>`n"
$spike += (ResponseAssertion200) + "`n"
$spike += "        </hashTree>`n"
$spike += "      </hashTree>`n"
$spike += PlanClose
WriteJmx "$root\examples\spike\spike_quickpizza.jmx" $spike

# ---------- SOAK: Gatling ecomm API ----------
$soak = PlanOpen 'Resistencia - Gatling ecomm' 'Soak test didatico na API de demonstracao do Gatling (api-ecomm.gatling.io). Duracao padrao curta para estudo. Soak real dura horas e deve rodar em ambiente proprio.' $false
$soak += CommonConfig '${__P(host,api-ecomm.gatling.io)}' -Headers @(
  @{ Name='Accept'; Value='application/json' }
)
$soak += ThreadGroupXml -Name 'Soak leitura catalogo' -Threads '${__P(threads,1)}' -Ramp '${__P(rampup,5)}' -Duration '${__P(duration,60)}' -UseScheduler $true -RunForever $true
$soak += "      <hashTree>`n"
$soak += (HttpSampler -Name 'GET Sessao' -Path '/session') + "`n        <hashTree>`n"
$soak += (ResponseAssertion200) + "`n"
$soak += "        </hashTree>`n"
$soak += (UniformTimer '1000' '500') + "`n"
$soak += (HttpSampler -Name 'GET Produtos' -Path '/products') + "`n        <hashTree>`n"
$soak += (ResponseAssertion200) + "`n"
$soak += (JsonExtractor 'Extrai id produto' 'produtoId' '$.products[0].id') + "`n"
$soak += "        </hashTree>`n"
$soak += (UniformTimer '1000' '500') + "`n"
$soak += "      </hashTree>`n"
$soak += PlanClose
WriteJmx "$root\examples\soak\soak_gatling_ecomm.jmx" $soak

# ---------- BREAKPOINT: Restful Booker ----------
$bp = PlanOpen 'Breakpoint - Restful Booker' 'Capacity/breakpoint didatico na API Restful Booker. Os grupos sobem em degraus. O objetivo e observar degradacao, sempre com carga baixa neste ambiente publico.' $true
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
  $bp += (HttpSampler -Name "GET Lista reservas $($s.Name)" -Path '/booking') + "`n        <hashTree>`n"
  $bp += (ResponseAssertion200) + "`n"
  $bp += (JsonExtractor 'Extrai bookingid' 'bookingId' '$[0].bookingid') + "`n"
  $bp += "        </hashTree>`n"
  $bp += (UniformTimer '300' '200') + "`n"
  $bp += (HttpSampler -Name "GET Reserva $($s.Name)" -Path '/booking/${bookingId}') + "`n        <hashTree>`n"
  $bp += (ResponseAssertion200) + "`n"
  $bp += "        </hashTree>`n"
  $bp += "      </hashTree>`n"
}
$bp += PlanClose
WriteJmx "$root\examples\breakpoint\breakpoint_restful_booker.jmx" $bp

Write-Host 'JMX generation complete'
