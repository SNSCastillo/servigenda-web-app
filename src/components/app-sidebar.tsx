"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { FaCog } from "react-icons/fa";
import { RiLogoutCircleLine } from "react-icons/ri";
import menuMapping from "@/app/config/menu-maping";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useSidebar,
} from "@/components/ui/sidebar";
import { ALERT_TYPES } from "@/constant";
import { Link, usePathname } from "@/i18n/navigation";
import { logoutAction } from "@/lib/auth";
import { useNotificationStore } from "@/lib/stores/utils/socket.store";
import { LanguageSwitcher } from "./ui/languaje-switcher";
import { ThemeToggle } from "./ui/theme-toggle";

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
	const tNavigation = useTranslations("dashboardNavigation");
	const pathname = usePathname();
	const { addNotification } = useNotificationStore();
	const { isMobile } = useSidebar();

	const items = visibleUrls?.length
		? menuMapping.filter((item) => visibleUrls.includes(item.url))
		: menuMapping;

	const isCurrentRoute = (url: string) => {
		if (url === "/") {
			return pathname === url;
		}

		return pathname === url || pathname.startsWith(`${url}/`);
	};

	const cerrarSesion = async () => {
		const response = await cerrar();
		console.debug("Response from cerrar():", response);
		if (!response || !response.success) {
			console.error("Error al cerrar la sesión");
			return;
		}
		addNotification({
			id: crypto.randomUUID(),
			message: "Sesión cerrada correctamente",
			type: ALERT_TYPES.SUCCESS,
		});

		console.debug("Sesión cerrada exitosamente");
	};

	return (
		<Sidebar collapsible="icon">
			<SidebarHeader className="flex h-16 items-center justify-center border-b border-sidebar-border/80 bg-sidebar/95">
				<Image
					src="/img/logo.png"
					alt="BarberApp Logo"
					width={150}
					height={20}
					style={{ width: "auto", height: "auto" }}
					loading="eager"
					className="dark:invert"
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
									isActive={isCurrentRoute(item.url)}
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
			<SidebarFooter className="border-t border-sidebar-border/70 bg-sidebar/90">
				<SidebarMenu>
					{isMobile && (
						<>
							<SidebarMenuItem>
								<SidebarMenuButton
									tooltip="Configuración"
									className="text-sidebar-foreground/85 hover:cursor-pointer"
									onClick={() => {}}
								>
									<FaCog className="size-4" />
									<span>Configuración</span>
								</SidebarMenuButton>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<SidebarMenuButton
									tooltip="Configuración"
									className="text-sidebar-foreground/85 hover:cursor-pointer justify-start"
									onClick={() => {}}
								>
									<ThemeToggle />
									<span>Cambiar tema</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</>
					)}

					<SidebarMenuItem>
						<LanguageSwitcher className="w-full" />
					</SidebarMenuItem>
					<SidebarMenuItem>
						<SidebarMenuButton
							tooltip="Cerrar sesión"
							className="text-sidebar-foreground/85 hover:cursor-pointer"
							onClick={cerrarSesion}
						>
							<RiLogoutCircleLine className="size-4" />
							<span>Cerrar sesión</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
