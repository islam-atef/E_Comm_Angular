import { Routes } from '@angular/router';
import { GetAllPage } from '../pages/get-all-page/get-all-page';

export const CATEGORIES_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'AllCategories',
    pathMatch: 'full',
  },
  {
    path: 'AllCategories',
    component: GetAllPage,
    title: 'All Categories',
  },
  {
    path: 'CreateNew',
    loadComponent: () =>
      import('../pages/create-new-page/create-new-page').then(
        (m) => m.CreateNewPage
      ),
    title: 'New Category',
  },
];
