"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getAuthStatus } from "@/lib/auth";
import { useUserStore } from "@/lib/stores/user.store";

export default function AuthProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const { setUser, setRoles, setIsLoading } = useUserStore();

	const { data, isPending } = useQuery({
		queryKey: ["auth-status"],
		queryFn: getAuthStatus,
		staleTime: 30_000,
	});

	useEffect(() => {
		setIsLoading(isPending);

		if (isPending) return;

		if (data?.isAuth && data.user) {
			const userData = data.user;
			setUser({
				id: userData.id,
				name: userData?.name || userData.username,
				email: userData.email,
				avatarUrl: userData.avatar || "",
			});
			setRoles(Array.isArray(userData.roles) ? userData.roles : []);
		} else {
			setUser(null);
			setRoles([]);
		}
	}, [data, isPending, setUser, setRoles, setIsLoading]);

	return <>{children}</>;
}
