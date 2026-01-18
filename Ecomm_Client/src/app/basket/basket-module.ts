import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BasketRoutingModule } from './basket-routing-module';
import { Basket } from './basket/basket';
import { SharedModule } from '../shared/shared-module';
import { FormsModule } from '@angular/forms';
import { CdkAutofill } from '@angular/cdk/text-field';

@NgModule({
  declarations: [Basket],
  imports: [
    CommonModule,
    BasketRoutingModule,
    SharedModule,
    FormsModule,
    CdkAutofill,
  ],
})
export class BasketModule {}
