import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { authService } from '../services/authService';

export const authGuard: CanActivateFn = () => {
  if (authService.isAuthenticated()) {
    return true;
  }

  return inject(Router).createUrlTree(['/login']);
};
