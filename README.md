# XYRAA Micro-Frontend

> Angular 22 micro-frontend workspace — exact replica of `xyraa-premium-reimagined`

## Architecture

| Project | Port | Type | Description |
|---|---|---|---|
| **shell** | 4200 | Host MFE | App shell with header, footer, router |
| **marketing** | 4201 | Remote | Home, About, Contact, Partner pages |
| **shop** | 4202 | Remote | Product catalogue and product detail |
| **auth** | 4203 | Remote | Login and registration |
| **account** | 4204 | Remote | My account — orders, wishlist, profile |
| **cart** | 4205 | Remote | Shopping cart |
| **checkout** | 4206 | Remote | Checkout flow + order confirmation |
| **journal** | 4207 | Remote | Blog/journal list and article detail |
| **quote** | 4208 | Remote | Wholesale quote request form |
| **admin** | 4209 | Remote | Admin shell with dashboard |
| **admin-shop** | 4210 | Remote | Products/categories/reviews management |
| **admin-sales** | 4211 | Remote | Orders, payments, promotions, wholesale |
| **admin-cms** | 4212 | Remote | Blog and page content management |
| **admin-analytics** | 4213 | Remote | Analytics dashboard and reports |
| **admin-users** | 4214 | Remote | User management and roles |
| **admin-crm** | 4215 | Remote | Customers, distributors, quote requests |
| **shared-ui** | — | Library | Shared services and models |

## Quick Start

### Install dependencies
```bash
npm install
```

### Run shell only (static mode)
```bash
npm start
# Opens: http://localhost:4200
```

### Run all MFEs (full federation mode)
```powershell
.\start-all.ps1
# Opens: http://localhost:4200 (shell + all remotes)
```

### Build all
```bash
npm run build:all
```

## Design System

- **Typography**: Manrope (body) + Playfair Display (headings)
- **Colors**: OKLCH color system matching `xyraa-premium-reimagined`
- **Tokens**: `--xyraa-burgundy`, `--xyraa-cream`, `--xyraa-gold`
- **Framework**: Angular 22 + Native Federation

## Federation Pattern

Each remote MFE exposes its routes via `./Module`:

```ts
// Shell shell app.routes.ts
{
  path: 'shop',
  loadChildren: () =>
    loadRemoteModule('shop', './Module').then(m => m.SHOP_ROUTES),
}
```

## Tech Stack

- **Angular 22** (standalone components, signals)
- **@angular-architects/native-federation** (micro-frontend wiring)
- **TailwindCSS v3** (utility classes)
- **OKLCH design tokens** (matching original React design)
- **TypeScript 6**

## Demo Credentials

- **Admin**: `admin@xyraa.ng` / any password
- **Customer**: `customer@xyraa.ng` / any password (or create an account)
