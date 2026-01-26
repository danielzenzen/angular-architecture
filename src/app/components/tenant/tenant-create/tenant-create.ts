import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatError, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Store } from '@ngrx/store';
import { TenantActions } from '../../../core/tenant/tenant.actions';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-tenant-create',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule,
    MatButtonModule,
    MatError,
    TranslocoPipe,
  ],
  templateUrl: './tenant-create.html',
  styles: ``,
})
export class TenantCreate {
  private store = inject(Store);

  form = signal({
    name: '',
    description: '',
    url: '',
    isActive: false,
    isRequired: false,
  });

  errors = signal<{ [key: string]: string }>({});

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
      const { name, description, url, isActive, isRequired } = this.form();
      this.store.dispatch(
        TenantActions.create({ data: { name, description, url, isActive, isRequired } }),
      );
    }
  }
}
