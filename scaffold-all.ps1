# scaffold-all.ps1 — Scaffold all XYRAA Micro-Frontend project directories

$base = "c:\Techxplorers\xyraa-app\xyraa-micro-frontend"

$apps = @(
  @{ name="shell";           port=4200 },
  @{ name="marketing";       port=4201 },
  @{ name="shop";            port=4202 },
  @{ name="auth";            port=4203 },
  @{ name="account";         port=4204 },
  @{ name="cart";            port=4205 },
  @{ name="checkout";        port=4206 },
  @{ name="journal";         port=4207 },
  @{ name="quote";           port=4208 },
  @{ name="admin";           port=4209 },
  @{ name="admin-shop";      port=4210 },
  @{ name="admin-sales";     port=4211 },
  @{ name="admin-cms";       port=4212 },
  @{ name="admin-analytics"; port=4213 },
  @{ name="admin-users";     port=4214 },
  @{ name="admin-crm";       port=4215 }
)

foreach ($app in $apps) {
  $n = $app.name
  $p = $app.port
  $dir = "$base\projects\$n\src\app"
  New-Item -ItemType Directory -Force -Path "$base\projects\$n\src\app" | Out-Null
  New-Item -ItemType Directory -Force -Path "$base\projects\$n\public" | Out-Null
  Write-Host "Created: projects/$n" -ForegroundColor Green
}

# Create shared-ui library structure
$libDirs = @(
  "projects\shared-ui\src\lib\services",
  "projects\shared-ui\src\lib\models",
  "projects\shared-ui\src\lib\components\button",
  "projects\shared-ui\src\lib\components\input",
  "projects\shared-ui\src\lib\components\badge",
  "projects\shared-ui\src\lib\components\card",
  "projects\shared-ui\src\lib\components\dialog",
  "projects\shared-ui\src\lib\components\skeleton",
  "projects\shared-ui\src\lib\components\spinner",
  "projects\shared-ui\src\lib\components\star-rating",
  "projects\shared-ui\src\lib\utils"
)

foreach ($d in $libDirs) {
  New-Item -ItemType Directory -Force -Path "$base\$d" | Out-Null
}
Write-Host "Created: projects/shared-ui" -ForegroundColor Green

# Create additional feature dirs
$featureDirs = @(
  "projects\shell\src\app\layout\header",
  "projects\shell\src\app\layout\footer",
  "projects\shell\src\app\core",
  "projects\marketing\src\app\home",
  "projects\marketing\src\app\about",
  "projects\marketing\src\app\contact",
  "projects\marketing\src\app\partner",
  "projects\marketing\src\app\components",
  "projects\shop\src\app\shop",
  "projects\shop\src\app\product-detail",
  "projects\auth\src\app\login",
  "projects\auth\src\app\register",
  "projects\auth\src\app\auth-shell",
  "projects\account\src\app\layout",
  "projects\account\src\app\profile",
  "projects\account\src\app\orders",
  "projects\account\src\app\wishlist",
  "projects\account\src\app\quotes",
  "projects\account\src\app\settings",
  "projects\cart\src\app\cart",
  "projects\checkout\src\app\checkout",
  "projects\checkout\src\app\order-confirmed",
  "projects\journal\src\app\journal-list",
  "projects\journal\src\app\journal-detail",
  "projects\quote\src\app\quote-form",
  "projects\admin\src\app\layout",
  "projects\admin\src\app\dashboard",
  "projects\admin-shop\src\app\products",
  "projects\admin-shop\src\app\categories",
  "projects\admin-shop\src\app\reviews",
  "projects\admin-sales\src\app\orders",
  "projects\admin-sales\src\app\payments",
  "projects\admin-sales\src\app\promotions",
  "projects\admin-sales\src\app\wholesale",
  "projects\admin-cms\src\app\blog",
  "projects\admin-cms\src\app\pages",
  "projects\admin-analytics\src\app\analytics",
  "projects\admin-analytics\src\app\reports",
  "projects\admin-users\src\app\users",
  "projects\admin-users\src\app\roles",
  "projects\admin-users\src\app\settings",
  "projects\admin-crm\src\app\customers",
  "projects\admin-crm\src\app\distributors",
  "projects\admin-crm\src\app\quote-requests",
  "projects\admin-crm\src\app\contact-inquiries"
)

foreach ($d in $featureDirs) {
  New-Item -ItemType Directory -Force -Path "$base\$d" | Out-Null
}

Write-Host ""
Write-Host "Scaffold complete!" -ForegroundColor Cyan
Write-Host "All project directories created." -ForegroundColor Green
