import type { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { TenantRoutes } from './components/tenant/routes';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
      {
        path: 'tenant',
        children: TenantRoutes,
      },
    ],
  },
];
