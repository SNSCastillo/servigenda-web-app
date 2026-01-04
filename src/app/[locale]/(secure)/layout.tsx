"use client";

import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import PermissionContextProvider from "@/context/app/provider";
import { useAuth } from "@/hooks/useAuth";

type Props = {
	children: ReactNode;
};

export default function DashboardLayout({ children }: Props) {
	const { isAuth, loading } = useAuth();

	if (loading) {
		return <div>Loading...</div>;
	}

	if (!isAuth) {
		redirect("/");
	}

	return <PermissionContextProvider>{children};</PermissionContextProvider>;
}
