"use client";

import Cookies from "js-cookie";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Fragment } from "react/jsx-runtime";
import Dismissing from "@/components/ui/alerts/Dismissing";
import { LanguageSwitcher } from "@/components/ui/LanguajeSwitcher";
import { Text } from "@/components/ui/Text";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ALERT_TYPES, type AlertType } from "@/constant";
import { usePermissionContext } from "@/context/app";
import { logout } from "@/lib/auth";

async function cerrar() {
	try {
		const response = await logout();
		Cookies.remove("access_token");
		Cookies.remove("refresh_token");
		localStorage.removeItem("access_token");
		localStorage.removeItem("refresh_token");
		window.location.href = "/";
		return response;
	} catch (error) {
		console.error("Error during logout:", error);
		return null;
	}
}

export default function DashboardPage() {
	const { user, roles, messageNotification } = usePermissionContext();
	console.log("User:", user);
	console.log("Roles:", roles);
	console.log("Message Notification:", messageNotification);

	const tHome = useTranslations("home");
	const [message, setMessage] = useState<string | null>(null);
	const [alertType, setAlertType] = useState<AlertType>(ALERT_TYPES.SUCCESS);

	const cerrarSesion = async () => {
		const response = await cerrar();
		console.log("Response from cerrar():", response);
		if (!response || !response.success) {
			console.error("Error al cerrar la sesión");
			setMessage("Error al cerrar la sesión");
			setAlertType(ALERT_TYPES.ERROR);
			return;
		}
		setMessage("Sesión cerrada exitosamente");
		console.log("Sesión cerrada exitosamente");
		setAlertType(ALERT_TYPES.SUCCESS);
	};

	return (
		<Fragment>
			<header className="flex justify-between items-center p-6 border-b">
				<Text textVariant={"heading.h1"} className="text-center text-gray-100">
					{tHome("title")}
				</Text>
				<div className="flex flex-row gap-2">
					<ThemeToggle />
					<LanguageSwitcher />
				</div>
				{}
			</header>
			{message && <Dismissing text={message} type={alertType} />}
			<button
				type="button"
				onClick={cerrarSesion}
				className="mt-4 px-4 py-2 bg-red-600 text-white rounded"
			>
				Cerrar sesión
			</button>
		</Fragment>
	);
}
