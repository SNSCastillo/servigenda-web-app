import type { ReactNode } from "react";
import PermissionContextProvider from "@/context/app/provider";

type Props = {
	children: ReactNode;
};

/**
 * Layout para rutas protegidas
 * - Auth verificada por middleware (más eficiente)
 * - Server Component por defecto
 * - Solo provee contexto de permisos
 */
export default function SecureLayout({ children }: Props) {
	return <PermissionContextProvider>{children}</PermissionContextProvider>;
}
