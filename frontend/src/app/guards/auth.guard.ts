import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isLoggedIn()) {
    // L'utilisateur est connecté, autoriser l'accès
    return true;
  } else {
    // L'utilisateur n'est pas connecté, rediriger vers login
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }
};
