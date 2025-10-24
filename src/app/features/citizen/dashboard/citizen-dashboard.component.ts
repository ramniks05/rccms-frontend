import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-citizen-dashboard',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Citizen Dashboard" description="Access case registration, tracking, and payment services."></app-placeholder>'
})
export class CitizenDashboardComponent {}
