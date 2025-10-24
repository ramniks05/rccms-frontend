import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-super-admin-dashboard',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Super Admin Dashboard" description="Manage system configuration, tenants, and administrative settings."></app-placeholder>'
})
export class SuperAdminDashboardComponent {}
