import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-court-hierarchy',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Court Hierarchy Management" description="Define court levels, jurisdictions, and hierarchical structures for each state."></app-placeholder>'
})
export class CourtHierarchyComponent {}
