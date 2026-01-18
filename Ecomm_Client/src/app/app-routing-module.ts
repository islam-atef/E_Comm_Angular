import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Shop } from './shop/shop';
import { Home } from './home/home';
import { authGuard } from './shared/Guards/auth-guard';
import { basketGuard } from './shared/Guards/basket-guard';

// This is a placeholder for the routes array. You can define your application routes here.
const routes: Routes = [
  { path: '', component: Home }, // Route for the Home component
  {
    path: 'Shop',
    loadChildren: () => import('./shop/shop-module').then((m) => m.ShopModule),
  }, // Lazy load the Shop module, which contains the Shop component like ShopItem and ProductDetails
  {
    path: 'Basket',
    loadChildren: () =>
      import('./basket/basket-module').then((m) => m.BasketModule),
  }, // Lazy load the Basket module, which contains the Basket component.
  {
    path: 'Checkout',
    loadChildren: () =>
      import('./checkout/checkout-module').then((m) => m.CheckoutModule),
    canActivate: [authGuard, basketGuard],
  },
  {
    path: 'Account',
    loadChildren: () =>
      import('./identity/identity-module').then((m) => m.IdentityModule),
  },
  {
    path: 'Order',
    loadChildren: () =>
      import('./orders/orders-module').then((m) => m.OrdersModule),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' }, // Redirect to Home if no path is provided
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // Register the routes for the application, using forRoot to set up the root routing configuration as this is the main routing module.
  exports: [RouterModule], // Export the RouterModule so that it can be used in other modules
})
export class AppRoutingModule {}
