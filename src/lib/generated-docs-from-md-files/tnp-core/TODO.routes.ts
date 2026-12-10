
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TnpCoreTodoMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./TODO.component').then(m => m.TnpCoreTodoMdComponent)
  },
];

    