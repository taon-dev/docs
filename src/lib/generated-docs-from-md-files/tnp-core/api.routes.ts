
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpCoreApiMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./api.component').then(m => m.TnpCoreComponent )
  },
];
        