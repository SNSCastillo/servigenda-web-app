import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getMenuItemsByPermissions } from "@/app/config/menu-maping";
import { AppSidebar } from "@/components/app-sidebar";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import AuthProvider from "@/components/providers/AuthProvider";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { getAuthStatus } from "@/lib/auth";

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
	const authStatus = await getAuthStatus();
	if (!authStatus.isAuth || !authStatus.user) {
		redirect("/");
	}

	const permissions = authStatus.user?.permissions?.length
		? (authStatus.user?.permissions ?? [])
		: [];
	const visibleMenuUrls = getMenuItemsByPermissions(permissions).map(
		(item) => item.url,
	);

	return (
		<AuthProvider>
			<TooltipProvider>
				<SidebarProvider>
					<AppSidebar visibleUrls={visibleMenuUrls} />
					<SidebarInset className="flex  min-h-screen flex-col">
						<Header>
							<SidebarTrigger />
						</Header>
						<main className="flex-1 min-w-0 overflow-y-auto">
							<div className="mx-auto w-full max-w-7xl px-4 py-4">
								{children}
							</div>
						</main>
						<Footer />
					</SidebarInset>
				</SidebarProvider>
			</TooltipProvider>
		</AuthProvider>
	);
}
