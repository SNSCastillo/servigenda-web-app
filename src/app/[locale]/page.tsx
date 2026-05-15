"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import Dismissing from "@/components/ui/alerts/dismissing";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import { Text } from "@/components/ui/text";
import { ALERT_TYPES } from "@/constant/constant";
import type { AlertType } from "@/constant/types";
import { loginAction } from "@/lib/auth";

export default function Home() {
	const tLogin = useTranslations("loginForm");
	const tCommon = useTranslations("common");
	const tLoginPage = useTranslations("login");

	const [alertMessage, setAlertMessage] = useState<string | null>(null);
	const [alertType, setAlertType] = useState<AlertType>(ALERT_TYPES.SUCCESS);
	const [loading, setLoading] = useState(false);

	const submitLoginForm = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);

		try {
			const formData = new FormData(e.currentTarget);
			const result = await loginAction(formData);

			if (!result.success) {
				setAlertMessage(result?.error);
				setAlertType(ALERT_TYPES.ERROR);
				setLoading(false);
				return;
			}

			setAlertMessage("Login successful!");
			setAlertType(ALERT_TYPES.SUCCESS);

			window.location.href = "/home";
		} catch (error) {
			console.error("An error occurred during login:", error);
			setAlertMessage("An error occurred. Please try again.");
			setAlertType(ALERT_TYPES.ERROR);
			setLoading(false);
		}
	};

	return (
		<div
			className="min-h-screen flex items-center justify-center w-full relative p-4"
			style={{
				background: `linear-gradient(45deg, #1a1a1a 0%, #003366 100%),
        repeating-linear-gradient(
          45deg,
          rgba(0, 255, 255, 0.1) 0px,
          rgba(0, 255, 255, 0.1) 20px,
          rgba(0, 255, 0, 0.1) 20px,
          rgba(0, 255, 0, 0.1) 40px
        ),
        radial-gradient(
          circle at 50% 50%,
          rgba(32, 196, 232, 0.3) 0%,
          rgba(76, 201, 240, 0.1) 100%
        )`,
				backgroundBlendMode: "normal, overlay, overlay",
			}}
		>
			{/* Alert positioned fixed */}
			{alertMessage && (
				<div className="fixed top-4 right-4 z-50 animate-fade-in">
					<Dismissing text={alertMessage} type={alertType} />
				</div>
			)}

			{/* Main Content - Responsive Card */}
			<main className="w-full max-w-6xl mx-auto">
				<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
					{/* Left Section - Welcome Message */}
					<section className="space-y-6 text-center lg:text-left order-2 lg:order-1">
						<div className="space-y-4">
							<Text
								textVariant="heading.h1"
								className="text-white text-4xl lg:text-5xl xl:text-6xl font-display font-bold"
							>
								{tLoginPage("welcomeBack")}
							</Text>
							<div className="w-24 h-1 bg-secondary mx-auto lg:mx-0" />
						</div>
						<Text
							textVariant="body.large"
							className="text-slate-300 text-lg leading-relaxed max-w-lg mx-auto lg:mx-0"
						>
							{tLoginPage("description")}
						</Text>
						<Text
							textVariant="body.medium"
							className="text-slate-400 max-w-lg mx-auto lg:mx-0"
						>
							{tLoginPage("footerText")}
						</Text>
					</section>

					{/* Right Section - Login Form Card */}
					<section className="order-1 lg:order-2">
						<div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 lg:p-10 border border-slate-200 dark:border-slate-700">
							<div className="space-y-6">
								{/* Form Header */}
								<div className="text-center space-y-2">
									<Text
										textVariant="heading.h3"
										className="text-slate-900 dark:text-white text-2xl font-bold"
									>
										{tLogin("title")}
									</Text>
									<div className="w-16 h-1 bg-secondary mx-auto" />
								</div>

								{/* Login Form */}
								<form onSubmit={submitLoginForm} className="space-y-6">
									{/* Email Input */}
									<div className="space-y-2">
										<label
											htmlFor="email"
											className="block text-sm font-medium text-slate-700 dark:text-slate-300"
										>
											{tLogin("emailPlaceholder")}
										</label>
										<div className="relative">
											<div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
												<FaEnvelope className="w-5 h-5" />
											</div>
											<input
												id="email"
												name="email"
												type="email"
												className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-secondary focus:ring-2 focus:ring-secondary focus:ring-opacity-20 outline-none transition-all duration-200"
												required
												placeholder={tLogin("emailPlaceholder")}
												disabled={loading}
											/>
										</div>
									</div>

									{/* Password Input */}
									<div className="space-y-2">
										<label
											htmlFor="password"
											className="block text-sm font-medium text-slate-700 dark:text-slate-300"
										>
											{tLogin("passwordPlaceholder")}
										</label>
										<div className="relative">
											<div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
												<FaLock className="w-5 h-5" />
											</div>
											<input
												id="password"
												name="password"
												type="password"
												className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:border-secondary focus:ring-2 focus:ring-secondary focus:ring-opacity-20 outline-none transition-all duration-200"
												required
												placeholder={tLogin("passwordPlaceholder")}
												disabled={loading}
											/>
										</div>
									</div>

									{/* Submit Button */}
									<div className="pt-2">
										<Button
											type="submit"
											variant="secondary"
											disabled={loading}
											className="w-full"
											aria-label={
												loading ? "Logging in..." : "Log in to your account"
											}
										>
											{loading ? (
												<span className="flex items-center justify-center gap-3">
													<Loading size="sm" variant="white" />
													<span>{tCommon("loading")}</span>
												</span>
											) : (
												tLogin("loginButton")
											)}
										</Button>
									</div>
								</form>
							</div>
						</div>
					</section>
				</div>
			</main>
		</div>
	);
}
