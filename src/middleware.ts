// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(req: NextRequest) {
  // Obtener la cookie 'user'
  const userCookie = req.cookies.get('user')

  // Rutas protegidas
  const protectedRoutes = ['/','/misiones', '/misiones-create','/imagenes','/empresas','/empresas-create','/modelos','/detalles', '/etiquetas', '/etiquetas-create','/modelos','/modelos-create'];

  // Si la ruta actual está en protectedRoutes y no hay cookie 'user', redirigir al login
  if (protectedRoutes.includes(req.nextUrl.pathname) && !userCookie) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // Si todo está bien, continuar con la solicitud
  return NextResponse.next()
}

// Archivos que requieren el middleware
export const config = {
  matcher: ['/','/misiones', '/misiones-create','/imagenes','/empresas','/empresas-create','/modelos','/detalles', '/etiquetas', '/etiquetas-create','/modelos','/modelos-create'],

}