import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CategoryComponent } from './components/category/category.component';
import { CategoryFormComponent } from './components/category-form/category-form.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'admin/category', component: CategoryComponent },
  { path: 'admin/add-category', component: CategoryFormComponent },
   { path: 'admin/add-category/:id', component: CategoryFormComponent },
];
