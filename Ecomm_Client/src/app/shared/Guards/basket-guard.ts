import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BasketService } from '../../basket/basket-services';
import { of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export const basketGuard: CanActivateFn = (route, state) => {
  const basket = inject(BasketService);
  const router = inject(Router);
  let basketId = localStorage.getItem('basketID');

  if (!basketId || basketId === '' || basketId === 'undefined') {
    router.navigateByUrl('/Shop');
    return false;
  }
  return basket.GetBasket(basketId).pipe(
    map((value) => {
      if (!value || value.items.length === 0) {
        router.navigateByUrl('/Shop');
        return false;
      } else {
        return true;
      }
    }),
    catchError((err) => {
      console.log(err);
      router.navigateByUrl('/Shop');
      return of(false);
    })
  );
};
