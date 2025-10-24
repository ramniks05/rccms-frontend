import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-case-management',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Case Management" description="Register, scrutinize, and manage court cases."></app-placeholder>'
})
export class CaseManagementComponent {}
