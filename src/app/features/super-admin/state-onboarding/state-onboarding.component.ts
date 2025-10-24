import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-state-onboarding',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="State Onboarding" description="Add new states to the system with database configuration and LGD code assignment."></app-placeholder>'
})
export class StateOnboardingComponent {}
