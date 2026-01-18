import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home-component/home-component';
import { NotFoundComponent } from './features/Not-Found/not-found-component/not-found-component';
import { CATEGORIES_ROUTES } from './features/categories/category-component/router/categories.routes';
import { PRODUCT_ROUTES } from './features/products/router/product.routes';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'Categories',
    loadComponent: () =>
      import(
        './features/categories/category-component/category-component'
      ).then((m) => m.CategoryComponent),
    children: CATEGORIES_ROUTES,
  },
  {
    path: 'Products',
    loadComponent: () =>
      import('./features/products/product-component/product-component').then(
        (m) => m.ProductComponent
      ),
    children: PRODUCT_ROUTES,
  },
  { path: 'Not-Found', component: NotFoundComponent },
  { path: '**', redirectTo: 'Not-Found', pathMatch: 'full' },
];
