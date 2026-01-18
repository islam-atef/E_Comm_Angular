import { Injectable } from '@angular/core';
import { BasketService } from '../basket/basket-services';
import { CheckoutService } from './checkout-service';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { IOrderStatus } from '../shared/Models/IOrder';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IBasket } from '../shared/Models/IBasket';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  constructor(
    private basketService: BasketService,
    private checkoutService: CheckoutService,
    private http: HttpClient,
    private toster: ToastrService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  PaymentUrl = environment.PaymentUrl;
  clientSecret!: string;
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  get ClientSecret() {
    return this.clientSecret;
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  createPaymentIntentAPI(deliveryMethod: number, paymentMethod: number) {
    let basket = this.basketService.GetCurrentValue();
    if (!basket) {
      throw new Error('No basket found');
    }
    // let params = new HttpParams();
    // params = params.append('basketId', basket.id);
    // params = params.append('deliveryMethod', deliveryMethod);
    // params = params.append('methodType', paymentMethod);
    // return this.http
    //   .post<IBasket>(this.PaymentUrl + 'CreatePayment', params)
    //   .pipe(
    //     map((basket: IBasket) => {
    //       this.basketService.setBasketLocally(basket); // Update the BehaviorSubject with the fetched basket
    //       this.basketService.calculateTotals();
    //       console.log(basket);
    //       return basket; // Return the fetched basket
    //     })
    //   );
    const body = {
      basketId: basket.id,
      deliveryMethod: deliveryMethod, // Pass the delivery method
      methodType: paymentMethod,
    };
    return this.http
      .post<IBasket>(this.PaymentUrl + 'CreatePayment', body)
      .pipe(
        tap((res) => {
          this.basketService.setBasketLocally(res);
          this.basketService.calculateTotals();
          console.log(basket);
        })
      );
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  createPaymentIntent(deliveryMethod?: number, paymentMethod?: number) {
    return this.createPaymentIntentAPI(deliveryMethod, paymentMethod).subscribe(
      {
        next: async (basket) => {
          this.clientSecret = basket.clientSecret;
          console.log(basket);
          this.toster.success('Payment Intent Created', 'Success');
        },
        error: (err) => {
          console.log(err);
          this.toster.error(err.message, 'Error');
        },
      }
    );
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
