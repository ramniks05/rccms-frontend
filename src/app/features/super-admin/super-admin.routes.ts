import { Routes } from '@angular/router';

export const superAdminRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/super-admin-dashboard.component').then(m => m.SuperAdminDashboardComponent)
  },
  {
    path: 'state-onboarding',
    loadComponent: () => import('./state-onboarding/state-onboarding.component').then(m => m.StateOnboardingComponent)
  },
  {
    path: 'ror-builder',
    loadComponent: () => import('./ror-builder/ror-builder.component').then(m => m.RorBuilderComponent)
  },
  {
    path: 'workflow-designer',
    loadComponent: () => import('./workflow-designer/workflow-designer.component').then(m => m.WorkflowDesignerComponent)
  },
  {
    path: 'court-hierarchy',
    loadComponent: () => import('./court-hierarchy/court-hierarchy.component').then(m => m.CourtHierarchyComponent)
  },
  {
    path: 'officer-management',
    loadComponent: () => import('./officer-management/officer-management.component').then(m => m.OfficerManagementComponent)
  },
  {
    path: 'section-management',
    loadComponent: () => import('./section-management/section-management.component').then(m => m.SectionManagementComponent)
  }
];
