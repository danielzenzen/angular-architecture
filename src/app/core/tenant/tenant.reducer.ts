import { createEntityAdapter, type EntityAdapter, type EntityState } from '@ngrx/entity';
import { createFeature, createReducer, createSelector, on } from '@ngrx/store';
import { initialQueryParams, type QueryParams } from '../shared/models/queryParams.interface';
import { TenantActions } from './tenant.actions';
import type { Tenant } from './tenant.model';

export const tenantsFeatureKey = 'tenants';

export interface TenantState extends EntityState<Tenant> {
  selectedTenantId: string | null;
  isLoading: boolean;
  queryParams: QueryParams;
  total: number;
}

export const tenantAdapter: EntityAdapter<Tenant> = createEntityAdapter<Tenant>();

export const initialState: TenantState = tenantAdapter.getInitialState({
  selectedTenantId: null,
  isLoading: false,
  queryParams: initialQueryParams,
  total: 0,
});

export const reducer = createReducer(
  initialState,

  on(TenantActions.load, (state) => ({
    ...state,
    isLoading: true,
  })),
  on(TenantActions.loadSuccess, (state, { data }) =>
    tenantAdapter.setAll(data.items, {
      ...state,
      isLoading: false,
      total: data.total,
    }),
  ),
  on(TenantActions.loadFailure, (state) => ({
    ...state,
    isLoading: false,
  })),

  on(TenantActions.setQueryParams, (state, { params }) => ({
    ...state,
    queryParams: params,
  })),

  on(TenantActions.resetQueryParams, (state) => ({
    ...state,
    queryParams: initialQueryParams,
  })),
);

export const tenantsFeature = createFeature({
  name: tenantsFeatureKey,
  reducer,
  extraSelectors: ({ selectTenantsState }) => ({
    ...tenantAdapter.getSelectors(selectTenantsState),
    selectCurrentTenant: createSelector(selectTenantsState, (state) =>
      state.selectedTenantId ? state.entities[state.selectedTenantId] : null,
    ),
  }),
});
