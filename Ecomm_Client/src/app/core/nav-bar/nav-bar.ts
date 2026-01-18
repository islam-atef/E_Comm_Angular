import { Component, OnInit } from '@angular/core';
import { BasketService } from '../../basket/basket-services';
import e from 'express';
import { Observable } from 'rxjs';
import { IBasket } from '../../shared/Models/IBasket';
import { AuthenticationService } from '../../shared/Services/authentication-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-nav-bar',
  standalone: false,
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar implements OnInit {
  constructor(
    private _BasketService: BasketService,
    private loginService: AuthenticationService,
    private route: Router,
    private toster: ToastrService
  ) {}
  ItemCount$: Observable<IBasket>;
  ngOnInit(): void {
    const basketId = localStorage.getItem('basketID'); // i store the basket Id in the local Storage as "basket".
    this._BasketService.GetBasket(basketId).subscribe({
      next: (value) => {
        this.ItemCount$ = this._BasketService.basket$;
        this._BasketService.basket$.subscribe({
          next: (basket) => {
            const itemCount = basket?.items?.length ?? 0;
            console.log(
              `The basket ID is: ${basketId}, and the item count is: ${itemCount}`
            );
          },
        });
        console.log(value);
      },
      error: (err) => console.log(err),
    });
  }

  // This is used to toggle the dropdown menu visibility
  // It is initialized to false, meaning the dropdown is hidden by default
  // When the ToggleDropdown method is called, it toggles the visibility state
  // This allows the dropdown menu to be shown or hidden when the user clicks on it
  // The dropdown menu contains links for Register, Login, and My Orders
  // The visibility state is used in the template to conditionally display the dropdown menu
  visible = false;
  ToggleDropdown() {
    this.visible = !this.visible;
  }

  checkLoginStatus(): boolean {
    let isLoggedIn: boolean;
    this.loginService.isLoggedIn$.subscribe({
      next: (status) => {
        isLoggedIn = status;
      },
    });
    return isLoggedIn;
  }

  Logout() {
    this.loginService.logout();
    this.toster.success('Logout Successfully', 'Success');
    this.route.navigateByUrl('/');
  }
}
