import { ResolveFn } from '@angular/router';

export const categoryRoutesResolver: ResolveFn<boolean> = (route, state) => {
  return true;
};
