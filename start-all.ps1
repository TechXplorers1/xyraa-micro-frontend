# start-all.ps1 — Launch all XYRAA micro-frontend remotes + shell
# Run from: c:\Techxplorers\xyraa-app\xyraa-micro-frontend

Write-Host ""
Write-Host "╔══════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║         XYRAA MICRO-FRONTEND — STARTING ALL         ║" -ForegroundColor Cyan
Write-Host "╚══════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Shell      → http://localhost:4200" -ForegroundColor Green
Write-Host "  Marketing  → http://localhost:4201" -ForegroundColor Gray
Write-Host "  Shop       → http://localhost:4202" -ForegroundColor Gray
Write-Host "  Auth       → http://localhost:4203" -ForegroundColor Gray
Write-Host "  Account    → http://localhost:4204" -ForegroundColor Gray
Write-Host "  Cart       → http://localhost:4205" -ForegroundColor Gray
Write-Host "  Checkout   → http://localhost:4206" -ForegroundColor Gray
Write-Host "  Journal    → http://localhost:4207" -ForegroundColor Gray
Write-Host "  Quote      → http://localhost:4208" -ForegroundColor Gray
Write-Host "  Admin      → http://localhost:4209" -ForegroundColor DarkYellow
Write-Host "  Admin Shop → http://localhost:4210" -ForegroundColor DarkYellow
Write-Host "  Admin Sales→ http://localhost:4211" -ForegroundColor DarkYellow
Write-Host "  Admin CMS  → http://localhost:4212" -ForegroundColor DarkYellow
Write-Host "  Analytics  → http://localhost:4213" -ForegroundColor DarkYellow
Write-Host "  Users      → http://localhost:4214" -ForegroundColor DarkYellow
Write-Host "  CRM        → http://localhost:4215" -ForegroundColor DarkYellow
Write-Host ""
Write-Host "  Demo login: admin@xyraa.ng (admin) / customer@xyraa.ng (customer)" -ForegroundColor Magenta
Write-Host ""

$env:NODE_OPTIONS = "--max_old_space_size=4096"

npx concurrently --kill-others-on-fail `
  --names "marketing,shop,auth,account,cart,checkout,journal,quote,admin,admin-shop,admin-sales,admin-cms,admin-analytics,admin-users,admin-crm,shell" `
  --prefix-colors "blue,cyan,yellow,green,magenta,red,white,gray,darkBlue,darkCyan,darkYellow,darkGreen,darkMagenta,darkRed,darkGray,brightGreen" `
  "npx ng serve marketing --port 4201 --force-esbuild" `
  "npx ng serve shop --port 4202 --force-esbuild" `
  "npx ng serve auth --port 4203 --force-esbuild" `
  "npx ng serve account --port 4204 --force-esbuild" `
  "npx ng serve cart --port 4205 --force-esbuild" `
  "npx ng serve checkout --port 4206 --force-esbuild" `
  "npx ng serve journal --port 4207 --force-esbuild" `
  "npx ng serve quote --port 4208 --force-esbuild" `
  "npx ng serve admin --port 4209 --force-esbuild" `
  "npx ng serve admin-shop --port 4210 --force-esbuild" `
  "npx ng serve admin-sales --port 4211 --force-esbuild" `
  "npx ng serve admin-cms --port 4212 --force-esbuild" `
  "npx ng serve admin-analytics --port 4213 --force-esbuild" `
  "npx ng serve admin-users --port 4214 --force-esbuild" `
  "npx ng serve admin-crm --port 4215 --force-esbuild" `
  "npx ng serve shell --port 4200 --force-esbuild"
