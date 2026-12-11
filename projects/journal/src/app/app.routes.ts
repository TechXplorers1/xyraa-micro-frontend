import { Routes } from '@angular/router';
import { JournalListComponent } from './journal-list/journal-list.component';
import { JournalDetailComponent } from './journal-detail/journal-detail.component';
export const JOURNAL_ROUTES: Routes = [
  { path: '', component: JournalListComponent },
  { path: ':slug', component: JournalDetailComponent },
  { path: 'journal', component: JournalListComponent },
  { path: 'journal/:slug', component: JournalDetailComponent },
];
