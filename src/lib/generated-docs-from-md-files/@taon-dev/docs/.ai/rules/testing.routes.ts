
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TaonDevDocsAiRulesTestingMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./testing.component').then(m => m.TaonDevDocsAiRulesTestingMdComponent)
  },
];

    