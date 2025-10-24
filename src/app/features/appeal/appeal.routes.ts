import { Routes } from '@angular/router';

export const appealRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/appeal-dashboard.component').then(m => m.AppealDashboardComponent)
  },
  {
    path: 'appeal-registration',
    loadComponent: () => import('./appeal-registration/appeal-registration.component').then(m => m.AppealRegistrationComponent)
  },
  {
    path: 'appeal-management',
    loadComponent: () => import('./appeal-management/appeal-management.component').then(m => m.AppealManagementComponent)
  }
];
