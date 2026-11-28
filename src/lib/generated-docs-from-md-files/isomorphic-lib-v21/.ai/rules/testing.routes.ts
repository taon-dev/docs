
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const IsomorphicLibV21AiRulesTestingMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./testing.component').then(m => m.IsomorphicLibV21AiRulesTestingMdComponent)
  },
];

    