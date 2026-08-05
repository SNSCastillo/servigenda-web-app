import api from "./axios";
import type { Order } from "./types";

export interface Profile {
	firstName: string;
	lastName: string;
	avatar?: string;
}

export type statusUser = "offline" | "online";

export interface User {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	username: string;
	status: statusUser;
	active: boolean;
	profile: Profile;
	email?: string;
	phone?: string;
}

export type UsersOrderBy =
	| "createdAt"
	| "username"
	| "email"
	| "phone"
	| "status"
	| "lastLogin"
	| "isVerified"
	| "isActive";

export interface UsersQuery {
	search?: string;
	email?: string;
	phone?: string;
	username?: string;
	status?: string;
	lastLogin?: string;
	isVerified?: boolean;
	orderBy?: UsersOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}

export interface PaginatedUsers {
	data: User[];
	total: number;
	page: number;
	limit: number;
}

// ─── API calls ────────────────────────────────────────────────────────────────

export async function getUsers(params?: UsersQuery): Promise<PaginatedUsers> {
	const { data } = await api.get<PaginatedUsers>("/users", { params });
	return data;
}
