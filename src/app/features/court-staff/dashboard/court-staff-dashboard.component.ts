import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-court-staff-dashboard',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Court Staff Dashboard" description="Manage cases, hearings, and court proceedings."></app-placeholder>'
})
export class CourtStaffDashboardComponent {}
