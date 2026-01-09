# Script para lanzar Backend y Frontend simultáneamente en Windows

Write-Host "🚀 Iniciando entorno de desarrollo..." -ForegroundColor Cyan

# Lanzar Backend en una nueva ventana
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '▶️ Iniciando Backend FastAPI...'; .\venv\Scripts\python.exe -m uvicorn app.main:app --reload"

# Lanzar Frontend en una nueva ventana
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Write-Host '▶️ Iniciando Frontend Next.js...'; cd frontend; npm run dev"

Write-Host "✅ ¡Procesos lanzados en ventanas independientes!" -ForegroundColor Green
