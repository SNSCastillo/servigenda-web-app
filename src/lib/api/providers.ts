import type { Order } from "@/constant";
import api from "./axios";

export type ProviderOrderBy = "name" | "description" | "createdAt";

export interface ProviderQuery {
	search?: string;
	createdAt?: string;
	name?: string;
	description?: string;
	orderBy?: ProviderOrderBy;
	order?: Order;
	page?: number;
	limit?: number;
}

export interface Provider {
	id: string;
	isActive: boolean;
	isDeleted: boolean;
	createdAt: string;
	updatedAt: string;
	deletedAt: string | null;
	name: string;
	description?: string;
}

export interface PaginatedProviders {
	data: Provider[];
	total: number;
	page: number;
	limit: number;
}

export interface CreateProviderPayload {
	name: string;
	description?: string;
}

export type UpdateProviderPayload = Partial<CreateProviderPayload>;

export async function getProviders(
	params?: ProviderQuery,
): Promise<PaginatedProviders> {
	const { data } = await api.get<PaginatedProviders>("/providers", { params });
	return data;
}

export async function getAllProviders(): Promise<Provider[]> {
	const { data } = await api.get<Provider[]>("/providers/list");
	return data;
}
export async function createProvider(provider: CreateProviderPayload) {
	const { data } = await api.post<Provider>("/providers", provider);
	return data;
}

export async function updateProvider(
	id: string,
	provider: UpdateProviderPayload,
) {
	const { data } = await api.put<Provider>(`/providers/${id}`, provider);
	return data;
}

export async function getProvider(id: string) {
	const { data } = await api.get<Provider>(`/providers/${id}`);
	return data;
}

export async function deleteProvider(id: string) {
	await api.delete(`/providers/${id}`);
}
