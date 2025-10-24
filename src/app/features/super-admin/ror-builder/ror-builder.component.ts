import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-ror-builder',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="RoR Structure Builder" description="Define custom fields, data types, and validations for Record of Rights structures."></app-placeholder>'
})
export class RorBuilderComponent {}
