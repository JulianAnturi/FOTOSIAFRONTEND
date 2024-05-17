// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  // Obtener la cookie 'user'
  const userCookie = req.cookies.get('user')
  const roleCookie = req.cookies.get('role')
  let role = roleCookie.value
  role = JSON.parse(role);
  const roleId = role.id
  console.log(role);
  const {pathname} = req.nextUrl;
  console.log('auth',pathname);

  // Rutas protegidas
  const protectedRoutes = ['/','/misiones', '/misiones-create','/imagenes','/empresas','/empresas-create','/modelos','/detalles', '/etiquetas', '/etiquetas-create','/modelos','/modelos-create'];
  // Si la ruta actual está en protectedRoutes y no hay cookie 'user', redirigir al login
  if (protectedRoutes.includes(req.nextUrl.pathname) && !userCookie) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Rutas de admin 
  const adminRoutes = ['/empresas','/empresas-create','/modelos', '/etiquetas', '/etiquetas-create','/modelos','/modelos-create'];
  if (adminRoutes.includes(req.nextUrl.pathname) && parseInt(roleId) !== 1 && userCookie) {
    
    return NextResponse.redirect(new URL('/404', req.url))
  }

  // Si todo está bien, continuar con la solicitud
  return NextResponse.next()
}

// Archivos que requieren el middleware
export const config = {
  matcher: ['/','/misiones', '/misiones-create','/imagenes','/empresas','/empresas-create','/modelos','/detalles', '/etiquetas', '/etiquetas-create','/modelos','/modelos-create'],

}