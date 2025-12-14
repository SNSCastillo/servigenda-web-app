"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguajeSwitcher";
import { Text } from "@/components/ui/Text";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import request from "@/i18n/request";
import { loginUser } from "@/lib/auth";

export default function Home() {
	const tHome = useTranslations("home");
	const tLogin = useTranslations("loginForm");
	const tCommon = useTranslations("common");

	const [loading, setLoading] = useState(false);

	const submitLoginForm = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const email = formData.get("email");
		const password = formData.get("password");
		try {
			if (typeof email !== "string" || typeof password !== "string") {
				throw new Error("Invalid form data");
			}
			setLoading(true);
			console.log("Submitting login for:", email, password);
			const body = { email, password };
			const response = await loginUser(body);
			if (!response) {
				throw new Error("Login failed");
			}

			// Redirigimos
			response.request = request;
			window.location.href = "/dashboard";
			return true;
		} catch (error) {
			console.error("Error submitting form:", error);
			return false;
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen">
			{/* Header */}
			<header className="flex justify-between items-center p-6 border-b">
				<Text>{tHome("title")}</Text>
				<ThemeToggle />
				<LanguageSwitcher />
			</header>

			{/* Main Content */}
			<main className="p-8 space-y-8">
				{/* Hero */}
				<section className="text-center space-y-4">
					<Text>{tHome("subtitle")}</Text>
					<Text size="large">{tHome("description")}</Text>
					<Button variant="primary">{tHome("bookButton")}</Button>
				</section>

				{/* Formualario de incio de sesión */}
				<section className="grid grid-cols-1 md:grid-cols-3 gap-6">
					<div className="md:col-span-2 p-6 border rounded-lg space-y-4">
						<Text size="large">{tLogin("title")}</Text>
						<form onSubmit={submitLoginForm} className="space-y-4">
							<div>
								<label htmlFor="email" className="block mb-1">
									{tLogin("email")}
								</label>
								<input
									id="email"
									name="email"
									type="email"
									className="w-full p-2 border rounded"
									required
								/>
							</div>
							<div>
								<label htmlFor="password" className="block mb-1">
									{tLogin("password")}
								</label>
								<input
									id="password"
									name="password"
									type="password"
									className="w-full p-2 border rounded"
									required
								/>
							</div>
							<Button type="submit" variant="primary" disabled={loading}>
								{tLogin("loginButton")}
							</Button>
							{}
							{loading && <p>{tCommon("loading")}</p>}
						</form>
					</div>
					<div className="p-6 border rounded-lg">
						<Text size="large">{tLogin("noAccount")}</Text>
						<Text>{tLogin("signUp")}</Text>
					</div>
				</section>
			</main>
		</div>
	);
}
