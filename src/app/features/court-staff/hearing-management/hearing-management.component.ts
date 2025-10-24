import { Component } from '@angular/core';
import { PlaceholderComponent } from '../../../shared/components/placeholder.component';

@Component({
  selector: 'app-hearing-management',
  standalone: true,
  imports: [PlaceholderComponent],
  template: '<app-placeholder title="Hearing Management" description="Schedule and manage court hearings with calendar integration."></app-placeholder>'
})
export class HearingManagementComponent {}
