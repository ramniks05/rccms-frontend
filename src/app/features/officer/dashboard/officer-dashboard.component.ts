import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-officer-dashboard',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Officer Dashboard" description="View assigned cases and perform workflow actions."></app-placeholder>'
})
export class OfficerDashboardComponent {}
