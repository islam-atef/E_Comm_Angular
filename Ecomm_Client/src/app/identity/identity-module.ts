import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IdentityRoutingModule } from './identity-routing-module';
import { Register } from './register/register';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActiveAccount } from './active-account/active-account';
import { Login } from './login/login';
import { ResetPassword } from './reset-password/reset-password';

@NgModule({
  declarations: [Register, ActiveAccount, Login, ResetPassword],
  imports: [
    CommonModule,
    IdentityRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
})
export class IdentityModule {}
