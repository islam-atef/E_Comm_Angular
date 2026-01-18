import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { _Basket_, IBasket } from '../shared/Models/IBasket';
import { BehaviorSubject, map } from 'rxjs';
import { IProduct } from '../shared/Models/IProduct';
import { Basket } from './basket/basket';
import e from 'express';
import { IBasketTotalCosts } from '../shared/Models/IBasketTotalCosts';
import { environment } from '../../environments/environment.development';
import { ICoupon } from '../shared/Models/ICoupon';
import { promises } from 'dns';

@Injectable({
  providedIn: 'root',
})
export class BasketService {
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Returns the current value of the basket from the BehaviorSubject.
   * This can be used to access the current state of the basket from any component.
   *
   * @returns The current value of the basket, or null if no basket has been set.
   */
  constructor(private http: HttpClient) {}
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  BaseUrl = environment.BasketUrl;
  CouponUrl = environment.CouponUrl;

  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  /* Observable variables to track changes to the basket and its total costs
   * These are BehaviorSubjects which means they will always emit the latest value they hold
   * When the component is initialized, the value is null
   * When the basket or costs is retrieved from the server, the value is updated
   * When the basket or costs is updated locally, the value is updated
   * Components can subscribe to these observables to receive the latest basket value
   */
  private basketSource = new BehaviorSubject<IBasket>(null);
  public basket$ = this.basketSource.asObservable();
  private basketTotalSource = new BehaviorSubject<IBasketTotalCosts>(null);
  public basketTotalCosts$ = this.basketTotalSource.asObservable();
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Get the basket by ID from the server
  GetBasket(id: string) {
    let param = new HttpParams();
    param = param.append('id', id);
    return this.http
      .get<IBasket>(this.BaseUrl + 'GetBasketItems', {
        params: param,
      })
      .pipe(
        map((basket: IBasket) => {
          this.basketSource.next(basket); // Update the BehaviorSubject with the fetched basket
          this.calculateTotals();
          console.log(basket);
          return basket; // Return the fetched basket
        })
      );
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  // Set the basket by sending a POST request to the server
  setBasket(basket: IBasket) {
    return this.http
      .put<IBasket>(`${this.BaseUrl}UpdateBasket`, basket)
      .subscribe({
        next: (value: IBasket) => {
          this.basketSource.next(value); // Update the BehaviorSubject with the new basket
          this.calculateTotals();
          console.log(value);
        },
        error(err) {
          console.error('Error setting basket:', err); // Log any errors that occur while setting the basket
        },
      });
  }
  setBasketLocally(basket: IBasket) {
    this.basketSource.next(basket);
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ClearBasket() {
    this.basketSource.next(null); // Update the BehaviorSubject with the new basket
    this.basketTotalSource.next(null);
    this.basket$ = null;
    this.basketTotalCosts$ = null;
    localStorage.removeItem('basketID');
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  DeleteBasket(id: string) {
    let param = new HttpParams();
    param = param.append('id', id);
    return this.http
      .delete<IBasket>(this.BaseUrl + 'DeleteBasket', {
        params: param,
      })
      .subscribe({
        next: (value: IBasket) => {
          this.basketSource.next(null); // Update the BehaviorSubject with the new basket
          localStorage.removeItem('basketID');
        },
        error(err) {
          console.error('Error setting basket:', err); // Log any errors that occur while setting the basket
        },
      });
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Returns the current value of the basket from the BehaviorSubject.
   * This can be used to access the current state of the basket from any component.
   *
   * @returns The current value of the basket, or null if no basket has been set.
   */
  GetCurrentValue(): IBasket | null {
    return this.basketSource.getValue();
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  shippingPrice: number = null;
  /**
   * Sets the shipping price for the current basket.
   *
   * @param shipping - The shipping price to set.
   */
  setShippingPrice(shippingPrice: number) {
    this.shippingPrice = shippingPrice;
    this.calculateTotals();
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  calculateTotals() {
    const basket = this.GetCurrentValue();
    const delivery = this.shippingPrice;
    const subtotal = basket.items.reduce((a, b) => {
      return b.price * b.quantity + a;
    }, 0);
    const total = subtotal + delivery;
    this.basketTotalSource.next({ subtotal, total, delivery });
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Creates a new basket instance, assigns it a unique ID and stores it in local storage.
   * This function also logs the creation of the basket and its ID for debugging purposes.
   *
   * @returns The newly created basket instance.
   */
  CreateBasket(): IBasket {
    // Create a new instance of the Basket class
    const basket: IBasket = new _Basket_();
    // Log the creation of the new basket with its unique ID
    console.log('creating new basket with the id :' + basket.id);
    // Store the basket ID in local storage for persistence
    localStorage.setItem('basketID', basket.id);
    // Return the newly created basket instance
    return basket;
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Adds a product to the current basket. If the basket does not exist, it creates a new one.
   * If the product already exists in the basket, its quantity is updated. Otherwise, the product
   * is added as a new item.
   *
   * @param product - The product to add to the basket.
   * @param quantity - The quantity of the product to add.
   */
  /*******  018d4f7d-a10b-4961-aaaf-123209085752  *******/
  AddProductToBasket(product: IProduct, quantity: number) {
    let currentBasket;
    if (!this.GetCurrentValue().id) {
      currentBasket = this.CreateBasket();
      console.log('created new basket');
    } else {
      currentBasket = this.GetCurrentValue();
      console.log('existing basket');
    }
    console.log(currentBasket);
    const existingItem = currentBasket.items.find(
      (item) => item.id === product.id
    ); // Check if the product already exists in the basket
    if (existingItem) {
      existingItem.quantity += quantity; // If it exists, update the quantity.
    } else {
      currentBasket.items.push({
        quantity: quantity,
        id: product.id, // Use productId instead of id
        image: product.images[0].imageName || '', // Use the first image or an empty string if none exists
        productName: product.name,
        price: product.newPrice,
        category: product.categoryName,
      }); // If not, add a new item to the basket
    }
    this.setBasket(currentBasket); // Update the basket on the server
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Removes a product from the current basket. If the product does not exist in the basket,
   * the entire basket is deleted.
   *
   * @param productId - The id of the product to remove from the basket.
   */
  DeleteProductFromBasket(productId: number) {
    let basket = this.GetCurrentValue();
    if (basket.items.some((item) => item.id === productId)) {
      // If the product exists in the basket, remove it.
      basket.items = basket.items.filter((item) => item.id !== productId);
      this.setBasket(basket); // Update the basket on the server
    } else {
      // If the product does not exist in the basket, delete the entire basket.
      this.DeleteBasket(basket.id);
    }
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /**
   * Updates the quantity of a product in the current basket. If the product does not exist in the basket,
   * the entire basket is deleted.
   *
   * @param productId - The id of the product to update in the basket.
   * @param quantity - The new quantity of the product.
   */
  UpdateProductQuantity(productId: number, quantity: number) {
    let basket = this.GetCurrentValue();
    if (basket.items.some((item) => item.id === productId)) {
      // If the product exists in the basket, update its quantity.
      basket.items.find((item) => item.id === productId).quantity = quantity;
      this.setBasket(basket); // Update the basket on the server
    }
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  GetCoupon(CouponCode: string) {
    return this.http.get<ICoupon>(
      this.CouponUrl + 'GetValidCoupon/' + CouponCode
    );
  }
  /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  GerExistingCoupon() {
    let coupons: ICoupon[] = [];
    this.basketSource.subscribe({
      next: (basket) => {
        if (!basket || !basket.items) {
          return;
        }
        coupons = basket.items
          .map((item) => item.coupon)
          .filter((coupon) => coupon !== undefined);
      },
      error: (err) => console.log(err),
    });
    return coupons;
  }

  AddCouponToTheItem(coupon: ICoupon, productId: number) {
    let basket = this.GetCurrentValue();
    if (basket.items.some((item) => item.id === productId)) {
      // If the product exists in the basket, Add the coupon to the item and update its price.
      // check if the item already has a coupon
      let item = basket.items.find((item) => item.id === productId);
      if (item.coupon) {
        // if the item already has a coupon, remove the old coupon effect from the price
        item.price /= 1 - item.coupon.discountAmount;
      }
      basket.items.find((item) => item.id === productId).coupon = coupon;
      basket.items.find((item) => item.id === productId).price *=
        1 - coupon.discountAmount; // Update the price based on the coupon.DiscountAmount;
      this.setBasket(basket); // Update the basket on the server
    }
  }

  RemoveCouponFromTheItems(coupon: ICoupon) {
    let basket = this.GetCurrentValue();
    if (!basket) return;
    basket.items.forEach((item) => {
      if (item.coupon && item.coupon.couponCode === coupon.couponCode) {
        // remove the coupon effect from the price
        item.price /= 1 - item.coupon.discountAmount;
        // remove the coupon from the item
        item.coupon = null;
      }
    });
    this.setBasket(basket);
  }
}
