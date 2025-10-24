import { Routes } from '@angular/router';

export const citizenRoutes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/citizen-dashboard.component').then(m => m.CitizenDashboardComponent)
  },
  {
    path: 'case-registration',
    loadComponent: () => import('./case-registration/case-registration.component').then(m => m.CaseRegistrationComponent)
  },
  {
    path: 'case-tracking',
    loadComponent: () => import('./case-tracking/case-tracking.component').then(m => m.CaseTrackingComponent)
  },
  {
    path: 'payment',
    loadComponent: () => import('./payment/payment.component').then(m => m.PaymentComponent)
  }
];
