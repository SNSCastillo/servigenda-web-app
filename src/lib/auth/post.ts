import axios from "axios";
import Cookies from "js-cookie";

export async function loginUser({
	email,
	password,
}: {
	email: string;
	password: string;
}) {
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

		const { access_token, refresh_token } = response.data;

		// js-cookie
		Cookies.set("access_token", access_token, { expires: 7 });
		Cookies.set("refresh_token", refresh_token, { expires: 30 });

		localStorage.setItem("access_token", access_token);
		localStorage.setItem("refresh_token", refresh_token);

		return response;
	} catch (error) {
		if (axios.isAxiosError(error) && error.response) {
			console.error("Backend error:", error.response.data);
			throw new Error(error.response.data.message || "Login failed");
		}
		throw error;
	}
}

export async function logout() {
	try {
		const refresh_token = Cookies.get("refresh_token");
		if (refresh_token) {
			await axios.post(
				`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/logout`,
				{ refresh_token },
				{
					headers: {
						"Content-Type": "application/json",
					},
				},
			);
		}
	} catch (error) {
		console.error("Logout error:", error);
	} finally {
		Cookies.remove("access_token");
		Cookies.remove("refresh_token");
		localStorage.removeItem("access_token");
		localStorage.removeItem("refresh_token");
	}
}

export async function refreshAccessToken() {
	try {
		const refresh_token = Cookies.get("refresh_token");
		if (!refresh_token) throw new Error("No refresh token available");
		const response = await axios.post(
			`${process.env.NEXT_PUBLIC_API_BASE_URL}auth/refresh`,
			{ refresh_token },
			{
				headers: {
					"Content-Type": "application/json",
				},
			},
		);
		const { access_token } = response.data;
		Cookies.set("access_token", access_token, { expires: 7 });
		localStorage.setItem("access_token", access_token);
		return access_token;
	} catch (error) {
		console.error("Refresh token error:", error);
		throw error;
	}
}
