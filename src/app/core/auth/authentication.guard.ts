import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from './auth.service';

export function authGuard() {
  return () => {
    const router = inject(Router);
    const authService = inject(AuthService);
    return authService.isLoggedIn().pipe((isLoggedIn) => {
      if (!isLoggedIn) {
        router.navigate(['/unauthorized']);
        return of(false);
      } else {
        return of(true);
      }
    });
  };
}
