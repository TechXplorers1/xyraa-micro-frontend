import { Routes } from '@angular/router';
import { CheckoutComponent } from './checkout/checkout.component';
import { OrderConfirmedComponent } from './order-confirmed/order-confirmed.component';
export const CHECKOUT_ROUTES: Routes = [
  { path: '', component: CheckoutComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'order-confirmed', component: OrderConfirmedComponent },
];

export const ORDER_CONFIRMED_ROUTES: Routes = [
  { path: '', component: OrderConfirmedComponent },
  { path: 'order-confirmed', component: OrderConfirmedComponent },
];
