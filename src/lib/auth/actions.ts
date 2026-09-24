"use server";

import { cookies } from "next/headers";
import type { AuthUser, DataReturn } from "@/constant";
import { api, isApiError } from "@/lib/api/axios";

const ACCESS_TOKEN_COOKIE = "access_token";
const REFRESH_TOKEN_COOKIE = "refresh_token";
const USER_COOKIE = "user";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

type ErrorResponse = {
	error?: string;
};

type LoginResponse = {
	access_token: string;
	refresh_token: string;
	access_expires_at: number;
	refresh_expires_at: number;
	user: AuthUser;
};

type RefreshResponse = {
	access_token: string;
	access_expires_at: number;
};

function getCookieOptions(maxAge: number) {
	return {
		httpOnly: true,
		secure: process.env.NODE_ENV === "production",
		sameSite: "lax" as const,
		maxAge,
	};
}

async function clearSessionCookies() {
	const cookieStore = await cookies();
	cookieStore.delete(ACCESS_TOKEN_COOKIE);
	cookieStore.delete(REFRESH_TOKEN_COOKIE);
	cookieStore.delete(USER_COOKIE);
}

function isUnauthorizedError(error: unknown): boolean {
	return isApiError(error) && error.response?.status === 401;
}

/**
 * Server Actions para autenticación
 * - Se ejecutan en el servidor
 * - Más seguras que client-side
 * - No exponen API keys en el cliente
 */

/**
 * @param token - JWT token completo
 * @returns Objeto con el payload decodificado, o null si falla
 */
function extractJWTSecondPart(token: string): Record<string, unknown> | null {
	try {
		const parts = token.split(".");
		if (parts.length !== 3) {
			console.error("Invalid JWT format");
			return null;
		}

		let payload = parts[1];
		payload = payload.replace(/-/g, "+").replace(/_/g, "/");
		while (payload.length % 4 !== 0) {
			payload += "=";
		}

		const decodedPayload = Buffer.from(payload, "base64").toString("utf-8");
		return JSON.parse(decodedPayload);
	} catch (error) {
		console.error("Error decoding JWT:", error);
		return null;
	}
}

export async function loginAction(formData: FormData): Promise<DataReturn> {
	const email = formData.get("email") as string;
	const password = formData.get("password") as string;

	if (!email || !password) {
		return {
			success: false,
			error: "Email and password are required",
		};
	}

	try {
		const response = await api.post<LoginResponse | ErrorResponse>(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/login`,
			{
				userName: email,
				password,
			},
			{
				headers: {
					"Content-Type": "application/json",
				},
			},
		);

		if (response.status !== 201) {
			const errorMessage =
				"error" in response.data && typeof response.data.error === "string"
					? response.data.error
					: "Invalid credentials";

			return {
				success: false,
				error: errorMessage,
			};
		}

		const data = response.data as LoginResponse;
		const {
			access_token,
			refresh_token,
			access_expires_at,
			refresh_expires_at,
			user,
		} = data;

		const cookieStore = await cookies();
		cookieStore.set(
			ACCESS_TOKEN_COOKIE,
			access_token,
			getCookieOptions(access_expires_at),
		);

		cookieStore.set(
			REFRESH_TOKEN_COOKIE,
			refresh_token,
			getCookieOptions(refresh_expires_at),
		);

		cookieStore.set(
			USER_COOKIE,
			JSON.stringify(user),
			getCookieOptions(SESSION_MAX_AGE),
		);

		return {
			success: true,
			data: { user },
		};
	} catch (e) {
		console.error("Error", e);
		return {
			success: false,
			error: "Invalid credentials",
		};
	}
}

export async function logoutAction() {
	const cookieStore = await cookies();
	const refresh_token = cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;

	try {
		if (refresh_token) {
			await api.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/logout`, {
				refresh_token,
			});
		}
	} finally {
		await clearSessionCookies();
	}

	return { success: true };
}

async function validateAccessToken(accessToken: string) {
	return api.get<AuthUser>(
		`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/status`,
		{
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
		},
	);
}

async function readSessionCookies() {
	const cookieStore = await cookies();

	return {
		accessToken: cookieStore.get(ACCESS_TOKEN_COOKIE)?.value,
		refreshToken: cookieStore.get(REFRESH_TOKEN_COOKIE)?.value,
		user: cookieStore.get(USER_COOKIE)?.value,
	};
}

export async function getAuthStatus() {
	const session = await readSessionCookies();

	if (!session.accessToken || !session.user) {
		return { isAuth: false, user: null };
	}

	try {
		await validateAccessToken(session.accessToken);

		return {
			isAuth: true,
			user: JSON.parse(session.user) as AuthUser,
		};
	} catch (error) {
		if (!isUnauthorizedError(error)) {
			console.error("Error al validar la sesión:", error);
		}

		return { isAuth: false, user: null };
	}
}

export async function refreshTokenAction(refresh_token?: string) {
	try {
		console.debug("Solicitando un access token con el refresh token");
		if (!refresh_token) {
			throw new Error("No refresh token available");
		}
		const response = await api.post<RefreshResponse | ErrorResponse>(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/refresh`,
			{
				refresh_token,
			},
			{
				headers: {
					"Content-Type": "application/json",
				},
			},
		);

		if (response.status !== 201) {
			return {
				success: false,
				error: "Failed to refresh token",
			};
		}

		const data = response.data as RefreshResponse;
		const { access_token, access_expires_at } = data;
		const cookieStore = await cookies();

		cookieStore.set(
			ACCESS_TOKEN_COOKIE,
			access_token,
			getCookieOptions(access_expires_at),
		);

		return {
			success: true,
			access_token,
		};
	} catch (error) {
		if (!isUnauthorizedError(error)) {
			console.error("Refresh token error:", error);
		}
		await clearSessionCookies();
		return {
			success: false,
			error: "Failed to refresh token",
		};
	}
}

/**
 * Extrae los códigos (permisos) almacenados en el access_token
 * @returns Objeto con success, codes (array de strings) o error
 */
export async function getCodesFromToken(accessToken: string): Promise<{
	success: boolean;
	codes?: string[];
	error?: string;
}> {
	const payload = extractJWTSecondPart(accessToken);

	if (!payload) {
		return {
			success: false,
			error: "Invalid token format",
		};
	}

	const codes = payload.permissions;
	return {
		success: true,
		codes: Array.isArray(codes)
			? codes.filter((code): code is string => typeof code === "string")
			: [],
	};
}
