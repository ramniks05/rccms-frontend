import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-case-registration',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Case Registration" description="Register new cases with dynamic forms based on state configuration."></app-placeholder>'
})
export class CaseRegistrationComponent {}
