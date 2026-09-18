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
 * Next.js Proxy para verificación de autenticación
 * - Integrado con next-intl para i18n
 * - Verifica auth antes de renderizar páginas protegidas
 */

const intlMiddleware = createIntlMiddleware(routing);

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
	const pathname = request.nextUrl.pathname;

	const isProtectedRoute = protectedRoutes.some((route) =>
		pathname.includes(route),
	);

	const access_token = request.cookies.get("access_token")?.value;
	const refresh_token = request.cookies.get("refresh_token")?.value;

	if (isProtectedRoute) {
		if (!access_token && !refresh_token) {
			return NextResponse.redirect(new URL("/", request.url));
		}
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

		const codesPermissions = await getCodesFromToken(token);

		if (!codesPermissions.success) {
			return NextResponse.redirect(new URL("/", request.url));
		}

		const hasRouteAccess = canAccessRoute(pathname, codesPermissions.codes);

		if (!hasRouteAccess) {
			return NextResponse.redirect(new URL("/home", request.url));
		}
	} else if (
		publicRoutes.includes(pathname) &&
		access_token &&
		!pathname.includes("/home")
	) {
		return NextResponse.redirect(new URL("/home", request.url));
	}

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
