import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, concatMap, switchMap, tap } from 'rxjs/operators';
import { Observable, EMPTY, of } from 'rxjs';
import { AuthActions } from './auth.actions';
import { AuthService } from './auth.service';
import { Store } from '@ngrx/store';

@Injectable()
export class AuthEffects {
  actions$ = inject(Actions);
  authService = inject(AuthService);
  store = inject(Store);

  logIn$ = createEffect(
    (): any => {
      return this.actions$.pipe(
        ofType(AuthActions.logIn),
        switchMap(async () => {
          await this.authService.logIn();
          return of(true);
        }),
      );
    },
    { dispatch: false },
  );

  logInSuccess$ = createEffect(
    (): any => {
      return this.actions$.pipe(
        ofType(AuthActions.logInSuccess),
        switchMap(() => {
          this.store.dispatch(AuthActions.getCurrentUser());
          return of(true);
        }),
      );
    },
    { dispatch: false },
  );

  logout$ = createEffect((): any => {
    return this.actions$.pipe(
      ofType(AuthActions.logOut),
      tap(() => {
        this.authService.logOut();
        return this.store.dispatch(AuthActions.clearAllAuthData());
      }),
    );
  });

  getPermissions$ = createEffect((): any => {
    return this.actions$.pipe(
      ofType(AuthActions.getPermissions),
      switchMap(() =>
        this.authService.getPermissions().pipe(
          map((permissions) => AuthActions.getPermissionsSuccess({ permissions })),
          catchError((error) => of(AuthActions.getPermissionsFailure({ error }))),
        ),
      ),
    );
  });

  constructor() {}
}
