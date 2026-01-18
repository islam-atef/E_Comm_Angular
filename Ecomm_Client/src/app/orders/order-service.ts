import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { IOrder, IOrders } from '../shared/Models/IOrder';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private http: HttpClient) {}
  OrderUrl = environment.OrderUrl;
  getOrderById(orderId: number) {
    return this.http.get<IOrder>(this.OrderUrl + 'GetOrderById/' + orderId);
  }

  getOrders() {
    return this.http.get<IOrders[]>(this.OrderUrl + 'GetAllBuyerOrders');
  }
}
