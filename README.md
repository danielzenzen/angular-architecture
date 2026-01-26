# 🚀 Angular 21 Architecture Starter (2026)


This project is a modern Angular 21+ starter using:
- **Signals** for local and UI state
- **NgRx Store/Effects/Entity** for global state
- **Angular Material** for UI components and theming
- **Tailwind CSS** for utility-first styling
- **Transloco** for i18n
- **Biome** for linting/formatting

---

## 📦 Installation
```bash
npm install
```

## 🛠️ Tooling Setup
```bash
# Initialize Biome (linter/formatter)
npx @biomejs/biome init

# Initialize Transloco (i18n)
ng add @jsverse/transloco

# Initialize Angular Material
ng add @angular/material

# Initialize Tailwind CSS
npx tailwindcss init
---

## 🎨 Styling & UI

### Angular Material
- Used for all UI components (toolbar, buttons, forms, etc.)
- Theming is set up in `src/styles.scss` using Material 3 design tokens and CSS variables.
- Example usage:
  ```typescript
  import { MatToolbarModule, MatButtonModule, MatIconModule } from '@angular/material';
  ```

### Tailwind CSS
- Utility-first CSS framework for rapid UI development.
- Configured in `tailwind.config.js` and loaded via `src/styles.scss`:
  ```scss
  @use 'tailwindcss';
  ```
- Example usage in templates:
  ```html
  <button class="px-4 py-2 bg-primary text-white rounded">Save</button>
  ```

---
```

---

## 🏗️ Project Structure
```
src/
  app/
    core/
      tenant/
        tenant.actions.ts
        tenant.reducer.ts
        tenant.effects.ts
        tenant.model.ts
        tenant.service.ts
    components/
      tenant/
        tenant-create/
        tenant-edit/
        tenant-edit-signal/
        tenant-detail/
        tenant-overview/
        routes.ts
  public/
    i18n/
      en.json
      de.json
      fr.json
transloco.config.ts
biome.json
```

---

## 🧠 State Management (NgRx)
Global state is managed with NgRx Store, Effects, and Entity.

**Example: Store Setup**
```typescript
// app.config.ts
import { provideStore, provideEffects, provideStoreDevtools } from '@ngrx/store';
import { routerReducer } from '@ngrx/router-store';
import { tenantReducer } from './core/tenant/tenant.reducer';

export const appConfig = {
  providers: [
    provideStore({ router: routerReducer, tenants: tenantReducer }),
    provideEffects([]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
};
```

**Tenant Feature Example**
```typescript
// src/app/core/tenant/tenant.reducer.ts
export const tenantsFeature = createFeature({
  name: 'tenants',
  reducer,
  extraSelectors: ({ selectTenantsState }) => ({
    ...tenantAdapter.getSelectors(selectTenantsState),
    selectCurrentTenant: createSelector(
      selectTenantsState,
      (state) => state.selectedTenantId ? state.entities[state.selectedTenantId] : null
    ),
  }),
});
```

**Actions Example**
```typescript
// src/app/core/tenant/tenant.actions.ts
export const TenantActions = createActionGroup({
  source: 'Tenant/API',
  events: {
    Load: emptyProps(),
    'Load Success': props<{ data: PagedResult<Tenant> }>(),
    Create: props<{ data: TenantCreate }>(),
    Update: props<{ data: Update<Tenant> }>(),
    Delete: props<{ id: string }>(),
    // ...other actions
  },
});
```

---

## 🌐 Internationalization (Transloco)
Translations are managed with Transloco and stored in `public/i18n/`.

**Config Example**
```typescript
// transloco.config.ts
import { TranslocoGlobalConfig } from '@jsverse/transloco-utils';
const config: TranslocoGlobalConfig = {
  rootTranslationsPath: 'public/i18n/',
  langs: ['en', 'de', 'fr'],
  keysManager: {
    input: ['src/app'],
    output: 'public/i18n/',
    defaultValue: '{{key}}',
  },
};
export default config;
```

**Loader Example**
```typescript
// src/app/core/uiSettings/transloco-loader.ts
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Translation, TranslocoLoader } from '@jsverse/transloco';

@Injectable({ providedIn: 'root' })
export class TranslocoHttpLoader implements TranslocoLoader {
  private http = inject(HttpClient);
  getTranslation(lang: string) {
    return this.http.get<Translation>(`/i18n/${lang}.json`);
  }
}
```

**Translation Files**
```text
public/i18n/en.json
public/i18n/de.json
public/i18n/fr.json
```

---

## 🧩 Tenant Feature Example
The `tenant` feature demonstrates:
- Signal-based forms (see `tenant-create` and `tenant-edit-signal`)
- Reactive forms (see `tenant-edit`)
- Store integration (actions, reducer, selectors)
- Routing with standalone components (`routes.ts`)

**Example: Signal Form Usage**
```typescript
// src/app/components/tenant/tenant-create/tenant-create.ts
form = signal({
  name: '',
  description: '',
  url: '',
  isActive: false,
  isRequired: false,
});
```

**Example: Routing**
```typescript
// src/app/components/tenant/routes.ts
export const TenantRoutes: Routes = [
  { path: '', component: TenantOverview },
  { path: 'create', component: TenantCreate },
  { path: ':id', component: TenantDetail },
  { path: ':id/edit-reactive', component: TenantEdit },
  { path: ':id/edit-signal', component: TenantEditSignal },
];
```

---

## 📜 Scripts
| Command            | Description                                               |
|--------------------|----------------------------------------------------------|
| npm run start      | Launches the Angular dev server                          |
| npm run build      | Compiles the app for production                          |
| npm run test       | Runs unit tests using Vitest                             |
| npm run lint       | Biome check + Transloco find (i18n key checks)           |
| npm run lint:fix   | Biome auto-fix + Transloco extract (updates JSON files)  |
| npm run lint:ci    | Optimized Biome check for CI/CD pipelines                |
| npm run i18n:extract | Syncs translation keys from templates to JSON files    |

---

## 🏛️ Architecture Pattern
- **Global State:** NgRx Store/Effects for app-wide state (auth, users, etc)
- **Feature State:** Signal Store for local/feature state
- **UI Logic:** Signals and computed/effect for component reactivity
- **Linting:** Biome for code consistency

---

## 📚 Further Reading
- [Angular Signals](https://angular.dev/reference/signals)
- [NgRx Docs](https://ngrx.io/docs)
- [Transloco Docs](https://ngneat.github.io/transloco/)
- [Biome](https://biomejs.dev/)