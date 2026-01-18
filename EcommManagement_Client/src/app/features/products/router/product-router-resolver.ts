import { ResolveFn } from '@angular/router';

export const productRouterResolver: ResolveFn<boolean> = (route, state) => {
  return true;
};
