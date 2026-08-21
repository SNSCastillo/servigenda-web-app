import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { canAccessRoute } from "@/app/config/menu-maping";
import { routing } from "./i18n/routing";
import {
	getAuthStatus,
	getCodesFromToken,
	refreshTokenAction,
} from "./lib/auth";

/**
 * Next.js Proxy para verificación optimista de autenticación
 * - Integrado con next-intl para i18n
 * - Verifica auth antes de renderizar páginas protegidas
 * - Se ejecuta en Node.js runtime (Next.js 16)
 */

const intlMiddleware = createIntlMiddleware(routing);

// 1. Especificar rutas protegidas y públicas
const protectedRoutes = [
	"/home",
	"/appointments",
	"/clients",
	"/sales",
	"/inventory",
	"/providers",
	"/services",
	"/settings",
	"/users",
];

const publicRoutes = ["/"];

export async function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname; // Ejemplo: "/appointments"

	// 1. Verificar si la ruta actual es protegida
	const isProtectedRoute = protectedRoutes.some((route) =>
		pathname.includes(route),
	);

	// 2. Obtener la sesión de la cookie
	const access_token = request.cookies.get("access_token")?.value;
	const refresh_token = request.cookies.get("refresh_token")?.value;

	// 3. Validamos que que tenga access token si es una ruta protegida
	if (isProtectedRoute && !access_token && !refresh_token) {
		return NextResponse.redirect(new URL("/", request.url));
	}

	if (isProtectedRoute) {
		// 4. Verificar que el token no esta caducado y si esta caducado se solicita otro con el refresh token
		const status = await getAuthStatus();
		let token = access_token;
		if (!status.isAuth) {
			const response = await refreshTokenAction(refresh_token);
			if (!response.success) {
				return NextResponse.redirect(new URL("/", request.url));
			}
			token = response.access_token;
		}
		if (!token) {
			return NextResponse.redirect(new URL("/", request.url));
		}

		// 5. Si tiene el token activo se verifican los permisos y si tiene acceso a los pathnames
		const codesPermissions = await getCodesFromToken(token);

		if (!codesPermissions.success) {
			return NextResponse.redirect(new URL("/", request.url));
		}

		const hasRouteAccess = canAccessRoute(pathname, codesPermissions.codes);

		if (!hasRouteAccess) {
			return NextResponse.redirect(new URL("/home", request.url));
		}
	}

	// 6. Redirigir a /home si el usuario está autenticado en ruta pública
	else if (
		publicRoutes.includes(pathname) &&
		access_token &&
		!pathname.includes("/home")
	) {
		return NextResponse.redirect(new URL("/home", request.url));
	}

	// 7. Aplicar middleware de internacionalización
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
