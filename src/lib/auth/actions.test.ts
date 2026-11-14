import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	getAuthStatus,
	loginAction,
	logoutAction,
	refreshTokenAction,
} from "./actions";

const { mockAxiosRequest } = vi.hoisted(() => ({
	mockAxiosRequest: vi.fn(),
}));

const mockCookieStore = {
	get: vi.fn(),
	set: vi.fn(),
	delete: vi.fn(),
};

vi.mock("next/headers", () => ({
	cookies: vi.fn(async () => mockCookieStore),
}));

vi.mock("axios", () => ({
	default: {
		create: vi.fn(() => ({
			request: mockAxiosRequest,
			get: vi.fn(),
			post: vi.fn(),
		})),
		isAxiosError: (error: unknown) =>
			Boolean(error) &&
			typeof error === "object" &&
			error &&
			"isAxiosError" in error &&
			(error as { isAxiosError?: boolean }).isAxiosError === true,
	},
}));

describe("auth actions", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockCookieStore.get.mockImplementation((name: string) => {
			if (name === "refresh_token") return { value: "refresh-token-123" };
			if (name === "access_token") return { value: "access-token-123" };
			if (name === "user")
				return {
					value: JSON.stringify({
						id: "u1",
						email: "test@example.com",
						username: "test",
						isVerified: true,
						avatar: "",
					}),
				};
			return undefined;
		});
	});

	it("requiere email y password para iniciar sesión", async () => {
		const formData = new FormData();
		const result = await loginAction(formData);

		expect(result).toEqual({
			success: false,
			error: "Email and password are required",
		});
		expect(mockAxiosRequest).not.toHaveBeenCalled();
	});

	it("guarda la sesión y devuelve el usuario cuando el login responde 201", async () => {
		const formData = new FormData();
		formData.set("email", "test@example.com");
		formData.set("password", "secret");

		mockAxiosRequest.mockResolvedValue({
			status: 201,
			statusText: "Created",
			headers: {},
			data: {
				access_token: "access-token",
				refresh_token: "refresh-token",
				access_expires_at: 3600,
				refresh_expires_at: 604800,
				user: {
					id: "u1",
					email: "test@example.com",
					username: "test",
					isVerified: true,
					avatar: "",
					permissions: ["sales:access"],
				},
			},
		});

		const result = await loginAction(formData);

		expect(mockAxiosRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				url: `${process.env.NEXT_PUBLIC_API_BASE_URL}auth/login`,
				method: "POST",
				data: {
					userName: "test@example.com",
					password: "secret",
				},
				headers: { "Content-Type": "application/json" },
			}),
		);
		expect(mockCookieStore.set).toHaveBeenCalledWith(
			"access_token",
			"access-token",
			expect.objectContaining({ maxAge: 3600 }),
		);
		expect(mockCookieStore.set).toHaveBeenCalledWith(
			"refresh_token",
			"refresh-token",
			expect.objectContaining({ maxAge: 604800 }),
		);
		expect(mockCookieStore.set).toHaveBeenCalledWith(
			"user",
			JSON.stringify({
				id: "u1",
				email: "test@example.com",
				username: "test",
				isVerified: true,
				avatar: "",
				permissions: ["sales:access"],
			}),
			expect.objectContaining({ maxAge: 3600 }),
		);
		expect(result).toEqual({
			success: true,
			data: {
				user: {
					id: "u1",
					email: "test@example.com",
					username: "test",
					isVerified: true,
					avatar: "",
					permissions: ["sales:access"],
				},
			},
		});
	});

	it("devuelve sesión no autenticada cuando no hay token o usuario", async () => {
		mockCookieStore.get.mockReturnValue(undefined);

		await expect(getAuthStatus()).resolves.toEqual({
			isAuth: false,
			user: null,
		});
	});

	it("marca la sesión como no autenticada cuando el access token responde 401", async () => {
		mockAxiosRequest.mockRejectedValue({
			isAxiosError: true,
			response: { status: 401 },
		});

		await expect(getAuthStatus()).resolves.toEqual({
			isAuth: false,
			user: null,
		});
	});

	it("intenta cerrar sesión con refresh token y limpia cookies al final", async () => {
		mockAxiosRequest.mockResolvedValue({
			status: 200,
			statusText: "OK",
			headers: {},
			data: {},
		});

		await expect(logoutAction()).resolves.toEqual({ success: true });
		expect(mockAxiosRequest).toHaveBeenCalledWith(
			expect.objectContaining({
				url: `${process.env.NEXT_PUBLIC_API_BASE_URL}auth/logout`,
				method: "POST",
				data: { refresh_token: "refresh-token-123" },
			}),
		);
		expect(mockCookieStore.delete).toHaveBeenCalledWith("access_token");
		expect(mockCookieStore.delete).toHaveBeenCalledWith("refresh_token");
		expect(mockCookieStore.delete).toHaveBeenCalledWith("user");
	});

	it("actualiza el access token y el usuario al renovar la sesión", async () => {
		const user = {
			id: "u1",
			email: "test@example.com",
			username: "test",
			isVerified: true,
			avatar: "",
			permissions: ["sales:access"],
		};

		mockAxiosRequest.mockResolvedValue({
			status: 201,
			statusText: "Created",
			headers: {},
			data: {
				access_token: "new-access-token",
				access_expires_at: 900,
				user,
			},
		});

		await expect(refreshTokenAction("refresh-token-123")).resolves.toEqual({
			success: true,
			message: "Token refreshed successfully",
		});
		expect(mockCookieStore.set).toHaveBeenCalledWith(
			"access_token",
			"new-access-token",
			expect.objectContaining({ maxAge: 900 }),
		);
		expect(mockCookieStore.set).toHaveBeenCalledWith(
			"user",
			JSON.stringify(user),
			expect.objectContaining({ maxAge: 900 }),
		);
	});

	it("retorna error y limpia cookies si el refresh token falla con 401", async () => {
		mockAxiosRequest.mockRejectedValue({
			isAxiosError: true,
			response: { status: 401 },
		});

		await expect(refreshTokenAction("refresh-token-123")).resolves.toEqual({
			success: false,
			error: "Failed to refresh token",
		});
		expect(mockCookieStore.delete).toHaveBeenCalledWith("access_token");
		expect(mockCookieStore.delete).toHaveBeenCalledWith("refresh_token");
		expect(mockCookieStore.delete).toHaveBeenCalledWith("user");
	});
});
