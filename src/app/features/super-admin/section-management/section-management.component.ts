import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-section-management',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Section Management" description="Define case sections, categories, and applicable court levels for case registration."></app-placeholder>'
})
export class SectionManagementComponent {}
