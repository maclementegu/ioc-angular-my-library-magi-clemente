import { Routes } from '@angular/router';

export const GESTIO_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./gestio-page.component').then((m) => m.GestioPageComponent),
  },
];
