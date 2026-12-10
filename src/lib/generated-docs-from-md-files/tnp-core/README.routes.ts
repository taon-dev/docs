
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpCoreReadmeMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./README.component').then(m => m.TnpCoreReadmeMdComponent)
  },
];

    