import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule],
  template: `
    <div class="placeholder-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>{{ title }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <p>{{ description }}</p>
          <div class="coming-soon">
            <h3>🚧 Coming Soon</h3>
            <p>This feature is under development and will be available in the next phase.</p>
          </div>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" routerLink="/dashboard">
            Back to Dashboard
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .placeholder-container {
      padding: 20px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .coming-soon {
      text-align: center;
      padding: 40px 20px;
      background-color: #f5f5f5;
      border-radius: 8px;
      margin: 20px 0;
    }
    
    .coming-soon h3 {
      color: #1976d2;
      margin-bottom: 10px;
    }
  `]
})
export class PlaceholderComponent {
  @Input() title: string = 'Feature Under Development';
  @Input() description: string = 'This feature is currently being developed.';
}
