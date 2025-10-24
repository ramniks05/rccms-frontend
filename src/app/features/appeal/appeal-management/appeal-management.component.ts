import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-appeal-management',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Appeal Management" description="Manage appeal cases, hearings, and appellate proceedings."></app-placeholder>'
})
export class AppealManagementComponent {}
