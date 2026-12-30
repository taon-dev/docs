
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpDocsMobileDevCommandsMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./MOBILE_DEV_COMMANDS.component').then(m => m.TnpDocsMobileDevCommandsMdComponent)
  },
];

    