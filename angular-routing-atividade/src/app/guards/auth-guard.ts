import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const isLoggedIn = false; // simula usuário não logado

  if (isLoggedIn) return true;

  alert('Acesso negado! Faça login.');
  router.navigate(['/']);
  return false;
};