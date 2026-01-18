import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { delay, finalize } from 'rxjs/operators';
import { Loading } from '../Services/loading';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
  constructor(private loadingService: Loading) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    this.loadingService.loading();
    return next.handle(req).pipe(
      delay(1000), // Optional: Add a delay to simulate loading time
      finalize(() => {
        this.loadingService.hideLoader();
      })
    );
  }
}
