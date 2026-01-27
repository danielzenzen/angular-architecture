import { createActionGroup, emptyProps, props } from '@ngrx/store';

export const AuthActions = createActionGroup({
  source: 'Auth',
  events: {
    logIn: emptyProps(),
    'logIn Success': props<{ data: unknown }>(),
    'logIn Failure': props<{ error: unknown }>(),

    logOut: emptyProps(),
    'logOut Success': emptyProps(),
    'logOut Failure': props<{ error: unknown }>(),

    'Get Current User': emptyProps(),
    'Get Current User Success': props<{ user: unknown }>(),
    'Get Current User Failure': props<{ error: unknown }>(),

    'Get Permissions': emptyProps(),
    'Get Permissions Success': props<{ permissions: string[] }>(),
    'Get Permissions Failure': props<{ error: unknown }>(),

    'Clear Permissions': emptyProps(),

    'Set Redirect URL': props<{ url: string }>(),
    'Clear Redirect URL': emptyProps(),

    'Clear All Auth Data': emptyProps(),
  },
});
