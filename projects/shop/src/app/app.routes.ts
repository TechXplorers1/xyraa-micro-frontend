import { Routes } from '@angular/router';
import { ShopComponent } from './shop/shop.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';

export const SHOP_ROUTES: Routes = [
  { path: '', component: ShopComponent },
  { path: 'shop', component: ShopComponent },
  { path: 'catalog', redirectTo: '' },
  { path: 'product/:slug', component: ProductDetailComponent },
];

export const PRODUCT_ROUTES: Routes = [
  { path: ':slug', component: ProductDetailComponent },
  { path: '', redirectTo: '/shop', pathMatch: 'full' },
];
