import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { select, Store } from '@ngrx/store';
import { AuthConfig, OAuthErrorEvent, OAuthService, OAuthSuccessEvent } from 'angular-oauth2-oidc';
import { filter, first, Observable, of } from 'rxjs';
import { AuthState } from './auth.reducer';
import { AuthActions } from './auth.actions';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  oAuthConfig: AuthConfig = {};

  private httpClient = inject(HttpClient);
  private oAuthService = inject(OAuthService);
  private store = inject(Store<AuthState>);

  constructor() {
    this.oAuthService.events.subscribe((event) => {
      if (
        event instanceof OAuthSuccessEvent &&
        this.oAuthService.getAccessToken() &&
        this.oAuthService.hasValidAccessToken()
      ) {
        this.store.dispatch(AuthActions.logInSuccess({ data: this.oAuthService.getAccessToken() }));
      }
      if (event instanceof OAuthErrorEvent) {
        return this.store.dispatch(AuthActions.logInFailure({ error: 'No token found' }));
      }
    });
  }

  private async setOAuthConfig() {
    const customQueryParams: any = { redirect: location.pathname };
    this.oAuthConfig = {
      issuer: 'https://your-auth-server.com',
      redirectUri: window.location.origin,
      clientId: 'your-client-id',
      scope: 'your-scope',
      responseType: 'code',
      customQueryParams,
      postLogoutRedirectUri: window.location.origin,
      tokenEndpoint: 'https://your-auth-server.com/token',
    };
  }

  async logIn(): Promise<void> {
    await this.setOAuthConfig();
    this.oAuthService.configure(this.oAuthConfig);
    this.oAuthService.loadDiscoveryDocumentAndLogin();
  }

  logOut(): void {
    this.oAuthService.logOut();
  }

  isLoggedIn(): Observable<boolean> {
    return of(this.oAuthService.hasValidAccessToken());
  }

  getCurrentUser(): Observable<unknown> {
    // TODO: Check your endpoint for getting the current user info
    return of({});
  }

  getPermissions(): Observable<string[]> {
    // TODO: Check your endpoint for getting the user permissions
    return of([]);
  }
}
