import type { NextRequest } from "next/server";
import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlMiddleware = createIntlMiddleware(routing);

export function proxy(request: NextRequest) {
	const pathname = request.nextUrl.pathname;

	// Rutas públicas
	if (pathname.includes("/")) {
		return intlMiddleware(request);
	}

	// Rutas protegidas (dashboard)
	if (pathname.includes("/dashboard")) {
		// Obtenemos el access token en las cookies
		const accessToken = request.cookies.get("access_token")?.value;

		if (!accessToken) {
			return Response.redirect(new URL("/", request.url));
		}
	}

	return intlMiddleware(request);
}

export const config = {
	matcher: [
		"/(secure)/:path*",
		"/dashboard/:path*",
		"/((?!api|_next|_vercel|.*\\..*).*)",
		"/([\\w-]+)?/users/(.+)",
	],
};
