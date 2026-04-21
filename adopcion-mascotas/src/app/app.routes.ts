import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MascotasPage } from './mascotas/mascotas.page';
import { DetalleMascotaPage } from './detalle-mascota/detalle-mascota.page';
import { SolicitudPage } from './solicitud/solicitud.page';

// 1. Importamos el guardia de seguridad
import { authGuard } from '../app/guards/auth-guard';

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
    // 2. Protegemos la página de solicitud
    canActivate: [authGuard] 
  },
  {
    path: 'admin-mascotas',
    loadComponent: () => import('./pages/admin-mascotas/admin-mascotas.page').then( m => m.AdminMascotasPage),
    // 3. Protegemos el panel de administrador
    canActivate: [authGuard] 
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'admin-solicitudes',
    loadComponent: () => import('./pages/admin-solicitudes/admin-solicitudes.page').then( m => m.AdminSolicitudesPage)
  },
];
