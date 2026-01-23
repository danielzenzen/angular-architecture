import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { type Observable, of } from 'rxjs';
import type { PagedResult } from '../shared/models/pagedResult.interface';
import type { QueryParams } from '../shared/models/queryParams.interface';
import type { Tenant } from './tenant.model';
import type { TenantState } from './tenant.reducer';

@Injectable({
  providedIn: 'root',
})
export class TenantService {
  http = inject(HttpClient);
  tenant = inject(Store<TenantState>);
  queryParams$: Observable<QueryParams> = of({});

  constructor() {}

  load(): Observable<PagedResult<Tenant>> {
    return this.http.get<PagedResult<Tenant>>('/api/tenants');
  }
}
