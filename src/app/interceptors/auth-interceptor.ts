import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Obtenemos el token del almacenamiento local
  const token = localStorage.getItem('token');

  // Clonamos la petición para añadir el encabezado de Autorización si el token existe
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned);
  }

  // Si no hay token (ej. en el login), la petición sigue su curso normal [cite: 109]
  return next(req);
};