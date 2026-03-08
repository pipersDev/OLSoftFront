import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(Auth);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    const userRole = authService.getUserRole();
    const expectedRole = route.data['role'];

    if (expectedRole && userRole !== expectedRole) {
      router.navigate(['/home']);
      return false;
    }
    return true;
  }

  router.navigate(['/login']);
  return false;
};
