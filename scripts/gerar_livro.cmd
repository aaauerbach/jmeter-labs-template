@echo off
setlocal EnableExtensions

set "ROOT=%~dp0.."
set "LIVRO=%ROOT%\scripts\livro"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js nao encontrado. Instale o Node.js 20 ou mais novo.
  exit /b 1
)

pushd "%LIVRO%"
if not exist node_modules (
  echo Instalando dependencias do gerador...
  call npm install --no-fund --no-audit
  if errorlevel 1 (
    popd
    exit /b 1
  )
)

node gerar_livro.mjs
set "RC=%ERRORLEVEL%"
popd
exit /b %RC%
