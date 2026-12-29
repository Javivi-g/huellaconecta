import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';

export const authGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  return new Promise((resolve) => {
    // Escuchamos a Firebase para saber si hay usuario
    const dejarDeEscuchar = onAuthStateChanged(auth, (user) => {
      dejarDeEscuchar();
      if (user) {
        // Si hay usuario logueado, lo dejamos pasar
        resolve(true);
      } else {
        // Si no está logueado, lo mandamos al login y bloqueamos la entrada
        router.navigate(['/login']);
        resolve(false);
      }
    });
  });
};
