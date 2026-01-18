import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../Services/authentication-service';
import { inject } from '@angular/core';
import { map } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthenticationService);
  const router = inject(Router);

  return authService.isLoggedIn$.pipe(
    map((isLoggedIn) => {
      if (isLoggedIn) {
        return true;
      } else {
        router.navigate(['/Account/Sign-In/']);
        return false;
      }
    })
  );
};
