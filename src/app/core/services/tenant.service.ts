import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Tenant, TenantContext } from '../models/tenant.model';

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private currentTenantSubject = new BehaviorSubject<TenantContext | null>(null);
  public currentTenant$ = this.currentTenantSubject.asObservable();

  constructor() {
    // Initialize with default tenant for development
    this.initializeTenant();
  }

  private initializeTenant(): void {
    // Extract LGD code from URL or use default
    const lgdCode = this.extractLgdFromUrl() || 'LGD23';
    this.setCurrentTenant(lgdCode);
  }

  private extractLgdFromUrl(): string | null {
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;
    
    // Check for subdomain pattern: lgd23.rccms.gov.in
    const subdomainMatch = hostname.match(/^lgd(\d+)\./);
    if (subdomainMatch) {
      return `LGD${subdomainMatch[1]}`;
    }
    
    // Check for path pattern: /lgd23/login
    const pathMatch = pathname.match(/^\/(lgd\d+)\//);
    if (pathMatch) {
      return pathMatch[1].toUpperCase();
    }
    
    // Check for custom header (would be set by interceptor)
    return null;
  }

  setCurrentTenant(lgdCode: string): void {
    // In a real application, this would make an API call to get tenant details
    // For now, we'll use mock data
    const mockTenants = {
      'LGD23': {
        lgd_code: 'LGD23',
        tenant_id: 1,
        state_name: 'Madhya Pradesh',
        state_code: 'MP'
      },
      'LGD09': {
        lgd_code: 'LGD09',
        tenant_id: 2,
        state_name: 'Uttar Pradesh',
        state_code: 'UP'
      }
    };

    const tenantContext = mockTenants[lgdCode as keyof typeof mockTenants];
    if (tenantContext) {
      this.currentTenantSubject.next(tenantContext);
    } else {
      console.error(`Tenant with LGD code ${lgdCode} not found`);
    }
  }

  getCurrentTenant(): TenantContext | null {
    return this.currentTenantSubject.value;
  }

  getCurrentTenantCode(): string | null {
    return this.currentTenantSubject.value?.lgd_code || null;
  }

  getAllTenants(): Observable<Tenant[]> {
    // Mock implementation - in real app, this would make API call
    const mockTenants: Tenant[] = [
      {
        id: 1,
        lgd_code: 'LGD23',
        state_name: 'Madhya Pradesh',
        state_code: 'MP',
        db_host: 'localhost',
        db_port: 5432,
        db_name: 'rccms_mp',
        status: 'active',
        created_at: '2024-01-15T10:00:00Z',
        features: {
          dsc: true,
          payment: true,
          sms: true,
          email: true,
          notification: true
        },
        configuration: {
          case_number_prefix: 'MP',
          auto_assign_officers: true,
          require_dsc_signature: true,
          payment_gateway: 'razorpay',
          sms_provider: 'twilio'
        }
      },
      {
        id: 2,
        lgd_code: 'LGD09',
        state_name: 'Uttar Pradesh',
        state_code: 'UP',
        db_host: 'localhost',
        db_port: 5432,
        db_name: 'rccms_up',
        status: 'active',
        created_at: '2024-02-01T10:00:00Z',
        features: {
          dsc: true,
          payment: false,
          sms: true,
          email: true,
          notification: true
        },
        configuration: {
          case_number_prefix: 'UP',
          auto_assign_officers: false,
          require_dsc_signature: true,
          payment_gateway: null,
          sms_provider: 'msg91'
        }
      }
    ];

    return new Observable(observer => {
      observer.next(mockTenants);
      observer.complete();
    });
  }

  switchTenant(lgdCode: string): void {
    this.setCurrentTenant(lgdCode);
    // In a real application, you might want to reload the page or clear user session
    // window.location.reload();
  }

  isFeatureEnabled(feature: keyof Tenant['features']): boolean {
    const currentTenant = this.getCurrentTenant();
    if (!currentTenant) return false;

    // Mock feature check - in real app, this would check tenant features
    const mockFeatures = {
      'LGD23': {
        dsc: true,
        payment: true,
        sms: true,
        email: true,
        notification: true
      },
      'LGD09': {
        dsc: true,
        payment: false,
        sms: true,
        email: true,
        notification: true
      }
    };

    return mockFeatures[currentTenant.lgd_code as keyof typeof mockFeatures]?.[feature] || false;
  }
}
