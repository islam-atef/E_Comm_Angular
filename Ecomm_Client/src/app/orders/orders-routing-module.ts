import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Orders } from './orders/orders';
import { OrderItem } from './order-item/order-item';

const routes: Routes = [
  { path: '', component: Orders },
  { path: 'OrderItem', component: OrderItem },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdersRoutingModule {}
