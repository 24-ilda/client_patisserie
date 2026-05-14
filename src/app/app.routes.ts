import { Routes } from '@angular/router';
import { PastryItemListComponent } from './components/pastry-item-list/pastry-item-list.component';
import { PastryItemFormComponent } from './components/pastry-item-form/pastry-item-form.component';
import { PastryItemDetailComponent } from './components/pastry-item-detail/pastry-item-detail.component';

export const routes: Routes = [
  { path: '', component: PastryItemListComponent },
  { path: 'add', component: PastryItemFormComponent },
  { path: 'edit/:id', component: PastryItemFormComponent },
  { path: 'detail/:id', component: PastryItemDetailComponent },
  { path: '**', redirectTo: '' }
];
