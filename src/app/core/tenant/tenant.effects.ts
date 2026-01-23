import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { TenantActions } from './tenant.actions';
import { TenantService } from './tenant.service';

@Injectable()
export class TenantEffects {
  actions$ = inject(Actions);
  service = inject(TenantService);
  notification = inject(MatSnackBar);

  loadTenants$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(TenantActions.load),
      switchMap(() => {
        return this.service.load().pipe(
          map((data) => TenantActions.loadSuccess({ data })),
          catchError((error) => {
            this.notification.open('Failed to load tenants', 'Close', { duration: 3000 });
            return of(TenantActions.loadFailure({ error }));
          }),
        );
      }),
    );
  });

  setQueryParams$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(TenantActions.setQueryParams),
      switchMap(({ params }) => {
        return of(TenantActions.load());
      }),
    );
  });

  constructor() {}
}
