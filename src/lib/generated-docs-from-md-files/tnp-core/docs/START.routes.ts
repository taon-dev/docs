
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpCoreDocsStartMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./START.component').then(m => m.TnpCoreDocsStartMdComponent)
  },
];

    