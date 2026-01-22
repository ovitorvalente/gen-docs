import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;
  const pathname = request.nextUrl.pathname;

  // Rotas públicas
  const rotasPublicas = ["/", "/login", "/registro"];
  
  // Rotas de API que não precisam de autenticação
  const apiPublica = ["/api/auth/login", "/api/auth/registro"];

  // Se for rota pública ou API pública, permite
  if (rotasPublicas.includes(pathname) || apiPublica.some(rota => pathname.startsWith(rota))) {
    return NextResponse.next();
  }

  // Se não tem token e está tentando acessar rota protegida, redireciona para login
  if (!token && !pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
