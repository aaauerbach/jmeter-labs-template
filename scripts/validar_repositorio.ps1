$ErrorActionPreference = 'Stop'

$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$errorsFound = @()

$jmxFiles = Get-ChildItem -Path $root -Recurse -Filter '*.jmx' -File
foreach ($jmx in $jmxFiles) {
  try {
    [xml]$plan = Get-Content -LiteralPath $jmx.FullName -Raw
  } catch {
    $relative = $jmx.FullName.Substring($root.Length).TrimStart('\')
    $errorsFound += "${relative}: XML/JMX invalido"
  }
}

$csvPattern = '../../data/([^<"&]+\.csv)'
foreach ($jmx in $jmxFiles) {
  $text = Get-Content -LiteralPath $jmx.FullName -Raw
  foreach ($match in [regex]::Matches($text, $csvPattern)) {
    $csvName = $match.Groups[1].Value
    $csvPath = Join-Path $root "data\$csvName"
    if (-not (Test-Path -LiteralPath $csvPath -PathType Leaf)) {
      $relative = $jmx.FullName.Substring($root.Length).TrimStart('\')
      $errorsFound += "${relative}: CSV nao encontrado em data/${csvName}"
    }
  }
}

$fixedPathPattern = '(?i)[A-Z]:\\Users\\[^\\]+\\'
$filesToScan = Get-ChildItem -Path $root -Recurse -File |
  Where-Object {
    $_.FullName -notmatch '\\\.git\\' -and
    $_.FullName -notmatch '\\(node_modules|reports|results)\\' -and
    $_.Extension -in @('.ps1','.cmd','.md','.jmx','.yml','.yaml','.properties','.json','.mjs')
  }

foreach ($file in $filesToScan) {
  try {
    $text = Get-Content -LiteralPath $file.FullName -Raw
  } catch {
    continue
  }
  if ($text -match $fixedPathPattern) {
    $relative = $file.FullName.Substring($root.Length).TrimStart('\')
    $errorsFound += "${relative}: caminho local fixo encontrado"
  }
}

$trackedFiles = git -C $root ls-files
foreach ($trackedFile in $trackedFiles) {
  if ($trackedFile -match '\.(jtl|log|crt)$|(^|/)(relatorio-html|reports|results)/.*[^.]?$') {
    if ($trackedFile -match '\.gitkeep$') {
      continue
    }
    $errorsFound += "${trackedFile}: artefato local nao deve ser versionado"
  }
}

if ($errorsFound.Count -gt 0) {
  Write-Host 'Validacao falhou:' -ForegroundColor Red
  $errorsFound | ForEach-Object { Write-Host " - $_" -ForegroundColor Red }
  exit 1
}

Write-Host "Validacao concluida: $($jmxFiles.Count) planos JMX e referencias CSV estao consistentes."
