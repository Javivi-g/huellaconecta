import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MascotasPage } from './mascotas/mascotas.page';
import { DetalleMascotaPage } from './detalle-mascota/detalle-mascota.page';
import { SolicitudPage } from './solicitud/solicitud.page';

import { authGuard } from './guards/auth-guard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    component: HomePage,
  },
  {
    path: 'mascotas',
    component: MascotasPage,
  },
  {
    path: 'mascotas/:id',
    component: DetalleMascotaPage,
  },
  {
    path: 'solicitud',
    component: SolicitudPage,
    // Requiere iniciar sesión
    canActivate: [authGuard]
  },
  {
    path: 'admin-mascotas',
    loadComponent: () => import('./pages/admin-mascotas/admin-mascotas.page').then( m => m.AdminMascotasPage),
    // Requiere rol de administrador
    canActivate: [adminGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'admin-solicitudes',
    loadComponent: () => import('./pages/admin-solicitudes/admin-solicitudes.page').then( m => m.AdminSolicitudesPage),
    canActivate: [adminGuard]
  },
];
