import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'referencias',
    loadComponent: () => import('./referencias/referencias').then((m) => m.Referencias),
  },
  {
    path: 'admision',
    loadComponent: () => import('./admision/admision').then((m) => m.Admision),
  },
  {
    path: 'consulta',
    loadComponent: () => import('./consulta/consulta').then((m) => m.Consulta),
  },
  {
    path: 'consulta/registro',
    loadComponent: () =>
      import('./registro-consulta/registro-consulta').then((m) => m.RegistroConsulta),
  },
];
