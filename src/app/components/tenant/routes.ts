import type { Routes } from '@angular/router';
import { TenantCreate } from './tenant-create/tenant-create';
import { TenantDetail } from './tenant-detail/tenant-detail';
import { TenantEdit } from './tenant-edit/tenant-edit';
import { TenantEditSignal } from './tenant-edit-signal/tenant-edit-signal';
import { TenantOverview } from './tenant-overview/tenant-overview';

export const TenantRoutes: Routes = [
  {
    path: '',
    component: TenantOverview,
  },
  {
    path: 'create',
    component: TenantCreate,
  },
  {
    path: ':id',
    component: TenantDetail,
  },
  {
    path: ':id/edit-reactive',
    component: TenantEdit,
  },
  {
    path: ':id/edit-signal',
    component: TenantEditSignal,
  },
];
