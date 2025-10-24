import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-workflow-designer',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Workflow Designer" description="Create and configure case lifecycle workflows with visual drag-and-drop interface."></app-placeholder>'
})
export class WorkflowDesignerComponent {}
