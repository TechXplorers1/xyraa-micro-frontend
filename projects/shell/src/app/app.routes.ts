import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

function safeLoad(remoteName: string, exposedModule: string, exportName: string, fallbackTitle?: string) {
  return () =>
    loadRemoteModule(remoteName, exposedModule)
      .then((m) => m[exportName])
      .catch((err) => {
        console.warn(`[NF] Failed to load remote "${remoteName}":`, err);
        return [
          {
            path: '',
            loadComponent: () =>
              import('./layout/remote-fallback.component').then((c) => c.RemoteFallbackComponent),
          },
        ];
      });
}

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadChildren: safeLoad('marketing', './Module', 'MARKETING_ROUTES', 'Home'),
  },
  {
    path: 'about',
    loadChildren: safeLoad('marketing', './Module', 'ABOUT_ROUTES', 'About Us'),
  },
  {
    path: 'contact',
    loadChildren: safeLoad('marketing', './Module', 'CONTACT_ROUTES', 'Contact Us'),
  },
  {
    path: 'partner',
    loadChildren: safeLoad('marketing', './Module', 'PARTNER_ROUTES', 'Partner / Distributor'),
  },
  {
    path: 'shop',
    loadChildren: safeLoad('shop', './Module', 'SHOP_ROUTES', 'Product Catalog'),
  },
  {
    path: 'catalog',
    loadChildren: safeLoad('shop', './Module', 'SHOP_ROUTES', 'Catalog'),
  },
  {
    path: 'product',
    loadChildren: safeLoad('shop', './Module', 'PRODUCT_ROUTES', 'Product Details'),
  },
  {
    path: 'login',
    loadChildren: safeLoad('auth', './Module', 'LOGIN_ROUTES', 'Sign In'),
  },
  {
    path: 'register',
    loadChildren: safeLoad('auth', './Module', 'REGISTER_ROUTES', 'Sign Up'),
  },
  {
    path: 'auth',
    loadChildren: safeLoad('auth', './Module', 'AUTH_ROUTES', 'Authentication'),
  },
  {
    path: 'account',
    loadChildren: safeLoad('account', './Module', 'ACCOUNT_ROUTES', 'User Account'),
  },
  {
    path: 'cart',
    loadChildren: safeLoad('cart', './Module', 'CART_ROUTES', 'Shopping Bag'),
  },
  {
    path: 'checkout',
    loadChildren: safeLoad('checkout', './Module', 'CHECKOUT_ROUTES', 'Checkout'),
  },
  {
    path: 'order-confirmed',
    loadChildren: safeLoad('checkout', './Module', 'ORDER_CONFIRMED_ROUTES', 'Order Confirmed'),
  },
  {
    path: 'journal',
    loadChildren: safeLoad('journal', './Module', 'JOURNAL_ROUTES', 'Journal & Articles'),
  },
  {
    path: 'request-a-quote',
    loadChildren: safeLoad('quote', './Module', 'QUOTE_ROUTES', 'Request a Quote'),
  },
  {
    path: 'request-quote',
    redirectTo: 'request-a-quote',
    pathMatch: 'full',
  },
  {
    path: 'admin',
    loadChildren: safeLoad('admin', './Module', 'ADMIN_ROUTES', 'Admin Portal'),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
