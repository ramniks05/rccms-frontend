import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-appeal-dashboard',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Appeal Dashboard" description="Manage appeal cases and appellate proceedings."></app-placeholder>'
})
export class AppealDashboardComponent {}
