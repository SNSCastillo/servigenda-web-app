import type { ReactNode } from "react";
import { getMenuItemsByPermissions } from "@/app/config/menu-maping";
import { AppSidebar } from "@/components/app-sidebar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import PermissionContextProvider from "@/context/app/provider";
import { getCodesFromToken } from "@/lib/auth";

type Props = {
	children: ReactNode;
};

/**
 * Layout para rutas protegidas
 * - Auth verificada por middleware (más eficiente)
 * - Server Component por defecto
 * - Solo provee contexto de permisos
 */
export default async function SecureLayout({ children }: Props) {
	const permissionResult = await getCodesFromToken();
	const permissions = permissionResult.success
		? (permissionResult.codes ?? [])
		: [];
	const visibleMenuUrls = getMenuItemsByPermissions(permissions).map(
		(item) => item.url,
	);

	return (
		<PermissionContextProvider>
			<TooltipProvider>
				<SidebarProvider>
					<AppSidebar visibleUrls={visibleMenuUrls} />
					<SidebarInset className="min-h-svh overflow-hidden bg-slate-50/60 dark:bg-slate-950">
						<Header>
							<SidebarTrigger />
						</Header>
						<div className="flex min-h-0 flex-1 flex-col">
							<div className="flex-1 overflow-x-hidden overflow-y-auto">
								<div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 lg:px-8">
									{children}
								</div>
							</div>
							<Footer />
						</div>
					</SidebarInset>
				</SidebarProvider>
			</TooltipProvider>
		</PermissionContextProvider>
	);
}
