# TalentBridge AI - One-Command Windows PowerShell Deployer

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "      TalentBridge AI Deployment Engine      " -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan

# 1. Check if Docker is running
Write-Host "[1/3] Checking Docker daemon status..." -ForegroundColor Yellow
$dockerCheck = Get-Process docker -ErrorAction SilentlyContinue

if ($null -eq $dockerCheck) {
    Write-Host "[WARNING] Docker Desktop process was not detected in active processes." -ForegroundColor Red
    Write-Host "Please start Docker Desktop and run this script again." -ForegroundColor Red
    Exit 1
}
Write-Host "Docker daemon is active." -ForegroundColor Green

# 2. Spin down any existing containers
Write-Host "[2/3] Cleaning up old cluster assets..." -ForegroundColor Yellow
docker compose down -v

# 3. Build and launch new containers
Write-Host "[3/3] Orchestrating and building the microservices..." -ForegroundColor Yellow
docker compose up -d --build

# 4. Success summary
Write-Host "`n=============================================" -ForegroundColor Green
Write-Host "    TalentBridge AI deployed successfully    " -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host "You can access the platform services here:"
Write-Host "  - React Web Interface   : http://localhost" -ForegroundColor Cyan
Write-Host "  - Core Backend REST API: http://localhost/api/v1" -ForegroundColor Cyan
Write-Host "  - AI Services Swagger  : http://localhost:8000/docs" -ForegroundColor Cyan
Write-Host "  - MinIO Storage Console: http://localhost:9001" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Green
