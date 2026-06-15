"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
//import { MdOutlineAlternateEmail } from "react-icons/md";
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
} from "@/components/ui/sidebar";
import { Link, usePathname } from "@/i18n/navigation";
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
	const tNavigation = useTranslations("dashboardNavigation");
	const pathname = usePathname();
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
				{/* <SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							tooltip={user?.email}
							className="text-sidebar-foreground/75 hover:cursor-pointer"
						>
							{user?.avatarUrl ? (
								<Image
									src={user?.avatarUrl || "/img/logo.png"}
									alt={user?.email || "User Avatar"}
									width={20}
									height={20}
									className="rounded-full object-cover"
								/>
							) : (
								<MdOutlineAlternateEmail />
							)}
							{user?.email || "Cargando..."}
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu> */}
			</SidebarFooter>
		</Sidebar>
	);
}
