import { Routes } from '@angular/router';
import { autenticatGuard } from './guards/autenticat.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cataleg', pathMatch: 'full' },
  {
    path: 'cataleg',
    data: { titol: 'Catàleg' },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/cataleg-page/cataleg-page.component').then((m) => m.CatalegPageComponent),
      },
      {
        path: ':id',
        data: { titol: 'Detall' },
        loadComponent: () =>
          import('./pages/llibre-detall-page/llibre-detall-page.component').then(
            (m) => m.LlibreDetallPageComponent,
          ),
      },
    ],
  },
  {
    path: 'gestio',
    data: { titol: 'Gestió' },
    canActivate: [autenticatGuard],
    loadChildren: () => import('./pages/gestio-page/gestio.routes').then((m) => m.GESTIO_ROUTES),
  },
  {
    path: 'sobre',
    data: { titol: 'Sobre' },
    loadComponent: () =>
      import('./pages/sobre-page/sobre-page.component').then((m) => m.SobrePageComponent),
  },
  {
    path: 'login',
    data: { titol: 'Accés' },
    loadComponent: () =>
      import('./pages/login-page/login-page.component').then((m) => m.LoginPageComponent),
  },
  { path: '**', redirectTo: 'cataleg' },
];