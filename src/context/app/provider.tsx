"use client";

import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { PermissionContext, type Role } from ".";

interface Profile {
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
	const [user, setUser] = useState<Profile | null>(null);
	const [roles, setRoles] = useState<Role[]>([]);
	const [messageNotification, setMessageNotification] = useState<string>("");

	useEffect(() => {
		const storedUser = Cookies.get("user");
		if (storedUser) {
			try {
				const data = JSON.parse(storedUser);
				setUser({
					id: data.id,
					name: data.name || data.username,
					email: data.email,
					avatarUrl: data.avatar,
				});
				setRoles(Array.isArray(data.roles) ? data.roles : []);
			} catch (e) {
				console.error("Error parsing stored user:", e);
				setUser(null);
				setRoles([]);
			}
		} else {
			setUser(null);
			setRoles([]);
		}
	}, []);

	const value = {
		user,
		setUser,
		roles,
		setRoles,
		messageNotification, // Solo para casos generales para que no choque con los específicos
		setMessageNotification,
	};

	return (
		<PermissionContext.Provider value={value}>
			{children}
		</PermissionContext.Provider>
	);
}
