import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-assigned-cases',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Assigned Cases" description="View and manage cases assigned to you based on your role."></app-placeholder>'
})
export class AssignedCasesComponent {}
