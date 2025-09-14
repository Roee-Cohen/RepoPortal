import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const AuthGuard: CanActivateFn = () => {
  const auth = inject(AuthService);

  if (!auth.isTokenValid()) {
    auth.logout(auth.TOKEN_EXPIRED);
    return false;
  }

  return true;
};
