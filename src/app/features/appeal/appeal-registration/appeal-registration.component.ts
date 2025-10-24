import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-appeal-registration',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Appeal Registration" description="Register new appeal cases linked to original cases."></app-placeholder>'
})
export class AppealRegistrationComponent {}
