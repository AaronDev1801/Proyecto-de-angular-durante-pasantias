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
    path: 'admision-modal',
    loadComponent: () => import('./admision-modal/admision-modal').then((m) => m.AdmisionModal),
  },
  {
    path: 'consulta',
    loadComponent: () => import('./consulta/consulta').then((m) => m.Consulta),
  },
  {
    path: 'reporte-nominal',
    loadComponent: () =>
      import('./reporte-nominal/reporte-nominal').then((m) => m.ReporteNominal),
  },
  {
    path: 'consulta/registro',
    loadComponent: () =>
      import('./registro-consulta/registro-consulta').then((m) => m.RegistroConsulta),
  },
  {
    path: 'consulta/registro-medicina-natural',
    loadComponent: () =>
      import('./registro-consulta-medicina-natural/registro-consulta-medicina-natural').then(
        (m) => m.RegistroConsultaMedicinaNatural,
      ),
  },
  {
    path: 'body',
    loadComponent: () =>
      import('./features/anatomy/components/anatomy-viewer/anatomy-viewer')
        .then(m => m.AnatomyViewer)
  },
];
