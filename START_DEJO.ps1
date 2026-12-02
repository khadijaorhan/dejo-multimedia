$ErrorActionPreference = "Stop"

$ProjectRoot = $PSScriptRoot

$BackendPath = Join-Path $ProjectRoot "backend"
$FrontendPath = Join-Path $ProjectRoot "frontend"

$PythonPath = Join-Path $BackendPath ".venv\Scripts\python.exe"
$SecretPath = Join-Path $BackendPath ".dejo-secret-key"
$PackagePath = Join-Path $FrontendPath "package.json"

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "          STARTING DEJO" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path $PythonPath)) {
    Write-Host "ERROR: Backend Python environment not found." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $SecretPath)) {
    Write-Host "ERROR: Dejo Secret Key file not found." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path $PackagePath)) {
    Write-Host "ERROR: Frontend package.json not found." -ForegroundColor Red
    exit 1
}

$SecretKey = (Get-Content $SecretPath -Raw).Trim()

if ($SecretKey.Length -lt 32) {
    Write-Host "ERROR: Secret Key is too short." -ForegroundColor Red
    exit 1
}

$BackendCommand = @"
Set-Location -LiteralPath '$BackendPath'
`$env:DEJO_SECRET_KEY = (Get-Content -LiteralPath '.\.dejo-secret-key' -Raw).Trim()
& '.\.venv\Scripts\python.exe' -m uvicorn main:app --reload
"@

$FrontendCommand = @"
Set-Location -LiteralPath '$FrontendPath'
npm run dev
"@

Write-Host "Starting Backend..." -ForegroundColor Green

Start-Process powershell.exe -ArgumentList @(
    "-NoExit",
    "-Command",
    $BackendCommand
)

Start-Sleep -Seconds 2

Write-Host "Starting Frontend..." -ForegroundColor Green

Start-Process powershell.exe -ArgumentList @(
    "-NoExit",
    "-Command",
    $FrontendCommand
)

Write-Host ""
Write-Host "Dejo startup commands launched." -ForegroundColor Green
Write-Host "Check both terminal windows for errors." -ForegroundColor Yellow
Write-Host ""
Write-Host "Frontend: http://localhost:5173"
Write-Host "Backend:  http://127.0.0.1:8000/docs"
Write-Host ""
