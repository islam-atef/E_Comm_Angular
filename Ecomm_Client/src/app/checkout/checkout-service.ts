import { Injectable } from '@angular/core';
import e from 'express';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpParams } from '@angular/common/http';
import { IUserInfo } from '../shared/Models/IUserInfo';
import { IAddress, IUpdatedAddress } from '../shared/Models/IAddress';
import { ICreateOrder } from '../shared/Models/IOrder';
import { IDeliveryMethod } from '../shared/Models/IDelivery';

@Injectable({
  providedIn: 'root',
})
export class CheckoutService {
  BasketBaseUrl: string = environment.BasketUrl;
  AccountBaseUrl: string = environment.IdentityUrl;
  UserInfoBaseUrl: string = environment.UserInfo;
  DelivaryDetailsUrl: string = environment.DelivaryDetailsUrl;
  constructor(private http: HttpClient) {}
  ///////////////////////////////////////////////////////////////////////////////////////
  GetDeliveryMethods() {
    return this.http.get<IDeliveryMethod[]>(
      this.DelivaryDetailsUrl + 'GetDeliveryMethods'
    );
  }
  ///////////////////////////////////////////////////////////////////////////////////////
  UpdateAddress(address: IUpdatedAddress) {
    return this.http.put(this.UserInfoBaseUrl + '/UpdateAddress', address);
  }
  AddAddress(address: IAddress) {
    return this.http.post(this.UserInfoBaseUrl + '/AddAddress', address);
  }
  GetAddress() {
    return this.http.get(this.UserInfoBaseUrl + '/GetAddress');
  }
  DeleteAddress(addressIndex: number) {
    return this.http.delete(
      `${this.UserInfoBaseUrl}/DeleteAddress/${addressIndex}`
    );
  }
  ///////////////////////////////////////////////////////////////////////////////////////
  GetUserInfo() {
    return this.http.get(this.UserInfoBaseUrl + '/GetUserInfo');
  }
  UpdateUserInfo(userInfo: IUserInfo) {
    return this.http.put(this.UserInfoBaseUrl + '/UpdateUserInfo', userInfo);
  }
  ///////////////////////////////////////////////////////////////////////////////////////
}
