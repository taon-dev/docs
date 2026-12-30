
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const IsomorphicLibV21AiDocsAssetsMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./assets.component').then(m => m.IsomorphicLibV21AiDocsAssetsMdComponent)
  },
];

    