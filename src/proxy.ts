import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Next.js Proxy para verificación optimista de autenticación
 * - Integrado con next-intl para i18n
 * - Verifica auth antes de renderizar páginas protegidas
 * - Se ejecuta en Node.js runtime (Next.js 16)
 */

const intlMiddleware = createIntlMiddleware(routing);

// 1. Especificar rutas protegidas y públicas
const protectedRoutes = ["/dashboard", "/profile", "/settings"];
const publicRoutes = ["/"];

export async function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;

	// 2. Verificar si la ruta actual es protegida
	const isProtectedRoute = protectedRoutes.some((route) =>
		pathname.includes(route),
	);

	// 3. Obtener la sesión de la cookie
	const cookieStore = await cookies();
	const access_token = cookieStore.get("access_token")?.value;

	// 4. Redirigir a / si el usuario no está autenticado en ruta protegida
	if (isProtectedRoute && !access_token) {
		return NextResponse.redirect(new URL("/", request.url));
	}

	// 5. Redirigir a /dashboard si el usuario está autenticado en ruta pública
	if (
		publicRoutes.includes(pathname) &&
		access_token &&
		!pathname.includes("/dashboard")
	) {
		return NextResponse.redirect(new URL("/dashboard", request.url));
	}

	// 6. Aplicar middleware de internacionalización
	return intlMiddleware(request);
}

export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - api (API routes)
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico, icon, img (public assets)
		 */
		"/((?!api|_next/static|_next/image|favicon.ico|icon|img).*)",
	],
};
