import { CanActivateFn, Router } from '@angular/router';

import { inject } from '@angular/core';
import { map } from 'rxjs';
import { AuthenticationService } from '../../services/authentication/auth-service';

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
