import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next) => {
  const authService = inject(AuthService);
  const authToken = authService.getAuthToken();
  
  if (authToken) {
    // Add Authorization header to all requests
    const authReq = req.clone({
      setHeaders: {
        'Authorization': `Bearer ${authToken}`
      }
    });
    return next(authReq);
  }

  return next(req);
};
