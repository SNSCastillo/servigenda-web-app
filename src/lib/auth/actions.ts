"use server";

import axios from "axios";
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
		const response = await axios.post(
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
			return {
				success: false,
				error: response.data?.error || "Invalid credentials",
			};
		}

		const data = response.data;
		const {
			access_token,
			refresh_token,
			access_expires_at,
			refresh_expires_at,
			user,
		} = data;

		// Guardar tokens en cookies httpOnly (más seguro)
		const cookieStore = await cookies();
		cookieStore.set("access_token", access_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: access_expires_at, // 15 min
		});

		cookieStore.set("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: refresh_expires_at, // 7 días
		});

		cookieStore.set("user", JSON.stringify(user), {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: 60 * 60 * 24 * 7, // 7 días
		});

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
	const refresh_token = cookieStore.get("refresh_token")?.value;

	if (refresh_token) {
		// Informar al backend sobre el logout
		await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/logout`, {
			refresh_token,
		});
	}

	// Eliminar todas las cookies
	cookieStore.delete("access_token");
	cookieStore.delete("refresh_token");
	cookieStore.delete("user");

	return { success: true };
}

export async function getAuthStatus() {
	try {
		const cookieStore = await cookies();
		const access_token = cookieStore.get("access_token")?.value;
		const user = cookieStore.get("user")?.value;

		if (!access_token || !user) {
			return {
				isAuth: false,
				user: null,
			};
		}

		const response = await axios.get(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/status`,
			{
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${access_token}`,
				},
			},
		);

		if (response.status !== 200) {
			return {
				isAuth: false,
				user: null,
			};
		}

		return {
			isAuth: true,
			user: JSON.parse(user),
		};
	} catch (error) {
		console.error("Error al obtener el estado de autenticación:", error);
		return {
			isAuth: false,
			user: null,
		};
	}
}

export async function refreshTokenAction() {
	try {
		console.debug("Solicitando un access token con el refresh token");
		const cookieStore = await cookies();
		const refresh_token = cookieStore.get("refresh_token")?.value;

		if (!refresh_token) {
			throw new Error("No refresh token available");
		}

		const response = await axios.post(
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
			throw new Error("Failed to refresh token");
		}

		const data = response.data;
		const { access_token, access_expires_at } = data;

		cookieStore.set("access_token", access_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			maxAge: access_expires_at, // 7 días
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
