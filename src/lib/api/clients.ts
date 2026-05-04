import api from "./axios";
import type { Order } from "./types";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ClientsOrderBy = "createdAt" | "name" | "email" | "telephone";

export interface ClientsQuery {
	search?: string;
	name?: string;
	email?: string;
	telephone?: string;
	orderBy?: ClientsOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}
export interface Client {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	email?: string;
	telephone?: string;
}

export interface PaginatedClients {
	data: Client[];
	total: number;
	page: number;
	limit: number;
}

export interface CreateClientPayload {
	name: string;
	email?: string;
	telephone?: string;
}

export type UpdateClientPayload = Partial<CreateClientPayload>;
export type ClientOptional = Partial<Client>;

// ─── API calls ────────────────────────────────────────────────────────────────

export async function getClients(
	params?: ClientsQuery,
): Promise<PaginatedClients> {
	const { data } = await api.get<PaginatedClients>("/clients", { params });
	return data;
}

export async function getAllClients(): Promise<Client[]> {
	const { data } = await api.get<Client[]>("/clients/list");
	return data;
}

export async function deleteClient(id: string) {
	await api.delete(`/clients/${id}`);
}

export async function getClient(id: string): Promise<Client | null> {
	const { data } = await api.get<Client>(`/clients/${id}`);
	return data;
}

export async function createClient(client: CreateClientPayload) {
	const { data } = await api.post<Client>("/clients", client);
	return data;
}

export async function updateClient(id: string, client: UpdateClientPayload) {
	const { data } = await api.put<Client>(`/clients/${id}`, client);
	return data;
}
