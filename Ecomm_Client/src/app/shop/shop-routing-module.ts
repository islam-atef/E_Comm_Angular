import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Params, RouterModule, Routes } from '@angular/router';
import { Shop } from './shop';
import { ProductDetails } from './product-details/product-details';

export const routes: Routes = [
  { path: '', component: Shop }, // Route for the Shop component
  {
    path: 'Product-Details/:id',
    component: ProductDetails,
    data: {
      renderMode: 'static',
    },
  },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes), // Register the routes for the Shop module, as a child module for lazy loading.
  ],
  exports: [
    RouterModule, // Export the RouterModule so that it can be used in other modules
  ],
})
export class ShopRoutingModule {}
