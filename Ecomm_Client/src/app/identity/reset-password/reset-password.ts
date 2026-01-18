import { Component, OnInit } from '@angular/core';
import { ResetPasswordModel } from '../../shared/Models/IResetPassword';
import { IdentityService } from '../identity-service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
})
export class ResetPassword implements OnInit {
  ResetPasswordValue = new ResetPasswordModel();
  formGroup: FormGroup;
  constructor(
    private _Service: IdentityService,
    private toster: ToastrService,
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.ResetPasswordValue.userEmail = params['email'];
      this.ResetPasswordValue.resetPWToken = params['code'];
    });
    this.FormValidation();
  }

  FormValidation() {
    this.formGroup = this.formBuilder.group({
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/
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

  get _password() {
    return this.formGroup.get('password');
  }

  get _confirmPassword() {
    return this.formGroup.get('confirmPassword');
  }

  Submit() {
    if (this.formGroup.valid) {
      this.ResetPasswordValue.userPassword = this._password?.value;
      this._Service.resetPassword(this.ResetPasswordValue).subscribe({
        next: (data) => {
          console.log(data);
          this.toster.success('Password Reset Successfully', 'Success');
          this.formGroup.reset();
          this.router.navigate(['Login']);
        },
        error: (err) => {
          console.log(err);
          this.toster.error(
            err.error.message ?? 'Something Went Wrong',
            'Error'
          );
        },
      });
    }
  }
}
