"use server";

import { cookies } from "next/headers";

/**
 * Server Actions para autenticación
 * - Se ejecutan en el servidor
 * - Más seguras que client-side
 * - No exponen API keys en el cliente
 */

/**
 * Extrae y decodifica SOLO el payload (segunda parte) de un JWT sin verificar la firma
 * Nota: Un JWT tiene 3 partes (header.payload.signature), esta función solo decodifica el payload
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

		// Decodificar el payload (segunda parte) usando base64url
		let payload = parts[1];
		// Convertir base64url a base64 estándar
		payload = payload.replace(/-/g, "+").replace(/_/g, "/");
		// Agregar padding si es necesario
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

export async function loginAction(formData: FormData) {
	const email = formData.get("email") as string;
	const password = formData.get("password") as string;

	if (!email || !password) {
		return {
			success: false,
			error: "Email and password are required",
		};
	}

	try {
		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/login`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					userName: email,
					password,
				}),
			},
		);

		if (!response.ok) {
			return {
				success: false,
				error: "Invalid credentials",
			};
		}

		const data = await response.json();
		const { access_token, refresh_token, user } = data;

		// Guardar tokens en cookies httpOnly (más seguro)
		const cookieStore = await cookies();
		cookieStore.set("access_token", access_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 7, // 7 días
		});

		cookieStore.set("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 30, // 30 días
		});

		cookieStore.set("user", JSON.stringify(user), {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 30, // 30 días
		});

		return {
			success: true,
			data: { user },
		};
	} catch (error) {
		console.error("Login error:", error);
		return {
			success: false,
			error: "An error occurred during login",
		};
	}
}

export async function logoutAction() {
	try {
		const cookieStore = await cookies();
		const refresh_token = cookieStore.get("refresh_token")?.value;

		if (refresh_token) {
			// Informar al backend sobre el logout
			await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/logout`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ refresh_token }),
			});
		}

		// Eliminar todas las cookies
		cookieStore.delete("access_token");
		cookieStore.delete("refresh_token");
		cookieStore.delete("user");

		return { success: true };
	} catch (error) {
		console.error("Logout error:", error);
		return { success: false };
	}
}

export async function getAuthStatus() {
	const cookieStore = await cookies();
	const access_token = cookieStore.get("access_token")?.value;
	const user = cookieStore.get("user")?.value;

	if (!access_token || !user) {
		return {
			isAuth: false,
			user: null,
		};
	}

	try {
		return {
			isAuth: true,
			user: JSON.parse(user),
		};
	} catch {
		return {
			isAuth: false,
			user: null,
		};
	}
}

export async function refreshTokenAction() {
	try {
		const cookieStore = await cookies();
		const refresh_token = cookieStore.get("refresh_token")?.value;

		if (!refresh_token) {
			throw new Error("No refresh token available");
		}

		const response = await fetch(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/refresh`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ refresh_token }),
			},
		);

		if (!response.ok) {
			throw new Error("Failed to refresh token");
		}

		const data = await response.json();
		const { access_token } = data;

		cookieStore.set("access_token", access_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 7, // 7 días
		});

		return {
			success: true,
			access_token,
		};
	} catch (error) {
		console.error("Refresh token error:", error);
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
export async function getCodesFromToken(): Promise<{
	success: boolean;
	codes?: string[];
	error?: string;
}> {
	try {
		const cookieStore = await cookies();
		const access_token = cookieStore.get("access_token")?.value;

		if (!access_token) {
			return {
				success: false,
				error: "No access token found",
			};
		}

		const payload = extractJWTSecondPart(access_token);

		if (!payload) {
			return {
				success: false,
				error: "Invalid token format",
			};
		}

		// Extraer los códigos del payload
		const codes = payload.permissions as string[] | undefined;

		if (!codes || !Array.isArray(codes)) {
			return {
				success: true,
				codes: [],
			};
		}

		return {
			success: true,
			codes,
		};
	} catch (error) {
		console.error("Error extracting codes from token:", error);
		return {
			success: false,
			error: "Failed to extract codes from token",
		};
	}
}
