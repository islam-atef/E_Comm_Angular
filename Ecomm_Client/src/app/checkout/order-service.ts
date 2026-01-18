import { Injectable } from '@angular/core';
import { BasketService } from '../basket/basket-services';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import {
  ICreateOrder,
  IOrderStatus,
  OrderDelivaryDetailDTO,
} from '../shared/Models/IOrder';
import { IBasket } from '../shared/Models/IBasket';
import { FormGroup } from '@angular/forms';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  constructor(
    private basketService: BasketService,
    private toster: ToastrService,
    private router: Router,
    private http: HttpClient
  ) {}
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  OrderBaseUrl: string = environment.OrderUrl;
  orderStatus: IOrderStatus = new IOrderStatus();
  orderId: number = 0;
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  get OrderId() {
    return this.orderId;
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  CreateOrderAPI(order: ICreateOrder) {
    return this.http.post(this.OrderBaseUrl + 'CreateOrder', order);
  }
  confirmOrderAPI(orderId: number, basketId: string) {
    let params = new HttpParams();
    params = params.append('basketId', basketId);
    params = params.append('orderId', orderId);
    return this.http.post(
      this.OrderBaseUrl + 'ConfirmOrder',
      {},
      { params: params }
    );
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  public GetOrderElements(
    basket: IBasket,
    shippingInstruction: FormGroup,
    address: FormGroup,
    paymentForm: FormGroup
  ): ICreateOrder {
    const { deliveryMethod, instructions } = shippingInstruction.getRawValue();
    const { id: addressId } = address.getRawValue();
    const { paymentMethod } = paymentForm.getRawValue();

    if (basket?.id == null) throw new Error('Basket is missing an id.');
    if (addressId == null) throw new Error('Address id is required.');
    if (deliveryMethod == null) throw new Error('Delivery method is required.');
    if (paymentMethod == null) throw new Error('Payment method is required.');

    const delivary = new OrderDelivaryDetailDTO(
      deliveryMethod,
      instructions ?? ''
    );
    return { basketId: basket.id, addressId, delivary, paymentMethod };
  }

  public CreateOrder(
    shippingInstruction: FormGroup,
    address: FormGroup,
    paymentForm: FormGroup
  ) {
    const basket = this.basketService.GetCurrentValue();
    const order = this.GetOrderElements(
      basket,
      shippingInstruction,
      address,
      paymentForm
    );
    this.CreateOrderAPI(order).subscribe({
      next: (value: number) => {
        this.toster.success('Order Created Successfully', 'Success');
        this.orderId = value;
      },
      error: (err) => {
        this.toster.error(err, 'Error');
      },
    });
  }

  public confirmOrder(orderId: number, basketId: string) {
    this.confirmOrderAPI(orderId, basketId).subscribe({
      next: (value: IOrderStatus) => {
        this.orderStatus = value;
        console.log(this.orderStatus);
        this.basketService.ClearBasket(); // Clear the basket after order creation
        this.router.navigate(['checkout/success']);
      },
      error: (err) => {
        this.toster.error(err, 'Error');
      },
    });
  }
}
