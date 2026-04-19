import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { authService } from '../services/authService';
import { UserRole } from '../types';

export const roleGuard: CanActivateFn = route => {
  if (!authService.isAuthenticated()) {
    return inject(Router).createUrlTree(['/login']);
  }

  const roles = (route.data?.['roles'] ?? []) as UserRole[];
  if (roles.length === 0 || authService.hasAnyRole(roles)) {
    return true;
  }

  return inject(Router).createUrlTree(['/dashboard']);
};
