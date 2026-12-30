
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpDocsTroubleshootingMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./TROUBLESHOOTING.component').then(m => m.TnpDocsTroubleshootingMdComponent)
  },
];

    