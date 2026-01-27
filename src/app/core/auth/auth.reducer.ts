import { createFeature, createReducer, on } from '@ngrx/store';
import { AuthActions } from './auth.actions';

export const authFeatureKey = 'auth';

export interface AuthState {
  isLoading: boolean;
  accessToken: string;
  isSignedIn: boolean;
  currentUser: unknown;
  permissions: string[];
  redirectUrl: string | undefined;
}

export const initialAuthState: AuthState = {
  isLoading: false,
  accessToken: '',
  isSignedIn: false,
  currentUser: null,
  permissions: [],
  redirectUrl: undefined,
};

export const authReducer = createReducer(
  initialAuthState,

  on(AuthActions.logIn, (state) => ({ ...state, isLoading: true })),
  on(AuthActions.logInSuccess, (state, action) => ({
    ...state,
    accessToken: action.data as string,
    isSignedIn: true,
  })),
  on(AuthActions.logInFailure, (state) => ({
    ...state,
    isLoading: false,
    accessToken: '',
    isSignedIn: false,
  })),

  on(AuthActions.logOut, (state) => ({ ...state, isLoading: true })),
  on(AuthActions.logOutSuccess, () => ({ ...initialAuthState })),
  on(AuthActions.logOutFailure, (state) => ({ ...state, isLoading: false })),

  on(AuthActions.getCurrentUser, (state) => ({ ...state, isLoading: true })),
  on(AuthActions.getCurrentUserSuccess, (state, action) => ({
    ...state,
    isLoading: false,
    currentUser: action.user,
  })),
  on(AuthActions.getCurrentUserFailure, (state) => ({ ...state, isLoading: false })),

  on(AuthActions.getPermissions, (state) => ({ ...state, isLoading: true })),
  on(AuthActions.getPermissionsSuccess, (state, action) => ({
    ...state,
    isLoading: false,
    permissions: action.permissions,
  })),
  on(AuthActions.getPermissionsFailure, (state) => ({ ...state, isLoading: false })),

  on(AuthActions.clearPermissions, (state) => ({ ...state, permissions: [] })),

  on(AuthActions.setRedirectURL, (state, action) => ({ ...state, redirectUrl: action.url })),
  on(AuthActions.clearRedirectURL, (state) => ({ ...state, redirectUrl: undefined })),
);

export const authFeature = createFeature({
  name: authFeatureKey,
  reducer: authReducer,
});
