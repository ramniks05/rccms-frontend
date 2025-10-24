import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'super-admin',
    loadChildren: () => import('./features/super-admin/super-admin.routes').then(m => m.superAdminRoutes)
  },
  {
    path: 'citizen',
    loadChildren: () => import('./features/citizen/citizen.routes').then(m => m.citizenRoutes)
  },
  {
    path: 'court-staff',
    loadChildren: () => import('./features/court-staff/court-staff.routes').then(m => m.courtStaffRoutes)
  },
  {
    path: 'officer',
    loadChildren: () => import('./features/officer/officer.routes').then(m => m.officerRoutes)
  },
  {
    path: 'appeal',
    loadChildren: () => import('./features/appeal/appeal.routes').then(m => m.appealRoutes)
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];
