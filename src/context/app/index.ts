"use client";
import { createContext, useContext } from "react";

interface Profile {
	id: string;
	name: string;
	email: string;
	avatarUrl?: string;
	// Otros campos según sea necesario
}

export interface Role {
	id: string;
	level: number;
	name: string;
	isActive?: boolean;
}

interface PermissionContextValue {
	user: Profile | null;
	setUser: (user: Profile | null) => void;
	roles: Role[];
	setRoles: (roles: Role[]) => void;
	messageNotification: string;
	setMessageNotification: (msg: string) => void;
	isLoading: boolean;
}

export const PermissionContext = createContext<PermissionContextValue>({
	user: null,
	setUser: () => {},
	roles: [],
	setRoles: () => {},
	messageNotification: "",
	setMessageNotification: () => {},
	isLoading: true,
});

export function usePermissionContext() {
	const context = useContext(PermissionContext);
	if (!context) {
		throw new Error(
			"usePermissionContext must be used within a PermissionContextProvider",
		);
	}
	return context;
}
