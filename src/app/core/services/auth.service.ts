import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { TenantService } from './tenant.service';

export interface User {
  id: number;
  username: string;
  email: string;
  role: string;
  name: string;
  mobile: string;
  is_active: boolean;
  permissions: string[];
}

export interface AuthToken {
  user_id: number;
  tenant_id: number;
  lgd_code: string;
  role: string;
  expires_at: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  lgd_code: string;
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  private authTokenSubject = new BehaviorSubject<string | null>(null);
  public authToken$ = this.authTokenSubject.asObservable();

  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private tenantService: TenantService) {
    // Check for existing token in localStorage
    const savedToken = localStorage.getItem('auth_token');
    if (savedToken) {
      this.validateToken(savedToken);
    }
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // Mock authentication - in real app, this would make API call
    const mockUsers = {
      'LGD23': [
        {
          id: 1,
          username: 'superadmin',
          email: 'superadmin@rccms.gov.in',
          role: 'super_admin',
          name: 'Super Administrator',
          mobile: '9876543299',
          is_active: true,
          permissions: [
            'manage_tenants',
            'manage_workflows',
            'manage_court_hierarchy',
            'manage_officers',
            'manage_sections',
            'view_all_cases',
            'manage_system_config'
          ]
        },
        {
          id: 2,
          username: 'ram.sharma',
          email: 'ram.sharma@mp.gov.in',
          role: 'tehsildar',
          name: 'Shri Ram Kumar Sharma',
          mobile: '9876543210',
          is_active: true,
          permissions: [
            'case_registration',
            'case_scrutiny',
            'hearing_assignment',
            'order_generation'
          ]
        },
        {
          id: 6,
          username: 'citizen001',
          email: 'ram.singh@email.com',
          role: 'citizen',
          name: 'Shri Ram Singh',
          mobile: '9876543230',
          is_active: true,
          permissions: [
            'case_registration',
            'case_tracking',
            'document_upload'
          ]
        }
      ],
      'LGD09': [
        {
          id: 8,
          username: 'ravi.kumar',
          email: 'ravi.kumar@up.gov.in',
          role: 'tehsildar_up',
          name: 'Shri Ravi Kumar',
          mobile: '9876543220',
          is_active: true,
          permissions: [
            'case_registration',
            'case_verification'
          ]
        }
      ]
    };

    return new Observable(observer => {
      setTimeout(() => {
        const tenantUsers = mockUsers[credentials.lgd_code as keyof typeof mockUsers];
        const user = tenantUsers?.find(u => u.username === credentials.username);

        if (user && credentials.password === 'password') {
          const mockToken = `mock_jwt_token_${user.id}`;
          const response: LoginResponse = {
            success: true,
            token: mockToken,
            user: user,
            message: 'Login successful'
          };

          this.setAuthToken(mockToken, user);
          this.tenantService.setCurrentTenant(credentials.lgd_code);
          
          observer.next(response);
        } else {
          const response: LoginResponse = {
            success: false,
            token: '',
            user: null as any,
            message: 'Invalid credentials'
          };
          observer.next(response);
        }
        observer.complete();
      }, 1000); // Simulate API delay
    });
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('current_user');
    this.authTokenSubject.next(null);
    this.currentUserSubject.next(null);
    this.isLoggedInSubject.next(false);
  }

  private setAuthToken(token: string, user: User): void {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('current_user', JSON.stringify(user));
    this.authTokenSubject.next(token);
    this.currentUserSubject.next(user);
    this.isLoggedInSubject.next(true);
  }

  private validateToken(token: string): void {
    // Mock token validation - in real app, this would validate JWT
    const mockTokens = {
      'mock_jwt_token_1': { user_id: 1, tenant_id: 1, lgd_code: 'LGD23', role: 'super_admin', expires_at: '2024-12-31T23:59:59Z' },
      'mock_jwt_token_2': { user_id: 2, tenant_id: 1, lgd_code: 'LGD23', role: 'tehsildar', expires_at: '2024-12-31T23:59:59Z' },
      'mock_jwt_token_3': { user_id: 6, tenant_id: 1, lgd_code: 'LGD23', role: 'citizen', expires_at: '2024-12-31T23:59:59Z' },
      'mock_jwt_token_4': { user_id: 8, tenant_id: 2, lgd_code: 'LGD09', role: 'tehsildar_up', expires_at: '2024-12-31T23:59:59Z' }
    };

    const tokenData = mockTokens[token as keyof typeof mockTokens];
    if (tokenData) {
      const userData = localStorage.getItem('current_user');
      if (userData) {
        const user = JSON.parse(userData);
        this.authTokenSubject.next(token);
        this.currentUserSubject.next(user);
        this.isLoggedInSubject.next(true);
        this.tenantService.setCurrentTenant(tokenData.lgd_code);
      }
    }
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getAuthToken(): string | null {
    return this.authTokenSubject.value;
  }

  hasPermission(permission: string): boolean {
    const user = this.getCurrentUser();
    return user?.permissions.includes(permission) || false;
  }

  hasRole(role: string): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  hasAnyRole(roles: string[]): boolean {
    const user = this.getCurrentUser();
    return roles.includes(user?.role || '');
  }

  isLoggedIn(): boolean {
    return this.isLoggedInSubject.value;
  }
}
