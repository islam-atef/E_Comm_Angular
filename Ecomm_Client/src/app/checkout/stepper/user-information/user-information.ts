import { Component, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { CheckoutService } from '../../checkout-service';
import { IUserInfo } from '../../../shared/Models/IUserInfo';
import {
  distinctUntilChanged,
  elementAt,
  filter,
  Subject,
  takeUntil,
} from 'rxjs';
import { StepperService } from '../stepper-service';

@Component({
  selector: 'app-user-information',
  standalone: false,
  templateUrl: './user-information.html',
  styleUrl: './user-information.scss',
})
export class UserInformation implements OnInit, OnDestroy {
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  private stepper = inject(StepperService);
  private destroy$ = new Subject<void>();
  readonly stepIndex = 0; // this component's step index
  private formIsValid = false;
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  @Input({ required: true }) UserInfoFormGroup!: FormGroup;

  UserInfo: IUserInfo = {
    email: '',
    fullname: '',
    first_PhoneNumber: '',
    second_PhoneNumber: '',
  };

  ModifyState = true; // Initially read-only

  BuyerPhone = '';
  first_PhoneNumber = '';
  second_PhoneNumber = '';

  checkoutService = inject(CheckoutService);
  IsChecked: false;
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
        console.log('user-info Component Initialized');
        // Fetch user info when this step is active
        this.GetUserInfo();
      });

    // Set validator for this step
    this.stepper.setValidator(this.stepIndex, () => this.formIsValid);
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  private ensureControls() {
    const addIfMissing = (name: string) => {
      if (!this.UserInfoFormGroup.get(name)) {
        this.UserInfoFormGroup.addControl(name, new FormControl(''));
      }
    };
    addIfMissing('fullname');
    addIfMissing('email');
    addIfMissing('first_PhoneNumber');
    addIfMissing('second_PhoneNumber');
  }

  GetUserInfo() {
    return this.checkoutService.GetUserInfo().subscribe({
      next: (value: IUserInfo) => {
        this.UserInfo = value;

        // Patch values on the existing form
        this.UserInfoFormGroup.setValue(
          {
            fullname: this.UserInfo.fullname ?? '',
            email: this.UserInfo.email ?? '',
            first_PhoneNumber: this.UserInfo.first_PhoneNumber ?? '',
            second_PhoneNumber: this.UserInfo.second_PhoneNumber ?? '',
          },
          { emitEvent: false }
        );

        // Keep pristine/read-only state after programmatic update
        this.UserInfoFormGroup.markAsPristine();
        this.UserInfoFormGroup.updateValueAndValidity({ emitEvent: false });

        console.log('UserInfo:', this.UserInfo);
        console.log(
          'UserInfoFormGroup (raw):',
          this.UserInfoFormGroup.getRawValue()
        );
      },
      error: (err) => {
        console.error('GetUserInfo error', err);
      },
    });
  }

  // Only toggle enable/disable; do not replace the form instance
  public toggleEdit(ev: Event): void {
    this.ModifyState = !this.ModifyState;
    console.log('ModifyState:', this.ModifyState);
  }

  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  nextAction() {
    // Update formIsValid based on the current form state
    this.formIsValid = this.UserInfoFormGroup.valid;
    console.log('the formIsValid is: ', this.formIsValid);
    if (this.formIsValid) {
      this.stepper.markComplete(this.stepIndex);
      this.stepper.next(); // Move to next step only if the form is valid
    } else {
      // error handling
      console.error('Form is invalid, cannot proceed to next step.');
      return; // Do not proceed if the form is invalid
    }
    this.IsChecked = false;
    this.ModifyState = true; // Reset to read-only after next action
    // check if the UserInfo Changed
    if (
      this.UserInfo.fullname ===
        this.UserInfoFormGroup.get('fullname')?.value &&
      this.UserInfo.first_PhoneNumber ===
        this.UserInfoFormGroup.get('first_PhoneNumber')?.value &&
      this.UserInfo.second_PhoneNumber ===
        this.UserInfoFormGroup.get('second_PhoneNumber')?.value
    ) {
      console.log('No changes detected');
      return; // No changes, skip update
    } else {
      // Update the UserInfo object with the form values
      this.UserInfo.fullname = this.UserInfoFormGroup.get('fullname')?.value;
      this.UserInfo.email = this.UserInfoFormGroup.get('email')?.value;
      this.UserInfo.first_PhoneNumber =
        this.UserInfoFormGroup.get('first_PhoneNumber')?.value;
      this.UserInfo.second_PhoneNumber =
        this.UserInfoFormGroup.get('second_PhoneNumber')?.value;

      console.log('the UserInfo before update is: ', this.UserInfo);

      this.checkoutService.UpdateUserInfo(this.UserInfo).subscribe({
        next: (value: IUserInfo) => {
          console.log('UpdateUserInfo:', value);
        },
        error: (err) => {
          console.error('UpdateUserInfo error', err);
        },
      });
    }
  }
  ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
}
