import { AfterViewInit, Component } from '@angular/core';
import { ActiveAccountModule } from '../../shared/Models/IActiveAccount';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { IdentityService } from '../identity-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-active-account',
  standalone: false,
  templateUrl: './active-account.html',
  styleUrl: './active-account.scss',
})
export class ActiveAccount implements AfterViewInit {
  activationParam = new ActiveAccountModule();
  constructor(
    private route: ActivatedRoute,
    private _Service: IdentityService,
    private toster: ToastrService,
    private router: Router
  ) {}
  ngAfterViewInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.activationParam.userEmail = params['email'];
      this.activationParam.activationToken = params['code'];
    });
    this._Service.activeAccount(this.activationParam).subscribe({
      next: (data) => {
        console.log(data);
        this.toster.success('Account Activated Successfully', 'Success');
        this.router.navigateByUrl('/Account/Sign-In');
      },
      error: (err) => {
        console.log(err);
        this.toster.error(err.error.message ?? 'Something Went Wrong', 'Error');
      },
    });
  }
}
