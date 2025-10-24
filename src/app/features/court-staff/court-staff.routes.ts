import { Routes } from '@angular/router';

export const courtStaffRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/court-staff-dashboard.component').then(m => m.CourtStaffDashboardComponent)
  },
  {
    path: 'case-management',
    loadComponent: () => import('./case-management/case-management.component').then(m => m.CaseManagementComponent)
  },
  {
    path: 'hearing-management',
    loadComponent: () => import('./hearing-management/hearing-management.component').then(m => m.HearingManagementComponent)
  },
  {
    path: 'order-generation',
    loadComponent: () => import('./order-generation/order-generation.component').then(m => m.OrderGenerationComponent)
  },
  {
    path: 'judgement-generation',
    loadComponent: () => import('./judgement-generation/judgement-generation.component').then(m => m.JudgementGenerationComponent)
  }
];
