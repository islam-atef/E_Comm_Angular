import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Register } from './register/register';
import { ActiveAccount } from './active-account/active-account';
import { Login } from './login/login';
import { ResetPassword } from './reset-password/reset-password';

const routes: Routes = [
  { path: 'Register', component: Register },
  { path: 'Active', component: ActiveAccount },
  { path: 'Sign-In', component: Login },
  { path: 'Reset-Password', component: ResetPassword },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IdentityRoutingModule {}
