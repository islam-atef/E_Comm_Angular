import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  BrowserModule,
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { CoreModule } from './core/core-module';
import { SharedModule } from './shared/shared-module';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withInterceptorsFromDi,
  withFetch,
} from '@angular/common/http';
import { Shop } from './shop/shop';
import { ShopModule } from './shop/shop-module';
import { Home } from './home/home';
import { HomeModule } from './home/home-module';
import { RouterLink } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner'; // NgxSpinnerModule for loading indicators, used to show loading spinners in the application.
import { ToastrModule } from 'ngx-toastr'; // ToastrModule for toast notifications
import { LoaderInterceptor } from './core/Interceptor/loader.interceptor';
import { Stepper } from './checkout/stepper/stepper'; // Adjust the path as needed
import { credentialsInterceptor } from './core/Interceptor/credentials-interceptor';

@NgModule({
  declarations: [App],
  imports: [
    BrowserModule, // BrowserModule for browser-specific functionalities, it is required for any Angular application running in a browser.
    AppRoutingModule, // AppRoutingModule for application-wide routing configuration, it is the main routing module.
    CoreModule, // CoreModule for core services and components, which are singleton and used across the application.
    HomeModule, // HomeModule for the home page, which contains the Home component and its related functionality.
    RouterLink, // RouterLink for navigation, used to create links to different routes in the application.
    NgxSpinnerModule, // NgxSpinnerModule for loading indicators, used to show loading spinners in the application.
    ToastrModule.forRoot({
      // ToastrModule for toast notifications, used to display messages to the user.
      timeOut: 2000, // Duration for which the toast will be visible
      positionClass: 'toast-top-right', // Position of the toast on the screen
      preventDuplicates: true, // Prevent duplicate toasts from being shown
      closeButton: true, // Show a close button on the toast
    }),
  ],
  providers: [
    provideClientHydration(),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptor, multi: true }, // HTTP_INTERCEPTORS for intercepting HTTP requests, used to add custom behavior
    {
      provide: HTTP_INTERCEPTORS,
      useClass: credentialsInterceptor,
      multi: true,
    }, // credentialsInterceptor for handling credentials in HTTP requests
  ],
  bootstrap: [App],
})
export class AppModule {}
