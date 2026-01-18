import { Injectable, NgZone, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  BehaviorSubject,
  catchError,
  debounceTime,
  finalize,
  fromEvent,
  map,
  Observable,
  of,
  shareReplay,
} from 'rxjs';
import { AuthState, SessionInfo } from '../../../shared/models/IAuthentication';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  baseUrl = environment.IdentityUrl;
  // lastCheck is used to store the timestamp of the last authentication check
  private lastCheck = 0;
  // inFlight is used to prevent multiple simultaneous requests
  private inFlight = false;
  // refreshTimerId is used to store the timer ID for the auto-refresh
  private refreshTimerId: any = null;
  // state$ is used to store the current authentication state
  private state$ = new BehaviorSubject<AuthState>({ status: 'unknown' });

  readonly authState$ = this.state$.asObservable().pipe(shareReplay(1));
  readonly isLoggedIn$ = this.authState$.pipe(
    map((s) => s.status === 'authenticated')
  );

  constructor(
    private http: HttpClient,
    private zone: NgZone,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Only run browser-specific logic when running in the browser
    if (isPlatformBrowser(this.platformId)) {
      // 1) check once at app start (browser only)
      this.refreshSession().subscribe();

      // when the visibility of the page changes (e.g. user switches tabs)
      fromEvent(document, 'visibilitychange')
        .pipe(debounceTime(200))
        .subscribe(() => {
          if (document.visibilityState === 'visible') this.refreshIfStale();
        });
    }
  }
  refreshSession(force = false): Observable<AuthState> {
    // throttle to at most once every 15s unless forced
    const now = Date.now();
    if (!force && now - this.lastCheck < 15_000) {
      return of(this.state$.value);
    }
    if (this.inFlight) return of(this.state$.value);
    this.inFlight = true;

    return this.http
      .get<SessionInfo>(this.baseUrl + 'Check-Authentication')
      .pipe(
        map((s) => {
          if (s?.authenticated) {
            const exp = s.tokenExp ? new Date(s.tokenExp) : undefined;
            const next: AuthState = {
              status: 'authenticated',
              userId: s.userId ?? '',
              roles: s.roles ?? [],
              exp,
            };
            this.setState(next);
            this.scheduleAutoRefresh(exp);
            return next;
          } else {
            const next: AuthState = { status: 'unauthenticated' };
            this.setState(next);
            this.clearAutoRefresh();
            return next;
          }
        }),
        catchError(() => {
          const next: AuthState = { status: 'unauthenticated' };
          this.setState(next);
          this.clearAutoRefresh();
          return of(next);
        }),
        finalize(() => {
          this.inFlight = false;
          this.lastCheck = Date.now();
        }),
        shareReplay(1)
      );
  }

  logout() {
    // localStorage.removeItem('token');
    return this.http.post(this.baseUrl + 'Logout', {}).subscribe({
      next: (nextValue) => {
        this.setState({ status: 'unauthenticated' });
        this.clearAutoRefresh();
        console.log(nextValue);
      },
    });
  }

  private clearAutoRefresh() {
    if (this.refreshTimerId) {
      clearTimeout(this.refreshTimerId);
      this.refreshTimerId = null;
    }
  }

  private refreshIfStale() {
    // Check every 3 minutes
    if (Date.now() - this.lastCheck > 10_000) {
      this.refreshSession(true).subscribe();
    }
  }

  private setState(s: AuthState) {
    this.state$.next(s);
  }

  private scheduleAutoRefresh(exp?: Date) {
    this.clearAutoRefresh();
    if (!exp) return;
    const ms = exp.getTime() - Date.now() - 60_000; // minute before token expiration
    const due = Math.max(ms, 30_000); // minimum 30s
    this.zone.runOutsideAngular(() => {
      this.refreshTimerId = setTimeout(() => {
        this.zone.run(() => this.refreshSession(true).subscribe());
      }, due);
    });
  }
}
