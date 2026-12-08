
//#region imports
import { Routes } from '@angular/router';
//#endregion

export const TaonSrcLibTaonMigrationsTaonMigrationsMdRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./taon-migrations.component').then(m => m.TaonSrcLibTaonMigrationsTaonMigrationsMdComponent)
  },
];

    