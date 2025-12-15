"use client";

import { redirect } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguajeSwitcher";
import { Text } from "@/components/ui/Text";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useAuth } from "@/hooks/useAuth";
import request from "@/i18n/request";
import { loginUser } from "@/lib/auth";

export default function Home() {
	const tHome = useTranslations("home");
	const tLogin = useTranslations("loginForm");
	const tCommon = useTranslations("common");

	const { isAuth } = useAuth();

	if (isAuth) {
		redirect("/dashboard");
	}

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
				<div className="flex flex-row gap-2">
					<ThemeToggle />
					<LanguageSwitcher />
				</div>
				{}
			</header>

			{/* Main Content */}
			<main className="p-8 space-y-8 flex flex-col max-w-4xl mx-auto">
				{/* Formualario de incio de sesión */}
				<section className="flex flex-col gap-6">
					<div className="md:col-span-2 p-6 border rounded-lg space-y-4">
						<Text size="large">{tLogin("title")}</Text>
						<form onSubmit={submitLoginForm} className="space-y-4">
							<div>
								<label htmlFor="email" className="block mb-1">
									{tLogin("email")}
								</label>
								<div className="relative">
									<FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700 dark:text-gray-200" />
									<input
										id="email"
										name="email"
										type="email"
										className="w-full p-2 pl-10 border rounded"
										required
									/>
								</div>
							</div>
							<div>
								<label htmlFor="password" className="block mb-1">
									{tLogin("password")}
									<div className="relative">
										<FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700 dark:text-gray-200" />
										<input
											id="password"
											name="password"
											type="password"
											className="w-full p-2 pl-10 border rounded"
											required
										/>
									</div>
								</label>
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
						<Text className="text-blue-700">{tLogin("signUp")}</Text>
					</div>
				</section>
			</main>
		</div>
	);
}
