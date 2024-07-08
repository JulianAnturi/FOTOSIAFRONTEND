// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  // Obtener la cookie 'user'
  const userCookie = req.cookies.get('user')
  const roleCookie = req.cookies.get('role')

  // Rutas protegidas
  const adminRoutes = ['/empresas', '/empresas-create', '/modelos', '/etiquetas', '/etiquetas-create', '/modelos', '/modelos-create'];
  const protectedRoutes = ['/', '/misiones', '/misiones-create', '/imagenes', '/empresas', '/empresas-create', '/modelos', '/detalles', '/etiquetas', '/etiquetas-create', '/modelos', '/modelos-create'];

  // middlewareAdmin 
  if (roleCookie) {
    let role = roleCookie.value
    let data = role = JSON.parse(role);
    const roleId = data.id
    if (adminRoutes.includes(req.nextUrl.pathname) && parseInt(roleId) !== 1 && userCookie) {
      return NextResponse.redirect(new URL('/404', req.url))
    }
  };

  // Si la ruta actual está en protectedRoutes y no hay cookie 'user', redirigir al login
  if (protectedRoutes.includes(req.nextUrl.pathname) && !userCookie) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Rutas de admin 


  // Si todo está bien, continuar con la solicitud
  return NextResponse.next()
}

// Archivos que requieren el middleware
export const config = {
  matcher: ['/', '/misiones', '/misiones-create', '/imagenes', '/empresas', '/empresas-create', '/modelos', '/detalles', '/etiquetas', '/etiquetas-create', '/modelos', '/modelos-create'],
}