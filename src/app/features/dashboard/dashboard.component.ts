import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { TenantService } from '../../core/services/tenant.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatGridListModule
  ],
  template: `
    <div class="dashboard-container">
      <h1>Dashboard</h1>
      
      <div class="tenant-info" *ngIf="currentTenant">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Current Tenant Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p><strong>State:</strong> {{ currentTenant.state_name }}</p>
            <p><strong>LGD Code:</strong> {{ currentTenant.lgd_code }}</p>
            <p><strong>State Code:</strong> {{ currentTenant.state_code }}</p>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="user-info" *ngIf="currentUser">
        <mat-card>
          <mat-card-header>
            <mat-card-title>User Information</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p><strong>Name:</strong> {{ currentUser.name }}</p>
            <p><strong>Role:</strong> {{ currentUser.role }}</p>
            <p><strong>Email:</strong> {{ currentUser.email }}</p>
            <p><strong>Mobile:</strong> {{ currentUser.mobile }}</p>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="quick-actions" *ngIf="currentUser">
        <h2>Quick Actions</h2>
        <mat-grid-list cols="3" rowHeight="200px" gutterSize="16px">
          <mat-grid-tile>
            <mat-card class="action-card" *ngIf="hasPermission('case_registration')">
              <mat-card-header>
                <mat-card-title>Register Case</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <mat-icon class="action-icon">add_circle</mat-icon>
                <p>Register a new case</p>
              </mat-card-content>
              <mat-card-actions>
                <button mat-raised-button color="primary" routerLink="/citizen/case-registration">Register</button>
              </mat-card-actions>
            </mat-card>
          </mat-grid-tile>

          <mat-grid-tile>
            <mat-card class="action-card" *ngIf="hasPermission('view_all_cases') || hasPermission('case_tracking')">
              <mat-card-header>
                <mat-card-title>View Cases</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <mat-icon class="action-icon">list</mat-icon>
                <p>View and manage cases</p>
              </mat-card-content>
              <mat-card-actions>
                <button mat-raised-button color="primary" routerLink="/court-staff/case-management">View Cases</button>
              </mat-card-actions>
            </mat-card>
          </mat-grid-tile>

          <mat-grid-tile>
            <mat-card class="action-card" *ngIf="hasPermission('manage_tenants')">
              <mat-card-header>
                <mat-card-title>Super Admin</mat-card-title>
              </mat-card-header>
              <mat-card-content>
                <mat-icon class="action-icon">admin_panel_settings</mat-icon>
                <p>Manage system configuration</p>
              </mat-card-content>
              <mat-card-actions>
                <button mat-raised-button color="primary" routerLink="/super-admin">Admin Panel</button>
              </mat-card-actions>
            </mat-card>
          </mat-grid-tile>
        </mat-grid-list>
      </div>

      <div class="tenant-switcher">
        <h3>Switch Tenant (Development Only)</h3>
        <button mat-raised-button (click)="switchToTenant('LGD23')">Switch to MP (LGD23)</button>
        <button mat-raised-button (click)="switchToTenant('LGD09')">Switch to UP (LGD09)</button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
    }

    .tenant-info, .user-info {
      margin-bottom: 20px;
    }

    .action-card {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .action-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #1976d2;
      margin: 16px 0;
    }

    .quick-actions {
      margin: 20px 0;
    }

    .tenant-switcher {
      margin-top: 30px;
      padding: 20px;
      border: 1px solid #ddd;
      border-radius: 4px;
      background-color: #f5f5f5;
    }

    .tenant-switcher button {
      margin-right: 10px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentTenant: any = null;
  currentUser: any = null;

  constructor(
    private tenantService: TenantService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.tenantService.currentTenant$.subscribe(tenant => {
      this.currentTenant = tenant;
    });

    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  hasPermission(permission: string): boolean {
    return this.authService.hasPermission(permission);
  }

  switchToTenant(lgdCode: string): void {
    this.tenantService.switchTenant(lgdCode);
  }
}
