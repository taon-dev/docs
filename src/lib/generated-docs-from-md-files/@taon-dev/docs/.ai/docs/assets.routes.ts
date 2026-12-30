
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TaonDevDocsAiDocsAssetsMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./assets.component').then(m => m.TaonDevDocsAiDocsAssetsMdComponent)
  },
];

    