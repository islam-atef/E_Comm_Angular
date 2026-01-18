import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shop } from './shop';
import { ShopItem } from './shop-item/shop-item';
import { SharedModule } from '../shared/shared-module';
import { ProductDetails } from './product-details/product-details';
import { RouterModule } from '@angular/router';
import { NgxImageZoomModule } from 'ngx-image-zoom';
import { ShopRoutingModule } from './shop-routing-module';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [Shop, ShopItem, ProductDetails],
  imports: [
    CommonModule,
    /*  Import the ShopRoutingModule to register the routes for the Shop module so that it can be lazy loaded.
     * The ShopRoutingModule is imported here to ensure that the routes for the Shop module are registered correctly.
     * This allows the Shop module to be lazy loaded when the user navigates to the 'Shop' route.
     * The ShopRoutingModule is responsible for defining the routes for the Shop module, including the main Shop component and the Product Details component.
     */
    ShopRoutingModule,
    SharedModule,
    RouterModule, // Import RouterModule to enable routing within the Shop module
    NgxImageZoomModule,
    FormsModule,
  ],
  exports: [],
})
export class ShopModule {}
