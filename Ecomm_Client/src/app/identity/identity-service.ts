import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { ActiveAccountModule } from '../shared/Models/IActiveAccount';
import { ResetPasswordModel } from '../shared/Models/IResetPassword';
import { Register } from './register/register';
import { RegisterAccountModel } from '../shared/Models/IRegisterAccount';
import { ILoginModel } from '../shared/Models/ILogin';

@Injectable({
  providedIn: 'root',
})
export class IdentityService {
  constructor(private http: HttpClient) {}

  baseUrl = environment.IdentityUrl;

  login(model: ILoginModel) {
    return this.http.post(this.baseUrl + 'Login', model);
  }

  forgetPassword(email: string) {
    return this.http.get(this.baseUrl + 'Forget-Password-Send-Email', {
      params: { email },
    });
  }

  resetPassword(model: ResetPasswordModel) {
    return this.http.post(this.baseUrl + 'Reset-Password', model);
  }

  register(model: RegisterAccountModel) {
    return this.http.post(this.baseUrl + 'Register/', model);
  }

  activeAccount(model: ActiveAccountModule) {
    return this.http.post(this.baseUrl + 'Account-Activation', model);
  }
}
