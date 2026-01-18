import { Routes } from '@angular/router';
import { AllProductsComponent } from '../pages/all-products-component/all-products-component';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'AllProducts',
    pathMatch: 'full',
  },
  {
    path: 'AllProducts',
    component: AllProductsComponent,
    title: 'All Products',
  },
  {
    path: 'Product/:id',
    loadComponent: () =>
      import('../pages/products-by-id-component/products-by-id-component').then(
        (m) => m.ProductsByIdComponent
      ),
    title: 'Product Details',
  },
];
