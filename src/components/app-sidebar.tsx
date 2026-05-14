"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { use } from "react";
import { MdOutlineAlternateEmail } from "react-icons/md";
import {
	RiLogoutBoxLine,
	RiLogoutCircleLine,
	RiUser2Fill,
} from "react-icons/ri";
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
import { logoutAction } from "@/lib/auth";
import { useUserStore } from "@/lib/stores/user.store";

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
	const items = visibleUrls?.length
		? menuMapping.filter((item) => visibleUrls.includes(item.url))
		: menuMapping;
	const user = useUserStore((s) => s.user);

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
			<SidebarHeader className="flex h-16 items-center justify-center border-b">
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
						<SidebarMenuButton
							tooltip="Cerrar sesión"
							className="hover:cursor-pointer"
							onClick={cerrarSesion}
						>
							<RiLogoutCircleLine className="size-4" />
							<span>Cerrar sesión</span>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton
							tooltip={user?.email}
							className="hover:cursor-pointer"
						>
							<MdOutlineAlternateEmail /> {user?.email || "Cargando..."}
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarFooter>
		</Sidebar>
	);
}
