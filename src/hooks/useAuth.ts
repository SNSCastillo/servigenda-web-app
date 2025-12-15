"use client";

import { useEffect, useState } from "react";

export function useAuth() {
	const [isAuth, setIsAuth] = useState(false);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function refreshAccessToken() {
			const refresh_token = localStorage.getItem("refresh_token");

			if (!refresh_token) {
				return false;
			}

			try {
				const response = await fetch("/api/auth/refresh", {
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({ refresh_token }),
				});

				if (response.ok) {
					const { access_token } = await response.json();
					localStorage.setItem("access_token", access_token);
					setIsAuth(true);
					return true;
				}
			} catch (error) {
				console.error("Token refresh failed:", error);
			}

			return false;
		}

		async function checkAuth() {
			const access_token = localStorage.getItem("access_token");

			if (!access_token) {
				setLoading(false);
				return;
			}

			try {
				const response = await fetch("/api/auth/verify", {
					headers: { Authorization: `Bearer ${access_token}` },
				});

				if (response.ok) {
					setIsAuth(true);
				} else {
					await refreshAccessToken();
				}
			} catch (error) {
				console.error("Auth check failed:", error);
			} finally {
				setLoading(false);
			}
		}

		checkAuth();
	}, []);

	return { isAuth, loading };
}
