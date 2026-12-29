import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FirebaseService } from '../services/firebase';

// Solo deja pasar a usuarios con el rol 'admin' en la colección 'usuarios'.
export const adminGuard: CanActivateFn = async () => {
  const firebaseSvc = inject(FirebaseService);
  const router = inject(Router);

  const user = await firstValueFrom(firebaseSvc.getUserState());
  if (!user) {
    return router.createUrlTree(['/login']);
  }

  return (await firebaseSvc.esAdmin(user.uid)) ? true : router.createUrlTree(['/home']);
};
