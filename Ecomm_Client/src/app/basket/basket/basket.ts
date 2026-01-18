import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  ViewChild,
} from '@angular/core';
import { IBasket } from '../../shared/Models/IBasket';
import { BasketService } from '../../basket/basket-services';
import { ICoupon } from '../../shared/Models/ICoupon';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from '../../shared/Services/authentication-service';
import { Router } from '@angular/router';
import { RoutingService } from '../../shared/Services/routing-service';
@Component({
  selector: 'app-basket',
  standalone: false,
  templateUrl: './basket.html',
  styleUrl: './basket.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Basket implements OnInit {
  constructor(
    private _BasketServices: BasketService,
    private toster: ToastrService,
    private cdr: ChangeDetectorRef,
    private authService: AuthenticationService,
    private router: Router,
    private routingService: RoutingService
  ) {}
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  _Basket: IBasket;
  Coupons: ICoupon[] = [];
  CouponCode: string;
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ngOnInit(): void {
    this._BasketServices.basket$.subscribe({
      next: (value) => {
        this._Basket = value;
      },
      error: (err) => console.log(err),
    });

    // Get the coupons from the Basket
    this.GetUsedCoupon();
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  onQuantityChange(productId: number, quantity: number) {
    this._BasketServices.UpdateProductQuantity(productId, quantity);
    console.log(this._BasketServices.GetCurrentValue());
  }

  DeleteProductFromBasket(productId: number) {
    this._BasketServices.DeleteProductFromBasket(productId);
    this.cdr.detectChanges();
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  GetUsedCoupon() {
    let UsedCoupon = this._BasketServices.GerExistingCoupon();
    if (UsedCoupon.length === 0) return;
    this.Coupons = UsedCoupon;
    console.log(this.Coupons);
  }

  hasProductInCoupon(_coupon: ICoupon, itemId: number): boolean {
    return _coupon?.products?.some((p) => p.id === itemId);
  }

  AddCoupon() {
    const code: string = this.CouponCode || '';
    if (
      code === '' ||
      this._BasketServices.GetCurrentValue().items.length === 0
    ) {
      let errorMsg =
        code === ''
          ? 'Coupon code cannot be empty.'
          : 'Your basket is empty. Please add items to your basket before applying a coupon.';
      this.toster.error(errorMsg);
      this.CouponCode = '';
      this.cdr.detectChanges();
      return;
    }
    // Check if the coupon already exists in the list
    if (this.Coupons.some((c) => String(c.couponCode) == String(code))) {
      this.CouponCode = '';
      console.log(this.Coupons);
      return;
    } else {
      // Get the coupon from the server
      this._BasketServices.GetCoupon(this.CouponCode).subscribe({
        next: (value: ICoupon) => {
          console.log(value);
          this.Coupons.push(value);
          this.CouponCode = '';
          this.cdr.detectChanges();
          console.log(this.Coupons);
        },
        error: (err) => {
          console.log(err);
          this.CouponCode = '';
          this.cdr.detectChanges();
          this.toster.error(err.error);
        },
      });
    }
  }

  DeleteCoupon(index: number) {
    // remove the coupon effect from the basket items
    this._BasketServices.RemoveCouponFromTheItems(this.Coupons[index]);
    // remove the coupon from the list
    this.Coupons.splice(index, 1);
    this.cdr.detectChanges();
    console.log(this.Coupons);
  }

  ViewCoupon(index: number) {
    alert(
      `${this.Coupons[index].couponCode} Coupon Details :\n\n` +
        `Discount Percentage: ${this.Coupons[index].discountAmount}%\n`
    );
  }

  ApplyCoupon(coupon: ICoupon, productId: number) {
    this._BasketServices.AddCouponToTheItem(coupon, productId);
    console.log(this._Basket.items.filter((item) => item.id === productId));
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////
  ////////////////////////////////////////////////////////////////////////////////////////////////

  processToCheckout() {
    const sub = this.authService.isLoggedIn$.subscribe({
      next: (isLoggedIn) => {
        if (isLoggedIn) {
          this.router.navigate(['/Checkout']);
          sub.unsubscribe();
        } else {
          this.routingService.disableRouting();
          this.router.navigate(['/Account/Sign-In/']);
          sub.unsubscribe();
        }
      },
    });
  }
}
