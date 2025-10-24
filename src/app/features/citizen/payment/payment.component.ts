import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Payment Gateway" description="Make payments for case fees and other court-related charges."></app-placeholder>'
})
export class PaymentComponent {}
