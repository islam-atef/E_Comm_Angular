import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { IdentityService } from '../identity-service';
import { Router } from '@angular/router';
import { ILoginModel } from '../../shared/Models/ILogin';
import { AuthenticationService } from '../../shared/Services/authentication-service';
import { RoutingService } from '../../shared/Services/routing-service';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  formGroup: FormGroup;
  formValue = new ILoginModel();
  emailModel: string = '';
  constructor(
    private _Service: IdentityService,
    private toster: ToastrService,
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthenticationService,
    private routingService: RoutingService
  ) {}

  ngOnInit(): void {
    this.FormValidation();
    this.formGroup.clearValidators();
  }

  FormValidation() {
    this.formGroup = this.formBuilder.group({
      userAccount: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }
  get _userAccount() {
    return this.formGroup.get('userAccount');
  }
  get _password() {
    return this.formGroup.get('password');
  }

  /**
   * This function is used to log in the user.
   * It checks if the form is valid then sends a request to the server
   * If the request is successful, it will navigate to the home page
   * If the request is not successful, it will show an error message
   */
  Login() {
    if (this.formGroup.valid) {
      this.formValue.userName = this.formGroup.value.userAccount;
      this.formValue.userEmail = this.formGroup.value.userAccount;
      this.formValue.userPassword = this.formGroup.value.password;
      this._Service.login(this.formValue).subscribe({
        next: (data) => {
          console.log(data);
          this.toster.success('Login Successfully', 'Success');
          this.authService.refreshSession(true).subscribe();
          if (this.routingService.isRoutingEnabled) {
            this.router.navigateByUrl('/');
          }
          this.routingService.enableRouting();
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

  ForgetPassword() {
    this._Service.forgetPassword(this.emailModel).subscribe({
      next: (data) => {
        console.log(data);
        this.toster.success('Email Sent Successfully', 'Success');
      },
      error: (err) => {
        console.log(err);
        this.toster.error(err.error.message ?? 'Something Went Wrong', 'Error');
      },
    });
  }
}
