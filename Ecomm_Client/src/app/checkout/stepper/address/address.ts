import {
  Component,
  inject,
  Input,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { CheckoutService } from '../../checkout-service';
import { IAddress, IUpdatedAddress } from '../../../shared/Models/IAddress';
import e from 'express';
import { distinctUntilChanged, filter, Subject, takeUntil } from 'rxjs';
import { StepperService } from '../stepper-service';

@Component({
  selector: 'app-address',
  standalone: false,
  templateUrl: './address.html',
  styleUrl: './address.scss',
})
export class Address implements OnInit, OnDestroy {
  private stepper = inject(StepperService);
  private checkoutService = inject(CheckoutService);
  @Input() addressFormGroup: FormGroup;
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  private formIsValid = false;
  private destroy$ = new Subject<void>();
  readonly stepIndex = 1; // parent sets this, this component's step index
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  addressesCount: number = 0;

  addresses: IAddress[];

  chosenAddress: IAddress = {
    id: 0,
    country: '',
    state: '',
    city: '',
    writenAddress: '',
    zipCode: '',
  };

  eventNumber: string = '0'; // Default to the first address

  ModifyState = true;
  IsChecked = false;
  StartFlag = true;

  states: string[] = [
    'Cairo',
    'Giza',
    'Qalyubia',
    'Alexandria',
    'Matrouh',
    'Red Sea',
    'North Sinai',
    'South Sinai',
    'Ismailia',
    'Suez',
    'Port Said',
    'Minya',
    'Beni Suef',
    'Fayoum',
    'Sohag',
    'Assiut',
    'New Valley',
    'Qena',
    'Luxor',
    'Aswan',
    'Dakahlia',
    'Kafr El Sheikh',
    'Menoufia',
    'Sharqia',
    'Beheira',
    'Gharbia',
  ];

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  ngOnInit(): void {
    // Ensure all needed controls exist once (do NOT reassign the form)
    this.ensureControls();
    this.stepper.activeStep$
      .pipe(
        distinctUntilChanged(),
        filter((i) => i === this.stepIndex),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        console.log(this.stepper.activeStep);
        console.log('Address Component Initialized');
        // Get the updated addresses
        this.GetAddresses();
      });
    // Set validator for this step
    this.stepper.setValidator(this.stepIndex, () => this.formIsValid);
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  private ensureControls() {
    const addIfMissing = (name: string) => {
      if (!this.addressFormGroup.get(name)) {
        this.addressFormGroup.addControl(name, new FormControl(''));
      }
    };
    addIfMissing('writenAddress');
    addIfMissing('city');
    addIfMissing('country');
    addIfMissing('state');
    addIfMissing('zipCode');
  }

  private NewAddressState() {
    this.ModifyState = false;
    // clear the form
    this.addressFormGroup.reset();
  }

  private ResetModificationMode() {
    this.IsChecked = false;
    this.ModifyState = true; // Reset to read-only after next action
  }

  MapToUpdatedAddress(address: IAddress): IUpdatedAddress {
    return {
      Index: Number(this.eventNumber),
      ...address,
    };
  }

  onAddressChange(event: Event) {
    let target = event.target as HTMLInputElement;
    let value = target.value;
    this.eventNumber = value;
    this.chosenAddress = this.addresses[value];
    console.log('Selected address index:', value);
    if (this.eventNumber === '100') {
      this.NewAddressState();
    } else {
      this.ResetModificationMode();
      console.log('............................................');
      console.log('the chosenAddress is: ', this.chosenAddress);
      console.log('the chosenAddressId is: ', this.chosenAddress.id);
      console.log('............................................');
      this.addressFormGroup.patchValue(this.chosenAddress);
    }
  }

  modifyAddress($event: Event) {
    this.ModifyState = !this.ModifyState;
    this.IsChecked = !this.IsChecked;
    console.log('ModifyState:', this.ModifyState);
  }

  GetAddresses() {
    this.checkoutService.GetAddress().subscribe({
      next: (response: IAddress[]) => {
        this.addresses = response ?? [];
        this.addressesCount = this.addresses.length ?? 0;
        if (this.addressesCount === 0) {
          this.eventNumber = '100';
          this.NewAddressState();
          console.log(
            'No addresses found.',
            this.addressesCount,
            this.eventNumber
          );
          return;
        }
        if (this.StartFlag) {
          this.addressFormGroup.patchValue(this.addresses[0]);
          this.StartFlag = false;
        } else {
          this.addressFormGroup.patchValue(this.addresses[this.eventNumber]);
        }
        this.chosenAddress = this.addressFormGroup.value;
        console.log('Addresses retrieved successfully:');
        return;
      },
      error: (error) => {
        console.error('Error retrieving addresses:', error);
      },
    });
  }

  deleteAddress() {
    this.checkoutService.DeleteAddress(Number(this.eventNumber)).subscribe({
      next: (response) => {
        console.log('Address deleted successfully:', response);
        this.eventNumber = (Number(this.eventNumber) - 1).toString();
        this.NewAddressState();
        this.GetAddresses(); // Get the updated addresses
        this.ResetModificationMode();
        return;
      },
      error: (error) => {
        console.error('Error deleting address:', error);
      },
    });
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  async addressNextAction() {
    // Update formIsValid based on the current form state
    this.formIsValid = this.addressFormGroup.valid;
    console.log('the formIsValid is: ', this.formIsValid);
    if (this.formIsValid) {
      this.stepper.markComplete(this.stepIndex);
      await this.stepper.next(); // Go to next step only if the form is valid
    } else {
      // error handling
      console.error('Form is invalid, cannot proceed to next step.');
      return; // Do not proceed if the form is invalid
    }
    // the user add new address state, should always allow the user to access the Form fields, unlike the other states.
    if (this.eventNumber !== '100') {
      this.ResetModificationMode();
    }
    /*
     * First check if the form is valid
     */
    if (this.addressFormGroup.valid) {
      console.log('Addresses count:', this.addressesCount);
      /*
       * If the eventNumber is 100, it means the user wants to add a new address
       * we need to add the Address and then get the updated addresses,
       * then we need to patch the form with the new address, to get the new addressId and update the address values in frontend.
       */
      if (this.eventNumber === '100') {
        // Add new address
        this.chosenAddress = this.addressFormGroup.value;
        this.checkoutService.AddAddress(this.chosenAddress).subscribe({
          next: (response: IAddress) => {
            this.GetAddresses(); // Get the updated addresses
            this.addressFormGroup.patchValue(response); // patch the form with the new address
            //////////////////////////////Developer Environment////////////////////////////////////
            console.log(
              '..........................................................'
            );
            console.log('Address added successfully:', response);
            console.log('New Address Id:', response.id);
            console.log(
              'The Chosen Address iD is: ',
              this.addressFormGroup.value.id
            );
            console.log('The Chosen Address is: ', this.chosenAddress);
            console.log(
              'The AddressFormGroup value is: ',
              this.addressFormGroup.value
            );
            console.log('Address is valid, proceeding to next step.');
            console.log(
              '..........................................................'
            );
            //////////////////////////////Developer Environment////////////////////////////////////
            return;
          },
          error: (error) => {
            console.error('Error adding address:', error);
            return;
          },
        });
        console.log('the user add new address:', this.addressFormGroup.value);
      } else {
        /**
         * if the chosen Address is one of the Stored one, then we need to to check if the address is changed or not.
         * check if the Chosen address is changed or not
         */
        if (
          JSON.stringify(this.chosenAddress) !==
          JSON.stringify(this.addressFormGroup.value)
        ) {
          this.chosenAddress = this.addressFormGroup.value;
          const updatedAddress = this.MapToUpdatedAddress(this.chosenAddress);
          this.checkoutService.UpdateAddress(updatedAddress).subscribe({
            next: (response: IAddress) => {
              console.log('Address updated successfully:');
              this.chosenAddress = response;
              this.addresses[this.eventNumber] = this.chosenAddress; // Update the local address[];
              return;
            },
            error: (error) => {
              console.error('Error updating address:', error);
              return;
            },
          });
        }
      }
    } else {
      console.log('Address is invalid, please correct the errors.');
    }
  }

  addressBackAction() {
    this.ResetModificationMode();
    this.stepper.prev(); // Go to previous step
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
