@echo off
setlocal EnableExtensions

if "%~2"=="" (
  echo Uso: scripts\executar.cmd ^<pasta-do-plano^> ^<arquivo.jmx^> [propriedades extras]
  echo Exemplo: scripts\executar.cmd tests\smoke smoke_blazedemo_compra.jmx
  echo Exemplo: scripts\executar.cmd examples\load load_jpetstore.jmx -Jthreads=2 -Jduration=40
  exit /b 1
)

set "ROOT=%~dp0.."
set "PLAN_DIR=%~1"
set "PLAN_FILE=%~2"
set "JMETER_HOME=C:\jmeter"
if not "%JMETER_HOME_OVERRIDE%"=="" set "JMETER_HOME=%JMETER_HOME_OVERRIDE%"

if not exist "%ROOT%\%PLAN_DIR%\%PLAN_FILE%" (
  echo Plano nao encontrado: %ROOT%\%PLAN_DIR%\%PLAN_FILE%
  exit /b 1
)

if not exist "%JMETER_HOME%\bin\jmeter.bat" (
  echo JMeter nao encontrado em %JMETER_HOME%\bin\jmeter.bat
  echo Ajuste JMETER_HOME_OVERRIDE se a instalacao estiver em outra pasta.
  exit /b 1
)

for /f %%I in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "STAMP=%%I"
set "BASE=%~n2"
set "OUT_DIR=%ROOT%\results\%BASE%-%STAMP%"
set "REPORT_DIR=%ROOT%\reports\%BASE%-%STAMP%"

mkdir "%OUT_DIR%" >nul 2>&1
mkdir "%REPORT_DIR%" >nul 2>&1

echo Executando %PLAN_DIR%\%PLAN_FILE%
echo Resultado: %OUT_DIR%\resultado.jtl
echo Relatorio: %REPORT_DIR%

pushd "%ROOT%\%PLAN_DIR%"
"%JMETER_HOME%\bin\jmeter.bat" -n -t "%PLAN_FILE%" -q "%ROOT%\config\laboratorio.properties" -l "%OUT_DIR%\resultado.jtl" -j "%OUT_DIR%\jmeter.log" -e -o "%REPORT_DIR%" %3 %4 %5 %6 %7 %8 %9
set "RC=%ERRORLEVEL%"
popd

if not "%RC%"=="0" (
  echo JMeter terminou com codigo %RC%. Veja %OUT_DIR%\jmeter.log
  exit /b %RC%
)

echo Concluido. Abra %REPORT_DIR%\index.html
exit /b 0
