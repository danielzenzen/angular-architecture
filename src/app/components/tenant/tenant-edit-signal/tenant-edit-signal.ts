import { Component, inject, OnDestroy, OnInit, signal, effect } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { TenantActions } from '../../../core/tenant/tenant.actions';
import type { Tenant } from '../../../core/tenant/tenant.model';
import { tenantsFeature, TenantState } from '../../../core/tenant/tenant.reducer';
import { TranslocoPipe } from '@jsverse/transloco';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-tenant-edit',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatError,
    TranslocoPipe,
    FormsModule,
  ],
  templateUrl: './tenant-edit-signal.html',
  styles: ``,
})
export class TenantEditSignal implements OnInit, OnDestroy {
  private store = inject(Store<TenantState>);

  form = signal({
    id: '',
    name: '',
    description: '',
    url: '',
    isActive: false,
    isRequired: false,
  });

  errors = signal<{ [key: string]: string }>({});
  tenantSubscription!: Subscription;

  ngOnInit() {
    this.tenantSubscription = this.store
      .select(tenantsFeature.selectCurrentTenant)
      .subscribe((tenant) => {
        if (tenant) {
          this.form.set({
            id: tenant.id,
            name: tenant.name,
            description: tenant.description ?? '',
            url: tenant.url,
            isActive: tenant.isActive,
            isRequired: tenant.isRequired,
          });
        }
      });
  }

  validate() {
    const value = this.form();
    const errors: { [key: string]: string } = {};
    if (!value.name) errors['name'] = 'Name is required';
    if (!value.url) errors['url'] = 'URL is required';
    else if (!/^https?:\/\//.test(value.url)) errors['url'] = 'URL must be valid';
    return errors;
  }

  submit() {
    const errors = this.validate();
    this.errors.set(errors);
    if (Object.keys(errors).length === 0) {
      const { id, name, description, url, isActive, isRequired } = this.form();
      this.store.dispatch(
        TenantActions.update({
          data: { id, changes: { name, description, url, isActive, isRequired } },
        }),
      );
    }
  }

  ngOnDestroy() {
    if (this.tenantSubscription) this.tenantSubscription.unsubscribe();
  }
}
