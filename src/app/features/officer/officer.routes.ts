import { Routes } from '@angular/router';

export const officerRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/officer-dashboard.component').then(m => m.OfficerDashboardComponent)
  },
  {
    path: 'assigned-cases',
    loadComponent: () => import('./assigned-cases/assigned-cases.component').then(m => m.AssignedCasesComponent)
  },
  {
    path: 'reports',
    loadComponent: () => import('./reports/reports.component').then(m => m.ReportsComponent)
  }
];
