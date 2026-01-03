"use client";

import { redirect } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import Dismissing from "@/components/ui/alerts/Dismissing";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ALERT_TYPES } from "@/constant/constant";
import type { AlertType } from "@/constant/types";
import { useAuth } from "@/hooks/useAuth";
import { loginUser } from "@/lib/auth";

export default function Home() {
	const tLogin = useTranslations("loginForm");
	const tCommon = useTranslations("common");
	const tLoginPage = useTranslations("login");

	const [alertMessage, setAlertMessage] = useState<string | null>(null);
	const [alertType, setAlertType] = useState<AlertType>(ALERT_TYPES.SUCCESS);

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
				setAlertMessage("Invalid form data");
				setAlertType(ALERT_TYPES.ERROR);
				return false;
			}
			setLoading(true);
			console.log("Submitting login for:", email, password);
			const body = { email, password };
			const response = await loginUser(body);
			if (response.status !== 200) {
				setAlertMessage("Login failed. Please check your credentials.");
				setAlertType(ALERT_TYPES.ERROR);
				return false;
			}

			setAlertMessage("Login successful!");
			setAlertType(ALERT_TYPES.SUCCESS);
			setTimeout(() => {
				window.location.href = "/dashboard";
			}, 1000);
			return true;
		} catch (error) {
			console.error("An error occurred during login:", error);
			setAlertMessage("An error occurred. Please try again.");
			setAlertType(ALERT_TYPES.ERROR);
			return false;
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (!alertMessage) return;
		const timer = setTimeout(() => setAlertMessage(null), 5000);
		return () => clearTimeout(timer);
	}, [alertMessage]);

	return (
		<div
			className="min-h-screen flex justify-center items-center border-8 "
			style={{
				minHeight: "100vh",
				background: "linear-gradient(135deg, #020617 50%, #fff 50%)",
			}}
		>
			{/* Main Content */}
			<main className="p-4 flex flex-row items-center">
				{alertMessage && <Dismissing text={alertMessage} type={alertType} />}

				{/* Texto descriptivo */}
				<section className="flex flex-col space-y-8 w-1/2 pe-48">
					<div className="space-y-4">
						<Text
							textVariant={"heading.h1"}
							className="text-center text-gray-100"
						>
							{tLoginPage("welcomeBack")}
						</Text>
					</div>
					<div className="space-y-4">
						<Text
							textVariant={"body.medium"}
							className="text-center text-gray-100"
						>
							{tLoginPage("description")}
						</Text>
						<Text
							textVariant={"body.medium"}
							className="text-blue-700 text-center"
						>
							{tLoginPage("footerText")}
						</Text>
					</div>
				</section>

				{/* Formualario de incio de sesión */}
				<section className="flex flex-col gap-6 w-1/2 ps-48 justify-center items-center">
					<Text textVariant={"heading.h3"}>{tLogin("title")}</Text>
					<div className="md:col-span-2 p-6 space-y-4">
						<form
							onSubmit={submitLoginForm}
							className="space-y-4 flex flex-col justify-center items-center"
						>
							<div className="flex flex-row gap-4 w-full">
								<div className="relative">
									<FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-900 dark:text-gray-200" />
									<input
										id="email"
										name="email"
										type="email"
										className="w-full p-2 pl-10 border-0 border-b-2 border-b-slate-900 focus:border-b-4 focus:border-b-slate-950 outline-none transition-all"
										required
										placeholder={tLogin("emailPlaceholder")}
									/>
								</div>
								<div className="relative">
									<FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-900 dark:text-gray-200" />
									<input
										id="password"
										name="password"
										type="password"
										className="w-full p-2 pl-10 border-0 border-b-2 border-b-slate-900 focus:border-b-4 focus:border-b-slate-950 outline-none transition-all"
										required
										placeholder={tLogin("passwordPlaceholder")}
									/>
								</div>
							</div>
							<div className="pt-4">
								<Button type="submit" variant="outline" disabled={loading}>
									{loading ? (
										<p>{tCommon("loading")}</p>
									) : (
										tLogin("loginButton")
									)}
								</Button>
							</div>
						</form>
					</div>
				</section>
			</main>
		</div>
	);
}
