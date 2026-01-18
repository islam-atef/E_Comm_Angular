import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import {
  IDeliveryMethod,
  MethodDescription,
} from '../../../shared/Models/IDelivery';
import { CheckoutService } from '../../checkout-service';
import { MatRadioChange } from '@angular/material/radio';
import { BasketService } from '../../../basket/basket-services';
import { StepperService } from '../stepper-service';
import { distinctUntilChanged, filter, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-shipping-instruction',
  standalone: false,
  templateUrl: './shipping-instruction.html',
  styleUrl: './shipping-instruction.scss',
})
export class ShippingInstruction implements OnInit, OnDestroy {
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  private destroy$ = new Subject<void>();
  readonly stepIndex = 2; // this component's step index
  private formIsValid = false;
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  @Input() ShippingInstructionFormGroup: FormGroup;
  deliveryMethodCount: any;
  methods: IDeliveryMethod[] = [];
  selectedMethod: IDeliveryMethod;
  Descriptions: MethodDescription[] = [
    {
      key: 'Standard',
      value: 'Takes 3-6 business days to deliver.',
    },
    {
      key: 'Express',
      value:
        'Takes 1-2 business days to deliver.\n Works within any state inside Egypt.\n The Shipping cost is higher in this method.',
    },
    {
      key: 'Overnight',
      value:
        'Takes 1 business day to deliver.\n The Shipping cost is higher in this method.',
    },
    {
      key: 'SameDay',
      value:
        'Takes less than 12 hours to deliver.\n Available in States that have a store inside it only.',
    },
    {
      key: 'International',
      value:
        'Delivered internationally.\n Depends on the country laws and regulations.',
    },
  ];
  selectedMethodDescription: string = '';
  constructor(
    private stepper: StepperService,
    private _CheckoutService: CheckoutService,
    private basketService: BasketService
  ) {}

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ngOnInit(): void {
    this.stepper.activeStep$
      .pipe(
        distinctUntilChanged(),
        filter((i) => i === this.stepIndex),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        console.log(this.stepper.activeStep);
        console.log('Shipping Instruction Component Initialized');
        // Fetch delivery methods when this step is active
        this.GetDeliveryMethods();
      });

    // Set validator for this step
    this.stepper.setValidator(this.stepIndex, () => this.formIsValid);
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  GetDeliveryMethods() {
    this._CheckoutService.GetDeliveryMethods().subscribe({
      next: (response: IDeliveryMethod[]) => {
        this.methods = response;
        this.deliveryMethodCount = this.methods.length;
      },
      error: (error) => {
        console.error('Error retrieving delivery methods:', error);
      },
    });
  }

  onMethodChange($event: MatRadioChange<any>) {
    this.selectedMethod = this.methods[$event.value];
    this.selectedMethodDescription = this.Descriptions[$event.value].value;
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  async deliveryNextAction() {
    // Update formIsValid based on the current form state
    this.formIsValid = this.ShippingInstructionFormGroup.valid;
    console.log('the formIsValid is: ', this.formIsValid);
    if (this.formIsValid) {
      this.stepper.markComplete(this.stepIndex);
      await this.stepper.next(); // Go to next step only if the form is valid
    } else {
      // error handling
      console.error('Form is invalid, cannot proceed to next step.');
      return; // Do not proceed if the form is invalid
    }
    // send the shipping cost to the checkout service
    this.basketService.setShippingPrice(this.selectedMethod.deliveryMethodCost);
  }
  deliveryBackAction() {
    this.stepper.prev(); // Go to previous step
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
