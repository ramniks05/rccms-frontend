import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-officer-management',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Officer Management" description="Create officer roles, assign permissions, and manage officer assignments to courts."></app-placeholder>'
})
export class OfficerManagementComponent {}
