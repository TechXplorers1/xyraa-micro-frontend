import { Routes } from '@angular/router';
import { QuoteFormComponent } from './quote-form/quote-form.component';
export const QUOTE_ROUTES: Routes = [
  { path: '', component: QuoteFormComponent },
  { path: 'request-a-quote', component: QuoteFormComponent },
];
