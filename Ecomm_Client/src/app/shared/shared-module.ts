import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { Pagination } from './SharedComponent/pagination/pagination';
import { RouterModule } from '@angular/router';
import { OrderTotal } from './SharedComponent/order-total/order-total';

@NgModule({
  declarations: [Pagination, OrderTotal],
  imports: [CommonModule, PaginationModule.forRoot(), RouterModule],
  exports: [PaginationModule, Pagination, OrderTotal],
})
export class SharedModule {}
