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
import { getCodesFromToken, logoutAction } from "@/lib/auth";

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
	const { user, roles, isLoading: isLoadingUser } = usePermissionContext();

	const tHome = useTranslations("home");
	const [message, setMessage] = useState<string | null>(null);
	const [alertType, setAlertType] = useState<AlertType>(ALERT_TYPES.SUCCESS);
	const [codes, setCodes] = useState<string[]>([]);
	const [isLoadingCodes, setIsLoadingCodes] = useState(false);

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
		console.debug("Response from cerrar():", response);
		if (!response || !response.success) {
			console.error("Error al cerrar la sesión");
			setMessage("Error al cerrar la sesión");
			setAlertType(ALERT_TYPES.ERROR);
			return;
		}
		setMessage("Sesión cerrada exitosamente");
		console.debug("Sesión cerrada exitosamente");
		setAlertType(ALERT_TYPES.SUCCESS);
	};

	const mostrarCodes = async () => {
		setIsLoadingCodes(true);
		try {
			const result = await getCodesFromToken();

			if (result.success && result.codes) {
				setCodes(result.codes);
				setMessage(`Códigos cargados: ${result.codes.length} encontrados`);
				setAlertType(ALERT_TYPES.SUCCESS);
			} else {
				setMessage(result.error || "No se encontraron códigos");
				setAlertType(ALERT_TYPES.WARNING);
				setCodes([]);
			}
		} catch (error) {
			console.error("Error al obtener códigos:", error);
			setMessage("Error al obtener los códigos");
			setAlertType(ALERT_TYPES.ERROR);
		} finally {
			setIsLoadingCodes(false);
		}
	};

	return (
		<Fragment>
			<header className="flex justify-between items-center p-6 border-b">
				<Text textVariant={"heading.h1"} className="text-center">
					{tHome("title")}
				</Text>
				<div className="flex flex-row gap-2">
					<ThemeToggle />
					<LanguageSwitcher />
				</div>
				{}
			</header>
			{message && <Dismissing text={message} type={alertType} />}

			{/* Usuario y roles */}
			<div className="p-6 border-b">
				{isLoadingUser ? (
					<div className="space-y-2">
						<Skeleton variant="text" width="200px" height="24px" />
						<Skeleton variant="text" width="150px" height="20px" />
					</div>
				) : user ? (
					<div>
						<Text textVariant="body.large" className="text-gray-100">
							Bienvenido, {user.name}
						</Text>
						<Text textVariant="body.small" className="text-gray-400">
							{user.email}
						</Text>
						{roles.length > 0 && (
							<Text textVariant="body.small" className="text-gray-400">
								Roles: {roles.map((r) => r.name).join(", ")}
							</Text>
						)}
					</div>
				) : (
					<Text textVariant="body.medium" className="text-gray-400">
						No hay usuario autenticado
					</Text>
				)}
			</div>

			{/* Sección de Códigos/Permisos */}
			<div className="p-6 border-b">
				<div className="flex items-center justify-between mb-4">
					<Text textVariant="heading.h3" className="text-gray-100">
						Códigos de Permisos
					</Text>
					<button
						type="button"
						onClick={mostrarCodes}
						disabled={isLoadingCodes || !user}
						className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
					>
						{isLoadingCodes ? "Cargando..." : "Obtener Códigos"}
					</button>
				</div>

				{codes.length > 0 ? (
					<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
						{codes.map((code) => (
							<div
								key={code}
								className="px-3 py-2 bg-slate-700 rounded text-sm text-gray-100"
							>
								{code}
							</div>
						))}
					</div>
				) : (
					<Text textVariant="body.small" className="text-gray-400">
						Haz clic en "Obtener Códigos" para ver tus permisos
					</Text>
				)}
			</div>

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
