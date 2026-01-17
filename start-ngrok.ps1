# Start ngrok tunnel for PHP server on port 8000
Write-Host "Starting ngrok tunnel to http://localhost:8000..." -ForegroundColor Green
ngrok http 8000
