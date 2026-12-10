
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpCoreSrcLibLowdbExamplesReadmeMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./README.component').then(m => m.TnpCoreSrcLibLowdbExamplesReadmeMdComponent)
  },
];

    