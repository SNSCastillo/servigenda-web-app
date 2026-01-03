"use client";

import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguajeSwitcher";
import { Text } from "@/components/ui/Text";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { logout } from "@/lib/auth";

async function cerrar() {
	try {
		await logout();
		Cookies.remove("access_token");
		Cookies.remove("refresh_token");
		localStorage.removeItem("access_token");
		localStorage.removeItem("refresh_token");
		window.location.href = "/";
	} catch (error) {
		console.error("Error during logout:", error);
	}
}

export default function Dashboard() {
	const tHome = useTranslations("home");

	return (
		<Fragment>
			<header className="flex justify-between items-center p-6 border-b">
				<Text>{tHome("title")}</Text>
				<div className="flex flex-row gap-2">
					<ThemeToggle />
					<LanguageSwitcher />
				</div>
				{}
			</header>

			<button type="button" onClick={cerrar}>
				Cerrar sesión
			</button>
		</Fragment>
	);
}
