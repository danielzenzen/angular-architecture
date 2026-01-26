import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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

@Component({
  selector: 'app-tenant-edit',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatError,
    TranslocoPipe,
  ],
  templateUrl: './tenant-edit.html',
  styles: ``,
})
export class TenantEdit implements OnInit, OnDestroy {
  private store = inject(Store<TenantState>);

  tenant$!: Observable<Tenant | null | undefined>;
  tenantSubscription!: Subscription;

  form!: FormGroup;

  ngOnInit() {
    this.initForm();
    // Example: prefill with first tenant (replace with actual selection logic)
    this.tenant$ = this.store.select(tenantsFeature.selectCurrentTenant);
    this.tenantSubscription = this.tenant$.subscribe((tenant) => {
      if (tenant) {
        this.patchForm(tenant);
      }
    });
  }

  initForm() {
    this.form = new FormGroup({
      name: new FormControl(''),
      description: new FormControl(''),
      url: new FormControl('', [Validators.pattern(/^https?:\/\//)]),
      isActive: new FormControl(false),
      isRequired: new FormControl(false),
    });
  }

  patchForm(tenant: Tenant) {
    this.form.patchValue(tenant);
  }

  submit() {
    if (this.form.valid) {
      this.store.dispatch(
        TenantActions.update({ data: { id: this.form.value.id, changes: this.form.value } }),
      );
    } else {
      this.form.markAllAsTouched();
    }
  }

  ngOnDestroy() {
    // Add any necessary cleanup here, such as unsubscribing from observables
    this.tenantSubscription.unsubscribe();
  }
}
