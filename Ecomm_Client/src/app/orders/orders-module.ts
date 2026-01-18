import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrdersRoutingModule } from './orders-routing-module';
import { Orders } from './orders/orders';
import { OrderItem } from './order-item/order-item';
import { SharedModule } from '../shared/shared-module';

@NgModule({
  declarations: [Orders, OrderItem],
  imports: [CommonModule, OrdersRoutingModule, SharedModule],
})
export class OrdersModule {}
