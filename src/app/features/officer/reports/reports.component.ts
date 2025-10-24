import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Reports" description="Generate and view reports for your assigned cases and activities."></app-placeholder>'
})
export class ReportsComponent {}
