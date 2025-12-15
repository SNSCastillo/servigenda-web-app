"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

type Props = {
	children: ReactNode;
};

export default function DashboardLayout({ children }: Props) {
	// Con esto protegemos todas las rutas dentro de /dashboard
	const { isAuth, loading } = useAuth();

	if (loading) {
		return <div>Loading...</div>;
	}

	if (!isAuth) {
		redirect("/");
	}

	return <>{children}</>;
}
