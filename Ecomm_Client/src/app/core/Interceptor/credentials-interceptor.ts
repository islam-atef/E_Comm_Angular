import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})

/*
 * credentialsInterceptor for handling credentials in HTTP requests, ensures that credentials are sent with the request. "Cookies, HTTP
 *  authentication, and client-side SSL certificates are all examples of credentials.
 */
export class credentialsInterceptor implements HttpInterceptor {
  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    req = req.clone({
      withCredentials: true, // Ensure credentials are sent with the request
    });
    return next.handle(req);
  }
}
