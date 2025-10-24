import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService, User } from './core/services/auth.service';
import { TenantService } from './core/services/tenant.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule
  ],
  template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #drawer class="sidenav" fixedInViewport
          [attr.role]="'navigation'"
          [mode]="'over'" [opened]="false">
        <mat-toolbar color="primary">RCCMS Menu</mat-toolbar>
        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" (click)="drawer.close()">
            <mat-icon>dashboard</mat-icon>
            <span class="nav-text">Dashboard</span>
          </a>
          
          <a mat-list-item routerLink="/super-admin" (click)="drawer.close()" *ngIf="isSuperAdmin()">
            <mat-icon>admin_panel_settings</mat-icon>
            <span class="nav-text">Super Admin</span>
          </a>
          
          <a mat-list-item routerLink="/citizen" (click)="drawer.close()" *ngIf="isCitizen()">
            <mat-icon>person</mat-icon>
            <span class="nav-text">Citizen Portal</span>
          </a>
          
          <a mat-list-item routerLink="/court-staff" (click)="drawer.close()" *ngIf="isCourtStaff()">
            <mat-icon>gavel</mat-icon>
            <span class="nav-text">Court Staff</span>
          </a>
          
          <a mat-list-item routerLink="/officer" (click)="drawer.close()" *ngIf="isOfficer()">
            <mat-icon>badge</mat-icon>
            <span class="nav-text">Officer</span>
          </a>
          
          <mat-divider *ngIf="isLoggedIn"></mat-divider>
          
          <a mat-list-item routerLink="/login" (click)="drawer.close()" *ngIf="!isLoggedIn">
            <mat-icon>login</mat-icon>
            <span class="nav-text">Login</span>
          </a>
          
          <a mat-list-item (click)="logout(); drawer.close()" *ngIf="isLoggedIn" style="cursor: pointer;">
            <mat-icon>logout</mat-icon>
            <span class="nav-text">Logout</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary">
          <button
            type="button"
            aria-label="Toggle sidenav"
            mat-icon-button
            (click)="drawer.toggle()"
            class="sidenav-toggle">
            <mat-icon aria-label="Side nav toggle icon">menu</mat-icon>
          </button>
          <span>RCCMS - Revenue Court Case Management System</span>
          <span class="spacer"></span>
          <span class="user-info" *ngIf="currentUser">
            <mat-icon class="user-icon">person</mat-icon>
            {{ currentUser.name }}
          </span>
          <span class="tenant-info">LGD: {{ currentTenantCode }}</span>
        </mat-toolbar>
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .sidenav-container {
      height: 100vh;
    }
    .sidenav {
      width: 250px;
    }
    .sidenav-toggle {
      margin-right: 16px;
    }
    .main-content {
      padding: 16px;
      min-height: calc(100vh - 64px);
    }
    .spacer {
      flex: 1 1 auto;
    }
    .nav-text {
      margin-left: 16px;
    }
    .user-info {
      display: flex;
      align-items: center;
      margin-right: 20px;
      font-size: 14px;
    }
    .user-icon {
      margin-right: 8px;
      font-size: 18px;
    }
    .tenant-info {
      font-size: 14px;
      opacity: 0.9;
      padding: 4px 12px;
      background-color: rgba(255,255,255,0.1);
      border-radius: 4px;
    }
    mat-nav-list a {
      display: flex;
      align-items: center;
    }
    mat-divider {
      margin: 8px 0;
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'RCCMS Frontend';
  currentUser: User | null = null;
  currentTenantCode: string = '';
  isLoggedIn: boolean = false;

  constructor(
    private authService: AuthService,
    private tenantService: TenantService
  ) {}

  ngOnInit(): void {
    // Subscribe to auth state
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
    });

    // Subscribe to tenant state
    this.tenantService.currentTenant$.subscribe(tenant => {
      this.currentTenantCode = tenant?.lgd_code || 'N/A';
    });
  }

  isSuperAdmin(): boolean {
    return this.currentUser?.role === 'super_admin';
  }

  isCitizen(): boolean {
    return this.currentUser?.role === 'citizen';
  }

  isCourtStaff(): boolean {
    const staffRoles = ['tehsildar', 'naib_tehsildar', 'patwari', 'sdo', 'revenue_inspector', 'court_clerk'];
    return staffRoles.includes(this.currentUser?.role || '');
  }

  isOfficer(): boolean {
    const officerRoles = ['additional_collector', 'revenue_officer', 'district_judge', 'additional_district_judge'];
    return officerRoles.includes(this.currentUser?.role || '');
  }

  logout(): void {
    this.authService.logout();
  }
}
