import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-order-generation',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Order Generation" description="Generate and sign court orders with DSC integration."></app-placeholder>'
})
export class OrderGenerationComponent {}
