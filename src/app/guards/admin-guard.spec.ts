import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { FirebaseService } from '../services/firebase';
import { adminGuard } from './admin-guard';

describe('adminGuard', () => {
  const probar = async (user: { uid: string } | null, esAdmin: boolean) => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: FirebaseService,
          useValue: { getUserState: () => of(user), esAdmin: async () => esAdmin },
        },
      ],
    });
    const resultado = await TestBed.runInInjectionContext(() =>
      adminGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot)
    );
    return resultado instanceof UrlTree ? TestBed.inject(Router).serializeUrl(resultado) : resultado;
  };

  it('deja pasar a un administrador', async () => {
    expect(await probar({ uid: '1' }, true)).toBe(true);
  });

  it('manda al inicio a un usuario sin rol de administrador', async () => {
    expect(await probar({ uid: '1' }, false)).toBe('/home');
  });

  it('manda al login a quien no inició sesión', async () => {
    expect(await probar(null, false)).toBe('/login');
  });
});
