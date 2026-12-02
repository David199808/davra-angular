import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'hombre', loadComponent: () => import('./paginas/hombre/hombre').then((m) => m.Hombre) },
  { path: 'mujer', loadComponent: () => import('./paginas/mujer/mujer').then((m) => m.Mujer) },
  {
    path: 'producto/:id',
    loadComponent: () => import('./paginas/detalle/detalle').then((m) => m.Detalle),
  },
  {
    path: 'carrito',
    loadComponent: () =>
      import('./paginas/carrito-pagina/carrito-pagina').then((m) => m.CarritoPagina),
  },
  {
    path: 'admin',
    loadComponent: () => import('./paginas/admin/admin').then((m) => m.Admin),
    canActivate: [adminGuard],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./paginas/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  },
];
