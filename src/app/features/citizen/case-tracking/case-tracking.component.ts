import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-case-tracking',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Case Tracking" description="Track case status, hearing dates, and view case documents."></app-placeholder>'
})
export class CaseTrackingComponent {}
