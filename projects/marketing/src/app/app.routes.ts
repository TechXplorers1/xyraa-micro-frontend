import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { PartnerComponent } from './partner/partner.component';

export const ABOUT_ROUTES: Routes = [
  { path: '', component: AboutComponent },
  { path: 'about', component: AboutComponent },
];

export const CONTACT_ROUTES: Routes = [
  { path: '', component: ContactComponent },
  { path: 'contact', component: ContactComponent },
];

export const PARTNER_ROUTES: Routes = [
  { path: '', component: PartnerComponent },
  { path: 'partner', component: PartnerComponent },
];

export const MARKETING_ROUTES: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'partner', component: PartnerComponent },
];
