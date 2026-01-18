import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IdentityService } from '../identity-service';
import { ToastrService } from 'ngx-toastr';
import { RegisterAccountModel } from '../../shared/Models/IRegisterAccount';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register implements OnInit {
  formGroup: FormGroup;
  RegisterValue = new RegisterAccountModel();
  constructor(
    private formBuilder: FormBuilder,
    private _Service: IdentityService,
    private toster: ToastrService
  ) {}
  ngOnInit(): void {
    this.formValidation();
  }

  formValidation() {
    this.formGroup = this.formBuilder.group({
      userName: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(25),
        ],
      ],
      displayName: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(25),
        ],
      ],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{10,}$/
          ),
        ],
      ],
      confirmPassword: [
        '',
        [
          Validators.required,
          (control) => {
            return control.value === this.formGroup?.get('password')?.value
              ? null
              : { passwordMismatch: true };
          },
        ],
      ],
    });
  }

  get _userName() {
    return this.formGroup.get('userName');
  }

  get _displayName() {
    return this.formGroup.get('displayName');
  }

  get _email() {
    return this.formGroup.get('email');
  }

  get _password() {
    return this.formGroup.get('password');
  }

  get _confirmPassword() {
    return this.formGroup.get('confirmPassword');
  }

  Submit() {
    if (this.formGroup.valid) {
      this.RegisterValue.userName = this.formGroup.get('userName')?.value;
      this.RegisterValue.displayName = this.formGroup.get('displayName')?.value;
      this.RegisterValue.userEmail = this.formGroup.get('email')?.value;
      this.RegisterValue.userPassword = this.formGroup.get('password')?.value;
      this._Service.register(this.RegisterValue).subscribe({
        next: (data) => {
          console.log(data);
          this.toster.success(
            'User Registered Successfully,\nPlease Confirm Your Account',
            'Success'.toUpperCase()
          );
        },
        error: (err: any) => {
          console.log(err);
          this.toster.error(
            err.error.message ?? 'Something Went Wrong',
            'Error'.toUpperCase()
          );
        },
      });
    }
  }
}
