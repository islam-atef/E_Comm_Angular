import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { MatRadioChange } from '@angular/material/radio';
import { CheckoutService } from '../../checkout-service';
import { BasketService } from '../../../basket/basket-services';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute } from '@angular/router';
import { IBasket } from '../../../shared/Models/IBasket';
import {
  ICreateOrder,
  IOrderStatus,
  OrderDelivaryDetailDTO,
} from '../../../shared/Models/IOrder';
import { environment } from '../../../../environments/environment.development';
import { loadStripe, Stripe, StripeElements } from '@stripe/stripe-js';
import {
  distinctUntilChanged,
  filter,
  firstValueFrom,
  Subject,
  takeUntil,
} from 'rxjs';
import { StepperService } from '../stepper-service';
import { PaymentService } from '../../payment-service';
import { OrderService } from '../../order-service';
@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.html',
  styleUrl: './payment.scss',
})
export class Payment implements OnInit, OnDestroy {
  constructor(
    private checkoutService: CheckoutService,
    private basketService: BasketService,
    private toster: ToastrService,
    private router: Router,
    private route: ActivatedRoute,
    private stepper: StepperService,
    private paymentService: PaymentService,
    private orderService: OrderService
  ) {}
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  private destroy$ = new Subject<void>();
  readonly stepIndex = 3; // this component's step index
  private formIsValid = false;
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  @Input({ required: true })
  userInfo!: FormGroup<{
    fullname: FormControl<string | null>;
    email: FormControl<string | null>;
    first_PhoneNumber: FormControl<string | null>;
    second_PhoneNumber: FormControl<string | null>;
  }>;

  @Input({ required: true })
  shippingInstruction!: FormGroup<{
    deliveryMethod: FormControl<number | null>;
    instructions: FormControl<string | null>;
  }>;

  @Input({ required: true })
  address!: FormGroup<{
    id: FormControl<number | null>;
    country: FormControl<string | null>;
    state: FormControl<string | null>;
    city: FormControl<string | null>;
    writenAddress: FormControl<string | null>;
    zipCode: FormControl<string | null>;
  }>;

  @Input({ required: true })
  paymentForm!: FormGroup<{
    paymentMethod: FormControl<number | null>;
  }>;
  paymentMethods = [
    {
      id: 0,
      name: 'Credit Card',
    },
    {
      id: 1,
      name: 'Mobile Wallet',
    },
    {
      id: 2,
      name: 'Cash on Delivery',
    },
  ];

  stripe: Stripe | null = null;
  elements: StripeElements | null = null;
  orderId: number;
  clientSecret: string;
  paymentIntentStatus: string = '';
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  async ngOnInit(): Promise<void> {
    this.stepper.activeStep$
      .pipe(
        distinctUntilChanged(),
        filter((i) => i === this.stepIndex),
        takeUntil(this.destroy$)
      )
      .subscribe(async () => {
        console.log(this.stepper.activeStep);
        console.log('Payment Component Initialized');
      });
    // Set validator for this step
    this.stepper.setValidator(this.stepIndex, () => this.formIsValid);
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  async onPay() {
    if (!this.stripe || !this.elements) return;
    const { error } = await this.stripe.confirmPayment({
      elements: this.elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
        payment_method_data: {
          billing_details: {
            name: this.userInfo.get('fullname')?.value || undefined,
            email: this.userInfo.get('email')?.value || undefined,
            phone: this.userInfo.get('first_PhoneNumber')?.value || undefined,
            address: {
              line1: this.address.get('writenAddress')?.value || undefined,
              city: this.address.get('city')?.value || undefined,
              state: this.address.get('state')?.value || undefined,
              postal_code: this.address.get('zipCode')?.value || undefined,
              country: this.address.get('country')?.value || undefined,
            },
          },
        },
      },
    });
    if (error) {
      this.toster.error(
        error.message ?? 'An unexpected error occurred.',
        'Error'
      );
    }
  }
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  async SubmitAction() {
    const method = this.paymentForm.get('paymentMethod')?.value;
    // Cash on Delivery
    if (method === 2) {
      this.orderService.CreateOrder(
        this.shippingInstruction,
        this.address,
        this.paymentForm
      ); //create order

      this.orderId = this.orderService.orderId;

      this.orderService.confirmOrder(
        this.orderId,
        this.basketService.GetCurrentValue().id
      ); //confirm order
      this.router.navigate(['checkout/success'], {
        queryParams: { orderId: this.orderId },
      });
      return;
    }
    //if method is online payment, then confirm payment
    else {
      // 1. create order
      this.orderService.CreateOrder(
        this.shippingInstruction,
        this.address,
        this.paymentForm
      ); //create order and wait for orderI
      // 2. confirm payment
      await this.onPay();
      // 3. confirm order with orderId and basketId, and if the order is successful
      this.orderService.confirmOrder(
        this.orderId,
        this.basketService.GetCurrentValue().id
      );
      // 4. navigate to success page
      this.router.navigate(['checkout/success'], {
        queryParams: { orderId: this.orderId },
      });
    }
  }
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
  async onMethodChange($event: MatRadioChange<any>) {
    // 1) Initialize Stripe
    this.stripe = await loadStripe(environment.stripePublishableKey);

    // 2) Create Payment Intent as soon as the page loads
    // Get the delivery method and payment method from the forms
    const deliveryMethod =
      this.shippingInstruction.get('deliveryMethod')?.value;
    const paymentMethod = this.paymentForm.get('paymentMethod')?.value;
    this.paymentService.createPaymentIntent(deliveryMethod!, paymentMethod!);
    this.clientSecret = this.paymentService.ClientSecret;

    // 3) Create Elements bound to this client_secret
    this.elements = this.stripe!.elements({
      clientSecret: this.clientSecret,
      appearance: { theme: 'stripe' },
    });

    // 4) Mount the all-in-one Payment Element
    const paymentElement = this.elements.create('payment');
    paymentElement.mount('#payment-element');
  }

  paymentBackAction() {
    this.stepper.prev(); // Go to previous step
  }
  ///////////////////////////////////////////////////////////////////////////////////////////////////////////
}
