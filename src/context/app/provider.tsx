"use client";

import { useEffect, useState } from "react";
import { getAuthStatus } from "@/lib/auth";
import { PermissionContext, type Role } from ".";

interface User {
	id: string;
	name: string;
	email: string;
	avatarUrl?: string;
	// Otros campos según sea necesario
}

export default function PermissionContextProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const [user, setUser] = useState<User | null>(null);
	const [roles, setRoles] = useState<Role[]>([]);
	const [messageNotification, setMessageNotification] = useState<string>("");
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		async function loadUserData() {
			try {
				console.debug("Fetching user authentication status...");
				const authStatus = await getAuthStatus();

				if (authStatus.isAuth && authStatus.user) {
					const userData = authStatus.user;

					setUser({
						id: userData.id,
						name: userData?.name || userData.username,
						email: userData.email,
						avatarUrl: userData.avatar || "",
					});
					setRoles(Array.isArray(userData.roles) ? userData.roles : []);
				} else {
					console.debug("No authenticated user found");
					setUser(null);
					setRoles([]);
				}
			} catch (error) {
				console.error("Error loading user data:", error);
				setUser(null);
				setRoles([]);
			} finally {
				setIsLoading(false);
			}
		}

		loadUserData();
	}, []);

	const value = {
		user,
		setUser,
		roles,
		setRoles,
		messageNotification,
		setMessageNotification,
		isLoading,
	};

	return (
		<PermissionContext.Provider value={value}>
			{children}
		</PermissionContext.Provider>
	);
}
