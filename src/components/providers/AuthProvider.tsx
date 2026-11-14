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
	const { setUser, setIsLoading } = useUserStore();

	const { data, isPending } = useQuery({
		queryKey: ["status"],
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
				name: userData.username,
				email: userData.email,
				avatarUrl: userData.avatar || "",
			});
		} else {
			setUser(null);
		}
	}, [data, isPending, setUser, setIsLoading]);

	return <>{children}</>;
}
