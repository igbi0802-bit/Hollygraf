# Hollygraf — запуск додатку на комп'ютері (для перегляду в Expo Go на телефоні)
Set-Location $PSScriptRoot\..

Write-Host ""
Write-Host "=== Hollygraf ===" -ForegroundColor Red
Write-Host "Після запуску з'явиться QR-код. Відскануйте його в додатку Expo Go на телефоні." -ForegroundColor Gray
Write-Host "Телефон і комп'ютер мають бути в одній Wi-Fi мережі." -ForegroundColor Gray
Write-Host ""

if (-not (Test-Path "node_modules")) {
  Write-Host "Встановлюю залежності (перший раз може зайняти хвилину)..." -ForegroundColor Yellow
  npm install
}

npx expo start --tunnel