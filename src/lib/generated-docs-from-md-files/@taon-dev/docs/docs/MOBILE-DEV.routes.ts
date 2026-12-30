
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TaonDevDocsDocsMobileDevMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./MOBILE-DEV.component').then(m => m.TaonDevDocsDocsMobileDevMdComponent)
  },
];

    