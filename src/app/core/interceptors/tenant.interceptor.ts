import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { TenantService } from '../services/tenant.service';

export const tenantInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next) => {
  const tenantService = inject(TenantService);
  const currentTenant = tenantService.getCurrentTenant();
  
  if (currentTenant) {
    // Add LGD code header to all requests
    const tenantReq = req.clone({
      setHeaders: {
        'X-LGD-Code': currentTenant.lgd_code,
        'X-Tenant-ID': currentTenant.tenant_id.toString()
      }
    });
    return next(tenantReq);
  }

  return next(req);
};
