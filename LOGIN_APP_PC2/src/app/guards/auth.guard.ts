import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {

  console.log('Guard ejecutándose');

  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {

    console.log('Usuario autenticado');

    return true;
  }

  console.log('Usuario NO autenticado');

  router.navigate(['/']);

  return false;
};