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
