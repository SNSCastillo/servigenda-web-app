"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Fragment } from "react/jsx-runtime";
import Dismissing from "@/components/ui/alerts/Dismissing";
import { Card } from "@/components/ui/Card";
import { LanguageSwitcher } from "@/components/ui/LanguajeSwitcher";
import { Skeleton } from "@/components/ui/Loading";
import { Text } from "@/components/ui/Text";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ALERT_TYPES, type AlertType } from "@/constant";
import { usePermissionContext } from "@/context/app";
import { logoutAction } from "@/lib/auth";

async function cerrar() {
	try {
		const response = await logoutAction();
		if (response.success) {
			window.location.href = "/";
		}
		return response;
	} catch (error) {
		console.error("Error during logout:", error);
		return { success: false };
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

	// Simulación de carga de datos para demostrar uso de Skeleton
	const [isLoadingStats, setIsLoadingStats] = useState(true);
	const [stats, setStats] = useState<{
		appointments: number;
		revenue: string;
		clients: number;
	} | null>(null);

	useEffect(() => {
		// Simular carga de datos del backend
		const timer = setTimeout(() => {
			setStats({
				appointments: 12,
				revenue: "$1,250",
				clients: 8,
			});
			setIsLoadingStats(false);
		}, 2000); // 2 segundos de carga simulada

		return () => clearTimeout(timer);
	}, []);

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

			{/* Estadísticas del Dashboard - Demostración de Loading y Skeleton */}
			<main className="p-6">
				<Text textVariant="heading.h2" className="mb-6 text-gray-100">
					Estadísticas de Hoy
				</Text>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
					{isLoadingStats ? (
						// Skeleton mientras carga
						[1, 2, 3].map((i) => (
							<Card key={i} variant="elevated" className="p-6">
								<Skeleton
									variant="text"
									width="60%"
									height="24px"
									className="mb-4"
								/>
								<Skeleton
									variant="text"
									width="40%"
									height="36px"
									className="mb-2"
								/>
								<Skeleton variant="text" width="80%" height="16px" />
							</Card>
						))
					) : stats ? (
						// Datos reales
						<>
							<Card variant="primary" className="p-6">
								<Text
									textVariant="body.small"
									className="text-slate-600 dark:text-slate-400 mb-2"
								>
									Citas de Hoy
								</Text>
								<Text
									textVariant="heading.h2"
									className="text-primary dark:text-secondary text-4xl font-bold mb-1"
								>
									{stats.appointments}
								</Text>
								<Text
									textVariant="body.small"
									className="text-slate-500 dark:text-slate-400"
								>
									+3 desde ayer
								</Text>
							</Card>

							<Card variant="primary" className="p-6">
								<Text
									textVariant="body.small"
									className="text-slate-600 dark:text-slate-400 mb-2"
								>
									Ingresos
								</Text>
								<Text
									textVariant="heading.h2"
									className="text-secondary dark:text-secondary text-4xl font-bold mb-1"
								>
									{stats.revenue}
								</Text>
								<Text
									textVariant="body.small"
									className="text-slate-500 dark:text-slate-400"
								>
									Hoy
								</Text>
							</Card>

							<Card variant="primary" className="p-6">
								<Text
									textVariant="body.small"
									className="text-slate-600 dark:text-slate-400 mb-2"
								>
									Clientes Atendidos
								</Text>
								<Text
									textVariant="heading.h2"
									className="text-accent dark:text-accent text-4xl font-bold mb-1"
								>
									{stats.clients}
								</Text>
								<Text
									textVariant="body.small"
									className="text-slate-500 dark:text-slate-400"
								>
									Nuevos: 2
								</Text>
							</Card>
						</>
					) : null}
				</div>
			</main>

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
