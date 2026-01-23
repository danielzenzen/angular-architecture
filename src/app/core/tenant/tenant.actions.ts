import type { Update } from '@ngrx/entity';
import { createActionGroup, emptyProps, props } from '@ngrx/store';
import type { PagedResult } from '../shared/models/pagedResult.interface';
import type { Tenant, TenantCreate } from './tenant.model';

export const TenantActions = createActionGroup({
  source: 'Tenant/API',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ data: PagedResult<Tenant> }>(),
    'Load Failure': props<{ error: unknown }>(),

    Create: props<{ data: TenantCreate }>(),
    'Create Success': props<{ data: Tenant }>(),
    'Create Failure': props<{ error: unknown }>(),

    Update: props<{ data: Update<Tenant> }>(),
    'Update Success': props<{ data: Tenant }>(),
    'Update Failure': props<{ error: unknown }>(),

    Delete: props<{ id: string }>(),
    'Delete Success': props<{ id: string }>(),
    'Delete Failure': props<{ error: unknown }>(),

    'Set Query Params': props<{ params: any }>(),

    'Reset Query Params': emptyProps(),

    Clear: emptyProps(),
  },
});
