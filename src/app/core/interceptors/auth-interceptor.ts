import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  console.log('🪪 Interceptor called for:', req.url);
  
  const token = 'fake-jwt-token-12345';
  
  const clonedRequest = req.clone({
    setHeaders: {
      'Authorization': `Bearer ${token}`
    }
  });

  return next(clonedRequest);
};