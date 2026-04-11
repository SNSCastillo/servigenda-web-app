"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { RiLogoutBoxLine, RiUser2Fill } from "react-icons/ri";
import menuMapping from "@/app/config/menu-maping";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ALERT_TYPES, type AlertType } from "@/constant";
import { usePermissionContext } from "@/context/app";
import { logoutAction } from "@/lib/auth";

type AppSidebarProps = {
	visibleUrls?: string[];
};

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

export function AppSidebar({ visibleUrls }: AppSidebarProps) {
	const [message, setMessage] = useState<string | null>(null);
	const [alertType, setAlertType] = useState<AlertType>(ALERT_TYPES.SUCCESS);
	const [codes, setCodes] = useState<string[]>([]);
	const [isLoadingCodes, setIsLoadingCodes] = useState(false);

	const tNavigation = useTranslations("dashboardNavigation");
	const items = visibleUrls?.length
		? menuMapping.filter((item) => visibleUrls.includes(item.url))
		: menuMapping;
	const { user } = usePermissionContext();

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

	return (
		<Sidebar collapsible="icon">
			<SidebarHeader>
				<Image
					src="/img/logo.png"
					alt="BarberApp Logo"
					width={50}
					height={50}
					className="rounded-full"
				/>
			</SidebarHeader>
			<SidebarContent>
				<SidebarMenu>
					{items.map((item) => {
						const Icon = item.icon;
						const label = tNavigation(item.labelKey);

						return (
							<SidebarMenuItem key={item.name}>
								<SidebarMenuButton
									render={<Link href={item.url} />}
									tooltip={label}
								>
									<Icon className="size-4" />
									<span>{label}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						);
					})}
				</SidebarMenu>
			</SidebarContent>
			<SidebarFooter>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton onClick={cerrarSesion}>
							<RiLogoutBoxLine className="size-4" />
							<span>Cerrar sesión</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton>
							<RiUser2Fill /> {user?.name || "Cargando..."}
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
