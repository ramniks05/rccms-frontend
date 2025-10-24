import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-judgement-generation',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Judgement Generation" description="Generate and sign court judgements with template support."></app-placeholder>'
})
export class JudgementGenerationComponent {}
