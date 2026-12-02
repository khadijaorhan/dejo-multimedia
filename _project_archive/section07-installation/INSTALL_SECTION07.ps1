# Run from the extracted package folder. Copy complete files into Dejo Project.
param([string]$ProjectPath = 'C:\Users\asus\Desktop\Dejo Project')
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$paths = @(
  'backend/main.py',
  'backend/api/quantization.py',
  'backend/sections/session07_quantization.py',
  'backend/tests/test_session07_quantization.py',
  'frontend/src/tools/section07.ts',
  'frontend/src/tools/registry.ts',
  'frontend/src/services/quantizationApi.ts',
  'frontend/src/data/pipelineOperations.ts',
  'frontend/src/pages/Editor.tsx'
)
foreach ($relative in $paths) {
  $destination = Join-Path $ProjectPath $relative
  $source = Join-Path $root $relative
  $folder = Split-Path $destination -Parent
  New-Item -ItemType Directory -Path $folder -Force | Out-Null
  if (Test-Path $destination) { Copy-Item $destination "$destination.section07-backup" -Force }
  Copy-Item $source $destination -Force
  Write-Host "Installed: $relative"
}
Write-Host 'Section 07 files installed. Start backend and frontend, then test both interfaces.'
