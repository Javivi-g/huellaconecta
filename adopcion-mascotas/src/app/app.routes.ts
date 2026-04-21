import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { MascotasPage } from './mascotas/mascotas.page';
import { DetalleMascotaPage } from './detalle-mascota/detalle-mascota.page';
import { SolicitudPage } from './solicitud/solicitud.page';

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
  },
  {
    path: 'admin-mascotas',
    loadComponent: () => import('./pages/admin-mascotas/admin-mascotas.page').then( m => m.AdminMascotasPage)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
];