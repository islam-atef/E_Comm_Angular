import { NgModule, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';

import { CheckoutRoutingModule } from './checkout-routing-module';
import { Checkout } from './checkout/checkout';
import { Stepper } from './stepper/stepper';
import { SharedModule } from '../shared/shared-module';
import { UserInformation } from './stepper/user-information/user-information';
import { Address } from './stepper/address/address';
import { Payment } from './stepper/payment/payment';
import { ShippingInstruction } from './stepper/shipping-instruction/shipping-instruction';
import { MatRadioModule } from '@angular/material/radio';
import { Success } from './success/success';

@NgModule({
  declarations: [
    Checkout,
    Stepper,
    UserInformation,
    Address,
    Payment,
    ShippingInstruction,
    Success,
  ],
  imports: [
    CommonModule,
    CheckoutRoutingModule,
    MatButtonModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    MatRadioModule,
  ],
  exports: [Stepper, UserInformation, Address, Payment, ShippingInstruction],
})
export class CheckoutModule {}
