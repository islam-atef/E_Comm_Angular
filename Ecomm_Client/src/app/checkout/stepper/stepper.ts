import { Component, inject, SimpleChanges } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-stepper',
  standalone: false,
  templateUrl: './stepper.html',
  styleUrl: './stepper.scss',
})
export class Stepper {
  private _formBuilder = inject(FormBuilder);

  UserInfoFormGroup = this._formBuilder.group({
    fullname: ['', Validators.required],
    first_PhoneNumber: ['', Validators.required],
    second_PhoneNumber: [''],
    email: ['', [Validators.required, Validators.email]],
  });

  AddressFormGroup = this._formBuilder.group({
    id: [0 as number],
    country: ['Egypt', Validators.required],
    state: ['', Validators.required],
    city: ['', Validators.required],
    writenAddress: ['', Validators.required],
    zipCode: [''],
  });

  ShippingInstructionFormGroup = this._formBuilder.group({
    deliveryMethod: [0 as number, Validators.required],
    instructions: [''],
  });

  PaymentFormGroup = this._formBuilder.group({
    paymentMethod: [0 as number, Validators.required],
  });
}
